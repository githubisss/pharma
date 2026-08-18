export type ConcernLevel = 'LOW_CONCERN' | 'NEEDS_ATTENTION' | 'URGENT';

export type NextStepType = 
  | 'pharmacist_assessment' 
  | 'diagnostic_testing' 
  | 'doctor_consultation' 
  | 'urgent_care';

export interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user' | 'system';
  text: string;
  timestamp: string;
  options?: string[];
  stepIndex?: number;
  isRedFlag?: boolean;
  redFlagDetails?: string;
  uncertaintyNote?: string;
}

export interface PatientHistory {
  age: string;
  sex: 'male' | 'female' | 'other' | '';
  pregnancyStatus: 'none' | 'pregnant' | 'breastfeeding' | 'n/a';
  weight?: string;
  conditions: string[];
  allergies: string[];
  currentMedications: string[];
  previousTreatments: string;
  previousReactions: string;
  durationOfIllness: string;
  previousAntibioticUse: 'none' | 'last_month' | 'last_3_months' | 'last_6_months' | 'unknown';
}

export interface DrugInteraction {
  drugA: string;
  drugB: string;
  severity: 'low' | 'moderate' | 'high';
  explanation: string;
}

export interface SafetyCheckResult {
  overallLevel: ConcernLevel;
  redFlags: string[];
  drugAllergyConflicts: string[];
  drugInteractions: DrugInteraction[];
  pregnancyConcerns: string[];
  organConsiderations: string[];
  duplicateTherapy: string[];
  guidance: string;
}

export interface PossibleCause {
  title: string;
  explanation: string;
  uncertaintyContext: string;
}

export interface SafetyConsiderationItem {
  title: string;
  level: ConcernLevel;
  details: string;
}

export interface RecommendedPathway {
  type: NextStepType;
  title: string;
  description: string;
  suggestedTests?: string[];
  actionPoints: string[];
}

export interface AssessmentResult {
  id: string;
  createdAt: string;
  symptoms: string[];
  duration: string;
  severity: string;
  patientHistory: Partial<PatientHistory>;
  symptomsSummary: string;
  possibleCauses: PossibleCause[];
  safetyConsiderations: SafetyConsiderationItem[];
  informationStillNeeded: string[];
  recommendedNextStep: RecommendedPathway;
  medicineGuidance?: string;
  requestedDrugReview?: DrugScreeningResult;
  followUp?: {
    status: 'improving' | 'no_change' | 'worse';
    timestamp: string;
    note: string;
    escalated: boolean;
    escalationGuidance?: string;
  };
}

export interface DrugScreeningResult {
  drugName: string;
  userReason: string;
  whoRecommended: string;
  wasPrescribed: boolean;
  priorExperience: string;
  hasAllergies: boolean;
  hasTestResult: boolean;
  targetPerson: string;
  stewardshipWarning: string;
  diagnosticTestingNeeded: string;
  safetyAlerts: string[];
  pharmacistExplanation: string;
  questionsForDoctor: string[];
  recommendedAction: string;
}

export interface MedicineInfo {
  id: string;
  name: string;
  genericName: string;
  brandNames?: string[];
  drugClass: string;
  indications: string[];
  usageDirections: string;
  commonSideEffects: string[];
  precautions: string[];
  drugInteractions: string[];
  foodInteractions: string[];
  missedDoseGuidance: string;
  storage: string;
  whenToSeekHelp: string[];
  requiresPrescription: boolean;
  isAntibiotic: boolean;
}

export interface FollowUpLog {
  id: string;
  consultationId?: string;
  date?: string;
  timestamp?: string;
  status: 'improving' | 'no_change' | 'worse';
  notes?: string;
  escalated?: boolean;
  advice?: string;
}

export interface QRCampaignPreset {
  id: string;
  name: string;
  description: string;
  sourceKey: string;
  recommendedSetting: string;
  iconName: string;
}

export interface QRStats {
  totalScans: number;
  totalStarts: number;
  totalCompleted: number;
  conversionRate: number;
  completionRate: number;
  sources: Record<string, { scans: number; starts: number; completed: number }>;
  recentActivity: Array<{
    id: string;
    source: string;
    eventType: 'scan' | 'consultation_start' | 'consultation_completed';
    timestamp: string;
    userAgent?: string;
  }>;
}


