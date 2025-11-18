export interface StudyDetails {
  source: string;
  evidenceLevel: string;
  location?: string;
  patients?: number;
  gender?: string;
  ageRange?: string;
  phototypes?: Record<string, string>;
  followUp?: string;
  evaluationMethods?: string[];
  reference?: string;
  note?: string;
  studyType?: string;
}

export interface Outcome {
  parameter: string;
  result: string;
  pValue: string;
  significance: string;
}

export interface ProtocolPhase {
  name: string;
  duration?: string;
  pH?: string;
  components?: string[];
  wavelength?: string;
  frequency?: string;
  energy?: string;
}

export interface Protocol {
  phase1: ProtocolPhase;
  phase2: ProtocolPhase;
  phase3: ProtocolPhase;
  phase4?: ProtocolPhase;
  homeCare?: {
    name: string;
    products: string[];
  };
}

export interface ClinicalCase {
  area?: string;
  results?: string[];
  timeline?: string;
  note?: string;
}

export interface ClinicalStudyShort {
  ingredient: string;
  duration: string;
  measurement: string;
  result: string;
}

export interface TreatmentData {
  name: string;
  color: string;
  icon: string;
  wavelength: string;
  studyDetails?: StudyDetails;
  clinicalFindings?: Record<string, string>;
  outcomes?: Outcome[];
  protocol: Protocol;
  mechanismOfAction: Record<string, string>;
  evidenceBase: Record<string, string[]>;
  safetyProfile: Record<string, string>;
  conclusions: string[];
  clinicalCases?: ClinicalCase[];
  clinicalStudy?: ClinicalStudyShort;
}

export interface ClinicalData {
  [key: string]: TreatmentData;
}