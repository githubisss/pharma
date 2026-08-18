import { PatientHistory, SafetyCheckResult, DrugScreeningResult, ConcernLevel } from '../types';

export const RED_FLAG_KEYWORDS = [
  { term: 'chest pain', category: 'cardiac', advice: 'Chest pain or pressure requires immediate emergency room evaluation.' },
  { term: 'difficulty breathing', category: 'respiratory', advice: 'Shortness of breath or breathing difficulty is an urgent medical emergency.' },
  { term: 'short of breath', category: 'respiratory', advice: 'Shortness of breath is an urgent clinical warning sign.' },
  { term: 'breathlessness', category: 'respiratory', advice: 'Respiratory distress requires urgent in-person medical care.' },
  { term: 'blood in stool', category: 'gastrointestinal', advice: 'Bloody or black tarry stools indicate acute GI bleeding requiring urgent medical care.' },
  { term: 'bloody stool', category: 'gastrointestinal', advice: 'Gastrointestinal bleeding requires immediate doctor evaluation.' },
  { term: 'vomiting blood', category: 'gastrointestinal', advice: 'Hematemesis (vomiting blood) is a critical medical emergency.' },
  { term: 'severe dehydration', category: 'metabolic', advice: 'Inability to keep liquids down, extreme dry mouth, or dark/scanty urine needs immediate clinical hydration.' },
  { term: 'stiff neck', category: 'neurological', advice: 'Fever accompanied by stiff neck, photophobia, or altered alertness may signal meningitis and requires urgent ER care.' },
  { term: 'confusion', category: 'neurological', advice: 'Acute mental confusion or lethargy requires urgent medical evaluation.' },
  { term: 'loss of consciousness', category: 'neurological', advice: 'Syncope or passing out requires immediate emergency evaluation.' },
  { term: 'fainted', category: 'neurological', advice: 'Fainting or sudden collapse requires medical assessment.' },
  { term: 'high fever', category: 'systemic', advice: 'Persistent high fever (>39.5°C / 103°F) not responsive to antipyretics requires doctor evaluation.' },
  { term: 'worst headache', category: 'neurological', advice: 'Sudden "thunderclap" or worst headache of life requires immediate emergency evaluation.' }
];

export const ALLERGY_CROSS_REACTIONS: { allergenKeyword: string; conflictingDrugs: string[]; warning: string }[] = [
  {
    allergenKeyword: 'penicillin',
    conflictingDrugs: ['augmentin', 'amoxicillin', 'ampicillin', 'piperacillin', 'unasyn', 'clavamox'],
    warning: 'Severe Penicillin Allergy Conflict: Patient reported penicillin allergy. Aminopenicillins and Augmentin are contraindicated due to high risk of hypersensitivity/anaphylaxis.'
  },
  {
    allergenKeyword: 'sulfa',
    conflictingDrugs: ['bactrim', 'septra', 'sulfamethoxazole', 'sulfasalazine', 'furosemide'],
    warning: 'Sulfonamide Sensitivity Alert: Conflicting with sulfonamide-containing compounds.'
  },
  {
    allergenKeyword: 'nsaid',
    conflictingDrugs: ['ibuprofen', 'naproxen', 'aspirin', 'meloxicam', 'celecoxib', 'diclofenac'],
    warning: 'NSAID Allergy Alert: Ingestion can trigger bronchospasm, urticaria, or anaphylaxis in NSAID-sensitive individuals.'
  },
  {
    allergenKeyword: 'aspirin',
    conflictingDrugs: ['aspirin', 'ibuprofen', 'naproxen', 'salicylates'],
    warning: 'Aspirin/Salicylate Allergy Conflict: Avoid all NSAID class medications.'
  },
  {
    allergenKeyword: 'cephalosporin',
    conflictingDrugs: ['cephalexin', 'cefuroxime', 'cefdinir', 'ceftriaxone', 'keflex'],
    warning: 'Cephalosporin Allergy Conflict: Avoid beta-lactam cephalosporins.'
  }
];

export const KNOWN_INTERACTIONS = [
  {
    drug1: 'lisinopril',
    drug2: 'ibuprofen',
    severity: 'high' as const,
    explanation: 'Combining ACE inhibitors (Lisinopril) with NSAIDs (Ibuprofen) reduces blood pressure control and significantly increases the risk of Acute Kidney Injury (AKI).'
  },
  {
    drug1: 'warfarin',
    drug2: 'ibuprofen',
    severity: 'high' as const,
    explanation: 'Concurrent use of Warfarin with NSAIDs exponentially increases the risk of gastrointestinal ulceration and major systemic hemorrhage.'
  },
  {
    drug1: 'metformin',
    drug2: 'alcohol',
    severity: 'moderate' as const,
    explanation: 'Heavy or acute alcohol consumption while taking Metformin potentiates the risk of life-threatening Lactic Acidosis and hypoglycemia.'
  },
  {
    drug1: 'omeprazole',
    drug2: 'clopidogrel',
    severity: 'high' as const,
    explanation: 'Omeprazole competitively inhibits CYP2C19, decreasing clopidogrel (Plavix) activation and reducing its cardioprotective antiplatelet effect.'
  },
  {
    drug1: 'atorvastatin',
    drug2: 'clarithromycin',
    severity: 'high' as const,
    explanation: 'Strong CYP3A4 inhibitors (Clarithromycin) markedly elevate Atorvastatin plasma concentrations, raising the risk of severe myopathy and rhabdomyolysis.'
  },
  {
    drug1: 'lisinopril',
    drug2: 'spironolactone',
    severity: 'moderate' as const,
    explanation: 'Co-administration of ACE inhibitors with potassium-sparing diuretics requires close serum potassium monitoring due to severe hyperkalemia risk.'
  }
];

/**
 * Deterministic Safety Rule Assessment
 */
export function evaluateSafetyRules(
  symptomsText: string,
  history: Partial<PatientHistory>,
  requestedDrug?: string
): SafetyCheckResult {
  const redFlagsFound: string[] = [];
  const allergyConflicts: string[] = [];
  const interactionList: SafetyCheckResult['drugInteractions'] = [];
  const pregnancyAlerts: string[] = [];
  const organAlerts: string[] = [];
  const duplicateTherapy: string[] = [];

  const combinedText = `${symptomsText} ${history.previousTreatments || ''} ${history.previousReactions || ''}`.toLowerCase();

  // 1. Red Flag Screening
  for (const flag of RED_FLAG_KEYWORDS) {
    if (combinedText.includes(flag.term)) {
      redFlagsFound.push(`[${flag.category.toUpperCase()}] ${flag.advice}`);
    }
  }

  // 2. Drug Allergy Screening
  const userAllergies = (history.allergies || []).map(a => a.toLowerCase());
  const allMeds = [
    ...(history.currentMedications || []).map(m => m.toLowerCase()),
    ...(requestedDrug ? [requestedDrug.toLowerCase()] : [])
  ];

  for (const allergy of userAllergies) {
    for (const rule of ALLERGY_CROSS_REACTIONS) {
      if (allergy.includes(rule.allergenKeyword)) {
        for (const med of allMeds) {
          if (rule.conflictingDrugs.some(cd => med.includes(cd))) {
            allergyConflicts.push(`Allergy Match (${rule.allergenKeyword}): ${rule.warning} with "${med}".`);
          }
        }
      }
    }
  }

  // 3. Drug-Drug Interactions
  for (let i = 0; i < allMeds.length; i++) {
    for (let j = i + 1; j < allMeds.length; j++) {
      const medA = allMeds[i];
      const medB = allMeds[j];

      for (const rule of KNOWN_INTERACTIONS) {
        if (
          (medA.includes(rule.drug1) && medB.includes(rule.drug2)) ||
          (medA.includes(rule.drug2) && medB.includes(rule.drug1))
        ) {
          interactionList.push({
            drugA: medA,
            drugB: medB,
            severity: rule.severity,
            explanation: rule.explanation
          });
        }
      }
    }
  }

  // 4. Pregnancy & Lactation Safety Check
  if (history.pregnancyStatus === 'pregnant') {
    for (const med of allMeds) {
      if (med.includes('lisinopril') || med.includes('enalapril') || med.includes('losartan')) {
        pregnancyAlerts.push('ACE Inhibitors / ARBs carry a strict Boxed Warning in pregnancy (fetal renal and cranial damage). Discontinue and consult obstetrician immediately.');
      }
      if (med.includes('atorvastatin') || med.includes('statin')) {
        pregnancyAlerts.push('Statins are contraindicated during pregnancy due to fetal cholesterol synthesis disruption.');
      }
      if (med.includes('ibuprofen') || med.includes('naproxen')) {
        pregnancyAlerts.push('NSAIDs in pregnancy (especially 3rd trimester) can cause premature closure of the fetal ductus arteriosus and oligohydramnios.');
      }
      if (med.includes('doxycycline') || med.includes('tetracycline')) {
        pregnancyAlerts.push('Tetracyclines can cause permanent tooth discoloration and enamel hypoplasia in the developing fetus.');
      }
    }
  }

  // 5. Organ / Condition Risk
  const userConditions = (history.conditions || []).map(c => c.toLowerCase());
  for (const cond of userConditions) {
    if (cond.includes('kidney') || cond.includes('renal')) {
      for (const med of allMeds) {
        if (med.includes('ibuprofen') || med.includes('nsaid')) {
          organAlerts.push('Renal Impairment Alert: NSAIDs cause renal prostaglandin inhibition and can precipitate acute renal decompensation.');
        }
        if (med.includes('metformin')) {
          organAlerts.push('Renal Function Check Required: Metformin is contraindicated in advanced kidney disease (eGFR <30 mL/min) due to Lactic Acidosis risk.');
        }
      }
    }
    if (cond.includes('liver') || cond.includes('hepatic')) {
      for (const med of allMeds) {
        if (med.includes('paracetamol') || med.includes('tylenol') || med.includes('acetaminophen')) {
          organAlerts.push('Hepatic Impairment: Paracetamol daily limit must be reduced (usually ≤2000mg/day) under medical supervision to avoid cumulative hepatotoxicity.');
        }
        if (med.includes('augmentin')) {
          organAlerts.push('Hepatic Precaution: Augmentin has known incidence of cholestatic jaundice; monitor liver enzymes.');
        }
      }
    }
    if (cond.includes('asthma')) {
      for (const med of allMeds) {
        if (med.includes('ibuprofen') || med.includes('aspirin')) {
          organAlerts.push('Aspirin-Exacerbated Respiratory Disease (AERD): In asthma, NSAIDs can trigger severe acute bronchospasm.');
        }
      }
    }
    if (cond.includes('ulcer') || cond.includes('gerd') || cond.includes('gastric')) {
      for (const med of allMeds) {
        if (med.includes('ibuprofen') || med.includes('aspirin')) {
          organAlerts.push('Gastrointestinal Ulcer Alert: NSAIDs irritate gastric mucosa and cause ulcer exacerbation/bleeding.');
        }
      }
    }
  }

  // 6. Duplicate Therapy Check
  let hasParacetamol = false;
  let paracetamolCount = 0;
  for (const med of allMeds) {
    if (med.includes('paracetamol') || med.includes('tylenol') || med.includes('acetaminophen') || med.includes('panadol')) {
      paracetamolCount++;
      hasParacetamol = true;
    }
  }
  if (paracetamolCount > 1) {
    duplicateTherapy.push('Duplicate Acetaminophen/Paracetamol Alert: Multiple products containing acetaminophen detected. Overdose can result in severe liver toxicity.');
  }

  // Determine Overall Concern Level
  let overallLevel: ConcernLevel = 'LOW_CONCERN';
  if (redFlagsFound.length > 0 || allergyConflicts.length > 0 || pregnancyAlerts.length > 0) {
    overallLevel = 'URGENT';
  } else if (interactionList.length > 0 || organAlerts.length > 0 || duplicateTherapy.length > 0) {
    overallLevel = 'NEEDS_ATTENTION';
  }

  let guidance = 'No immediate high-risk clinical contraindications identified from the provided profile.';
  if (overallLevel === 'URGENT') {
    guidance = 'URGENT WARNING: Critical safety red flags or severe contraindications detected. Prompt medical evaluation is required.';
  } else if (overallLevel === 'NEEDS_ATTENTION') {
    guidance = 'ATTENTION REQUIRED: Potential medication interactions, condition precautions, or duplicate therapy identified. Pharmacist or physician review strongly recommended.';
  }

  return {
    overallLevel,
    redFlags: redFlagsFound,
    drugAllergyConflicts: allergyConflicts,
    drugInteractions: interactionList,
    pregnancyConcerns: pregnancyAlerts,
    organConsiderations: organAlerts,
    duplicateTherapy,
    guidance
  };
}

/**
 * "Why Not This Drug?" Screening Evaluator
 */
export function evaluateWhyNotThisDrug(
  drugName: string,
  userReason: string,
  whoRecommended: string,
  wasPrescribed: boolean,
  priorExperience: string,
  hasAllergies: boolean,
  hasTestResult: boolean,
  targetPerson: string
): DrugScreeningResult {
  const lowerDrug = drugName.toLowerCase();
  const lowerReason = userReason.toLowerCase();
  const alerts: string[] = [];
  let stewardship = '';
  let diagnosticNeeded = '';
  let pharmacistExplanation = '';
  const questionsForDoctor: string[] = [];
  let recommendedAction = '';

  const isAntibiotic = lowerDrug.includes('augmentin') || lowerDrug.includes('amoxicillin') ||
    lowerDrug.includes('azithromycin') || lowerDrug.includes('cipro') || lowerDrug.includes('doxycycline') ||
    lowerDrug.includes('bactrim') || lowerDrug.includes('antibiotic') || lowerDrug.includes('z-pack');

  if (isAntibiotic) {
    stewardship = `${drugName} is a prescription antimicrobial agent designed exclusively for specific bacterial infections. Using antibiotics without confirmed bacterial etiology does not treat viral illnesses (like the common cold, viral pharyngitis, flu, or bronchitis) and accelerates antimicrobial resistance (AMR), while exposing you to unnecessary adverse drug events.`;
    
    if (!hasTestResult) {
      diagnosticNeeded = 'Diagnostic Confirmation Recommended (e.g. Rapid Streptococcal Swab, Sputum Culture, Urine Analysis, or Complete Blood Count) before initiating systemic antibiotic therapy.';
    } else {
      diagnosticNeeded = 'Laboratory results should be reviewed by a licensed clinician to correlate microbial sensitivities with selected antimicrobial spectrum.';
    }

    if (!wasPrescribed) {
      alerts.push('Unprescribed Antibiotic Warning: Antibiotics require a prescription and individual medical assessment.');
      pharmacistExplanation = `Symptoms alone cannot reliably differentiate bacterial from viral infections. Self-medicating with ${drugName} risks treatment failure, masking serious conditions, killing healthy microbiome flora, and inducing drug resistance.`;
      recommendedAction = 'Consult a doctor or pharmacist for a clinical evaluation and appropriate diagnostic testing before taking this medication.';
    } else {
      pharmacistExplanation = `Since ${drugName} was prescribed for you, ensure you understand the exact dosage schedule, duration, and whether to take it with food. Complete the full course as prescribed unless your clinician advises discontinuation.`;
      recommendedAction = 'Confirm dosage directions with your dispensing pharmacist and monitor for any allergic or GI symptoms.';
    }

    questionsForDoctor.push(`Is a diagnostic swab or culture test recommended to confirm a bacterial infection?`);
    questionsForDoctor.push(`What are the common side effects of ${drugName}, and how should I manage them?`);
    questionsForDoctor.push(`What should I do if my symptoms do not improve within 48 to 72 hours of starting?`);
  } else if (lowerDrug.includes('ozempic') || lowerDrug.includes('semaglutide') || lowerDrug.includes('wegovy')) {
    stewardship = `GLP-1 receptor agonists like ${drugName} are potent metabolic agents requiring clinical titration, baseline pancreatic/thyroid risk assessment, and renal monitoring.`;
    diagnosticNeeded = 'Baseline HbA1c, fasting glucose, renal panel (eGFR), and personal/family thyroid history check.';
    pharmacistExplanation = `${drugName} is indicated for glycemic management in Type 2 Diabetes and specific chronic weight management protocols. It is not an over-the-counter quick fix and requires strict physician supervision.`;
    alerts.push('Prescription Only: Never source GLP-1 medications from unverified online outlets due to counterfeit risks.');
    recommendedAction = 'Schedule a consultation with your primary physician or endocrinologist.';
    questionsForDoctor.push(`What is the recommended dose titration schedule?`);
    questionsForDoctor.push(`How do I manage initial nausea and ensure proper hydration?`);
  } else if (lowerDrug.includes('ibuprofen') || lowerDrug.includes('advil') || lowerDrug.includes('motrin')) {
    stewardship = `NSAIDs like Ibuprofen are effective for inflammatory pain, but chronic or high-dose use can cause gastrointestinal ulceration, elevate blood pressure, and strain kidney function.`;
    diagnosticNeeded = 'If pain or fever persists >3-5 days, clinical evaluation of the underlying cause is recommended.';
    pharmacistExplanation = `Ibuprofen should be taken with food at the lowest effective dose for the shortest necessary duration. Avoid if you have active stomach ulcers, advanced kidney impairment, or third-trimester pregnancy.`;
    recommendedAction = 'Verify OTC dose with a pharmacist and confirm no contraindications with your current medications.';
    questionsForDoctor.push(`Is Ibuprofen safe with my current health conditions and other medications?`);
    questionsForDoctor.push(`What is the maximum daily dose I can safely take?`);
  } else {
    stewardship = `Every medication carries specific indications, metabolic pathways, and potential drug-drug or disease interactions.`;
    diagnosticNeeded = 'Clinical assessment by a healthcare provider to establish appropriate therapy.';
    pharmacistExplanation = `Before taking ${drugName}, it is essential to review your complete medication list, existing health conditions, and intended therapeutic goal with a pharmacist or physician.`;
    recommendedAction = 'Discuss this medicine with your healthcare provider or local pharmacist.';
    questionsForDoctor.push(`Is ${drugName} the most appropriate and safest option for my symptoms?`);
    questionsForDoctor.push(`Are there any food, beverage, or drug interactions I should be aware of?`);
  }

  if (hasAllergies) {
    alerts.push('Allergy Screening Alert: Please verify your specific drug allergies with your pharmacist to rule out cross-reactivity.');
  }

  if (targetPerson.toLowerCase().includes('someone else') || targetPerson.toLowerCase().includes('friend') || targetPerson.toLowerCase().includes('child')) {
    alerts.push('Recipient Safety Alert: Never share prescription medicines with friends or family members. Dosing, contraindications, and organ clearances differ significantly between individuals.');
  }

  return {
    drugName,
    userReason,
    whoRecommended,
    wasPrescribed,
    priorExperience,
    hasAllergies,
    hasTestResult,
    targetPerson,
    stewardshipWarning: stewardship,
    diagnosticTestingNeeded: diagnosticNeeded,
    safetyAlerts: alerts,
    pharmacistExplanation,
    questionsForDoctor,
    recommendedAction
  };
}
