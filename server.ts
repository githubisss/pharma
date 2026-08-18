import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { evaluateSafetyRules, evaluateWhyNotThisDrug } from "./src/data/safetyRules.ts";
import { MEDICINE_DATABASE } from "./src/data/medicineDb.ts";
import type { PatientHistory, AssessmentResult } from "./src/types.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client
  let ai: GoogleGenAI | null = null;
  function getAIClient(): GoogleGenAI | null {
    if (!ai && process.env.GEMINI_API_KEY) {
      ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    }
    return ai;
  }

  // In-Memory QR Analytics Store
  interface QRScanRecord {
    id: string;
    source: string;
    eventType: 'scan' | 'consultation_start' | 'consultation_completed';
    timestamp: string;
    userAgent?: string;
  }

  const qrRecords: QRScanRecord[] = [
    {
      id: 'qr-sample-1',
      source: 'pharmacy_poster',
      eventType: 'scan',
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
    },
    {
      id: 'qr-sample-2',
      source: 'pharmacy_poster',
      eventType: 'consultation_start',
      timestamp: new Date(Date.now() - 3600000 * 2 + 60000).toISOString()
    },
    {
      id: 'qr-sample-3',
      source: 'clinic_board',
      eventType: 'scan',
      timestamp: new Date(Date.now() - 3600000 * 5).toISOString()
    },
    {
      id: 'qr-sample-4',
      source: 'community_camp',
      eventType: 'scan',
      timestamp: new Date(Date.now() - 3600000 * 8).toISOString()
    },
    {
      id: 'qr-sample-5',
      source: 'community_camp',
      eventType: 'consultation_completed',
      timestamp: new Date(Date.now() - 3600000 * 7).toISOString()
    }
  ];

  // Track QR Interaction Endpoint
  app.post("/api/qr/track", (req, res) => {
    try {
      const { source = "direct_share", eventType = "scan" } = req.body;
      const userAgent = req.headers["user-agent"] || "unknown";

      const newRecord: QRScanRecord = {
        id: `qr_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        source: String(source).toLowerCase(),
        eventType: ['scan', 'consultation_start', 'consultation_completed'].includes(eventType) ? eventType : 'scan',
        timestamp: new Date().toISOString(),
        userAgent
      };

      qrRecords.unshift(newRecord);
      if (qrRecords.length > 200) qrRecords.pop();

      res.json({ success: true, record: newRecord });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to log QR event" });
    }
  });

  // Get QR Analytics Endpoint
  app.get("/api/qr/stats", (_req, res) => {
    try {
      const totalScans = qrRecords.filter(r => r.eventType === 'scan').length;
      const totalStarts = qrRecords.filter(r => r.eventType === 'consultation_start').length;
      const totalCompleted = qrRecords.filter(r => r.eventType === 'consultation_completed').length;

      const sourceCounts: Record<string, { scans: number; starts: number; completed: number }> = {};

      qrRecords.forEach(r => {
        const src = r.source || 'direct_share';
        if (!sourceCounts[src]) {
          sourceCounts[src] = { scans: 0, starts: 0, completed: 0 };
        }
        if (r.eventType === 'scan') sourceCounts[src].scans++;
        if (r.eventType === 'consultation_start') sourceCounts[src].starts++;
        if (r.eventType === 'consultation_completed') sourceCounts[src].completed++;
      });

      const conversionRate = totalScans > 0 ? Math.round((totalStarts / totalScans) * 100) : 0;
      const completionRate = totalStarts > 0 ? Math.round((totalCompleted / totalStarts) * 100) : 0;

      res.json({
        totalScans,
        totalStarts,
        totalCompleted,
        conversionRate,
        completionRate,
        sources: sourceCounts,
        recentActivity: qrRecords.slice(0, 15)
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch QR stats" });
    }
  });

  // Health Check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "Pharmacist Consultation API" });
  });

  // Controlled Medicine Database API
  app.get("/api/medicines", (_req, res) => {
    res.json(MEDICINE_DATABASE);
  });

  app.get("/api/medicines/:id", (req, res) => {
    const med = MEDICINE_DATABASE.find(m => m.id === req.params.id || m.genericName.toLowerCase().includes(req.params.id.toLowerCase()));
    if (med) {
      res.json(med);
    } else {
      res.status(404).json({ error: "Medicine not found in controlled database." });
    }
  });

  // Standalone Safety Check Endpoint
  app.post("/api/safety-check", (req, res) => {
    try {
      const { symptoms = "", history = {}, requestedDrug = "" } = req.body;
      const safetyResult = evaluateSafetyRules(symptoms, history, requestedDrug);
      res.json(safetyResult);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to perform safety check." });
    }
  });

  // "Why Not This Drug?" Screening Endpoint
  app.post("/api/drug-screening", async (req, res) => {
    try {
      const {
        drugName = "Augmentin",
        userReason = "Fever and sore throat",
        whoRecommended = "Friend",
        wasPrescribed = false,
        priorExperience = "Taken once last year",
        hasAllergies = false,
        hasTestResult = false,
        targetPerson = "Myself"
      } = req.body;

      const ruleResult = evaluateWhyNotThisDrug(
        drugName,
        userReason,
        whoRecommended,
        wasPrescribed,
        priorExperience,
        hasAllergies,
        hasTestResult,
        targetPerson
      );

      const client = getAIClient();
      let aiAnalysis = ruleResult.pharmacistExplanation;

      if (client) {
        try {
          const response = await client.models.generateContent({
            model: "gemini-3.7-flash",
            contents: `You are a warm, highly professional clinical pharmacist acting as a healthcare navigation guide.
Screening request:
- Medicine requested: ${drugName}
- User's reason / symptoms: ${userReason}
- Source of recommendation: ${whoRecommended}
- Prescribed by doctor?: ${wasPrescribed ? "Yes" : "No"}
- Allergies reported?: ${hasAllergies ? "Yes" : "No"}
- Diagnostic test done?: ${hasTestResult ? "Yes" : "No"}
- Intended for: ${targetPerson}

Provide a compassionate, educational, and structured pharmacist response.
IMPORTANT CLINICAL DIRECTIVES:
1. Explain WHY taking this drug without a doctor's diagnosis or test may be unsafe or ineffective.
2. If it is an antibiotic, highlight antimicrobial stewardship, why symptoms alone don't distinguish viral from bacterial infection, and why a test is needed first.
3. NEVER prescribe or definitively approve unprescribed prescription medicines.
4. Give 2-3 specific questions for the user to ask their physician or pharmacist.
5. Keep the tone friendly, non-judgmental, educational, and medically precise in 2 short paragraphs.`
          });
          if (response.text) {
            aiAnalysis = response.text.trim();
          }
        } catch (e) {
          console.warn("AI generation fallback to rule result:", e);
        }
      }

      res.json({
        ...ruleResult,
        pharmacistExplanation: aiAnalysis
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to screen drug request." });
    }
  });

  // Conversational Pharmacist AI Chat Endpoint
  app.post("/api/consultation/chat", async (req, res) => {
    try {
      const {
        messages = [],
        currentStep = 1,
        patientHistory = {},
        userMessage = ""
      } = req.body;

      // 1. Run deterministic safety layer on latest user text
      const safety = evaluateSafetyRules(userMessage, patientHistory);

      const isRedFlag = safety.redFlags.length > 0;
      let redFlagDetails = isRedFlag ? safety.redFlags.join("; ") : undefined;

      const client = getAIClient();
      let replyText = "";
      let options: string[] = [];

      if (isRedFlag) {
        replyText = `⚠️ **Important Clinical Notice**: Some symptoms you mentioned (${redFlagDetails}) require prompt in-person medical evaluation. Please seek urgent healthcare attention or visit the nearest clinic immediately.`;
        options = ["I understand, find emergency care", "Continue general assessment"];
      } else if (client) {
        try {
          const contextHistory = messages.slice(-6).map((m: any) => `${m.sender.toUpperCase()}: ${m.text}`).join("\n");
          const prompt = `You are a calm, trustworthy, and friendly AI Pharmacist Assistant guiding a patient through a structured healthcare assessment.

CURRENT ASSESSMENT STEP: Step ${currentStep} of 6
Step breakdown:
1: Symptom Identification (What are you experiencing?)
2: Duration & Onset (When did it start? Sudden or gradual?)
3: Severity & Progression (Getting better, worse, or same?)
4: Patient Profile & Health Conditions (Existing medical conditions, pregnancy if applicable)
5: Current Medications & Known Allergies (Prescriptions, OTC, vitamins, penicillin allergies)
6: Medicine Requests & Next Steps Guidance

Patient Context:
${JSON.stringify(patientHistory, null, 2)}

Recent Conversation:
${contextHistory}

User latest input: "${userMessage}"

INSTRUCTIONS:
1. Respond warmly and conversationally as a caring clinical pharmacist.
2. Acknowledge what the user said with empathy.
3. DO NOT give a definitive diagnosis. Communicate clinical uncertainty (e.g. "Symptoms like this can arise from several distinct causes...").
4. If in steps 1 to 5, ask ONE focused follow-up question corresponding to the current step to gather missing clinical context.
5. If in step 6, provide a reassuring summary and transition to the comprehensive assessment review.
6. Keep the response concise (2-4 sentences).

Format response as JSON:
{
  "text": "Pharmacist response text here",
  "suggestedOptions": ["Short Option A", "Short Option B", "Short Option C"]
}`;

          const response = await client.models.generateContent({
            model: "gemini-3.7-flash",
            contents: prompt,
            config: {
              responseMimeType: "application/json"
            }
          });

          if (response.text) {
            try {
              const parsed = JSON.parse(response.text);
              replyText = parsed.text || "Thank you for sharing that information. Let me review that carefully.";
              options = Array.isArray(parsed.suggestedOptions) ? parsed.suggestedOptions : [];
            } catch {
              replyText = response.text;
            }
          }
        } catch (err) {
          console.warn("AI generation fallback:", err);
          replyText = "I understand. Before discussing possible causes, let's look at how long you've had these symptoms and whether they are changing.";
          options = ["Started today", "2-3 days ago", "Over a week ago", "Getting worse"];
        }
      } else {
        replyText = "I understand what you're experiencing. To help determine the safest next step, could you tell me when these symptoms first started and if they are getting better or worse?";
        options = ["Started today", "2-3 days ago", "Getting worse", "Staying the same"];
      }

      res.json({
        text: replyText,
        options,
        isRedFlag,
        redFlagDetails,
        safety
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Consultation chat error." });
    }
  });

  // Structured Final Assessment Generator Endpoint
  app.post("/api/consultation/assess", async (req, res) => {
    try {
      const {
        symptoms = [],
        duration = "",
        severity = "",
        patientHistory = {},
        conversationSummary = ""
      } = req.body;

      const symptomsStr = Array.isArray(symptoms) ? symptoms.join(", ") : String(symptoms);
      const safety = evaluateSafetyRules(`${symptomsStr} ${conversationSummary}`, patientHistory);

      let possibleCauses = [
        {
          title: "Viral Upper Respiratory Etiology",
          explanation: "Common viral infections often present with fatigue, mild fever, throat discomfort, or aches. Viral illnesses are self-limiting and do not respond to antibiotics.",
          uncertaintyContext: "Symptoms overlap broadly with other acute conditions; physical throat/lung exam is necessary to evaluate."
        },
        {
          title: "Localized Bacterial Infection (Possibility)",
          explanation: "If accompanied by persistent high fever, localized tonsillar exudates, or worsening productive cough, a bacterial etiology may be considered.",
          uncertaintyContext: "Cannot be confirmed by symptoms alone. Rapid diagnostic testing (e.g. Strep swab) or clinical culture is required before considering antibiotics."
        },
        {
          title: "Non-Infectious Inflammatory or Environmental Irritation",
          explanation: "Allergic triggers, environmental exposures, or physical strain can produce similar inflammatory manifestations.",
          uncertaintyContext: "Requires observation of symptom progression and response to non-pharmacological comfort measures."
        }
      ];

      let recommendedPathway: AssessmentResult['recommendedNextStep'] = {
        type: "pharmacist_assessment",
        title: "Pharmacist Assessment & Symptom Management",
        description: "Your symptoms currently indicate mild to moderate discomfort suitable for supportive pharmacist guidance, hydration, and OTC symptom relief under supervision.",
        suggestedTests: ["Temperature and blood pressure check", "Symptom tracking over next 48 hours"],
        actionPoints: [
          "Maintain optimal hydration and rest.",
          "Consult with a local pharmacist for suitable OTC options that do not conflict with your history.",
          "Schedule a doctor visit if symptoms do not improve within 3 days."
        ]
      };

      if (safety.overallLevel === "URGENT") {
        recommendedPathway = {
          type: "urgent_care",
          title: "Urgent In-Person Medical Attention Recommended",
          description: "Due to detected safety warning signs or contraindications, we recommend prompt evaluation by a licensed physician or urgent care clinic.",
          suggestedTests: ["Comprehensive clinical vitals", "In-person physical examination", "Targeted laboratory panel"],
          actionPoints: [
            "Visit your nearest urgent care or contact your primary physician immediately.",
            "Bring your full medication list and history of drug allergies.",
            "Do not start any new unprescribed medications before clinical evaluation."
          ]
        };
      } else if (symptomsStr.toLowerCase().includes("fever") || symptomsStr.toLowerCase().includes("throat") || symptomsStr.toLowerCase().includes("cough") || symptomsStr.toLowerCase().includes("urinary")) {
        recommendedPathway = {
          type: "diagnostic_testing",
          title: "Diagnostic Testing & Clinical Review Recommended",
          description: "Several bacterial and viral conditions present with overlapping symptoms. A targeted diagnostic test should be completed before initiating any prescription treatment.",
          suggestedTests: [
            "Rapid Point-of-Care Antigen / Strep Swab",
            "Urinalysis or targeted culture (if urinary symptoms present)",
            "Complete Blood Count (CBC) or CRP inflammatory marker if indicated"
          ],
          actionPoints: [
            "Request appropriate diagnostic testing from your doctor or clinic.",
            "Avoid taking leftover or unprescribed antibiotics while awaiting test results.",
            "Discuss testing results with your healthcare provider to confirm targeted therapy."
          ]
        };
      }

      const informationStillNeeded = [
        "In-person physical examination (throat, chest auscultation, lymph nodes)",
        "Objective vital signs (precise body temperature, resting pulse, blood pressure, oxygen saturation)",
        "Confirmatory microbiological or antigen test results before any antimicrobial therapy",
        "Recent renal / hepatic laboratory baseline where long-term medications are involved"
      ];

      const safetyConsiderations = [
        {
          title: safety.overallLevel === "URGENT" ? "Urgent Red Flags / Safety Warnings" : "Medication Safety & Profile Checks",
          level: safety.overallLevel,
          details: safety.guidance
        }
      ];

      if (safety.drugAllergyConflicts.length > 0) {
        safetyConsiderations.push({
          title: "Drug Allergy Cross-Reactivity",
          level: "URGENT",
          details: safety.drugAllergyConflicts.join(" ")
        });
      }

      if (safety.drugInteractions.length > 0) {
        safetyConsiderations.push({
          title: "Drug-Drug Interactions",
          level: "NEEDS_ATTENTION",
          details: safety.drugInteractions.map(i => `${i.drugA} + ${i.drugB}: ${i.explanation}`).join(" ")
        });
      }

      const client = getAIClient();
      if (client) {
        try {
          const aiResponse = await client.models.generateContent({
            model: "gemini-3.7-flash",
            contents: `You are an expert clinical pharmacist creating a structured health navigation assessment.
Patient Symptoms: ${symptomsStr}
Duration: ${duration}
Severity: ${severity}
Patient History: ${JSON.stringify(patientHistory)}
Safety Level: ${safety.overallLevel}

Generate a JSON object matching this structure:
{
  "symptomsSummary": "2-sentence clear summary of what the patient told us",
  "patientHistorySummary": "1-2 sentences summarizing relevant clinical history, allergies, and current medications",
  "possibleCauses": [
    {
      "title": "Possible cause title",
      "explanation": "Clear explanation of how this fits symptoms",
      "uncertaintyContext": "Explicit statement of why symptoms alone cannot confirm this"
    }
  ],
  "missingInformation": [
    "Missing clinical check 1",
    "Missing clinical check 2",
    "Missing test 3"
  ]
}

STRICT RULE: Avoid false certainty or percentage probabilities. Keep all causes framed as possibilities requiring clinical/diagnostic correlation.` ,
            config: {
              responseMimeType: "application/json"
            }
          });

          if (aiResponse.text) {
            const parsed = JSON.parse(aiResponse.text);
            if (Array.isArray(parsed.possibleCauses) && parsed.possibleCauses.length > 0) {
              possibleCauses = parsed.possibleCauses;
            }
          }
        } catch (e) {
          console.warn("AI assessment refinement fallback:", e);
        }
      }

      const result: AssessmentResult = {
        id: `assessment_${Date.now()}`,
        createdAt: new Date().toISOString(),
        symptoms: Array.isArray(symptoms) ? symptoms : [symptomsStr],
        duration,
        severity,
        patientHistory,
        symptomsSummary: `Reported ${symptomsStr} for ${duration || "recent onset"}, rated as ${severity || "moderate"}.`,
        possibleCauses,
        safetyConsiderations,
        informationStillNeeded,
        recommendedNextStep: recommendedPathway,
        medicineGuidance: "This assessment does not independently prescribe medicines. All medicine decisions should be guided by qualified healthcare professionals and confirmatory testing."
      };

      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to generate assessment." });
    }
  });

  // Follow-Up Evaluation Endpoint
  app.post("/api/follow-up", (req, res) => {
    try {
      const { status, notes, previousAssessmentId } = req.body;
      let escalated = false;
      let advice = "";

      if (status === "worse") {
        escalated = true;
        advice = "⚠️ **Escalation Alert**: Because your symptoms are worsening, we strongly recommend contacting your doctor or visiting an urgent care clinic promptly for an in-person physical assessment and possible diagnostic workup.";
      } else if (status === "no_change") {
        advice = "Your symptoms have remained unchanged. If you have been experiencing these symptoms for more than 3-5 days without improvement, a clinical review by a doctor or pharmacist is advised.";
      } else {
        advice = "We are glad to hear your symptoms are improving! Continue staying well hydrated, resting, and completing any prescribed medications exactly as directed by your physician.";
      }

      res.json({
        id: `followup_${Date.now()}`,
        consultationId: previousAssessmentId || "latest",
        date: new Date().toISOString(),
        status,
        notes: notes || "",
        escalated,
        advice
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to log follow-up." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PharmNav Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
