/* ============================================
   TYPES - Placement Readiness Platform
   ============================================ */

export type SkillConfidence = "know" | "practice";

export interface SkillConfidenceMap {
  [skill: string]: SkillConfidence;
}

export interface HistoryEntry {
  id: string;
  timestamp: number;
  jobDescription: string;
  companyName?: string;
  roleTitle?: string;
  readinessScore: number;
  adjustedScore?: number;
  skills: string[];
  skillConfidenceMap: SkillConfidenceMap;
  sevenDayPlan: string[];
  roundChecklist: string[];
  tenQuestions: string[];
  weakAreas: string[];
  strongAreas: string[];
}

export interface AnalysisResult {
  readinessScore: number;
  skills: string[];
  sevenDayPlan: string[];
  roundChecklist: string[];
  tenQuestions: string[];
  weakAreas: string[];
  strongAreas: string[];
}

export type StatusType = 'not-started' | 'in-progress' | 'shipped';

export interface TopBarProps {
  appName: string;
  currentStep: number;
  totalSteps: number;
  status: StatusType;
}

export interface ContextHeaderProps {
  headline: string;
  subtext: string;
}

export interface ProofFooterProps {
  items: {
    label: string;
    checked: boolean;
  }[];
}
