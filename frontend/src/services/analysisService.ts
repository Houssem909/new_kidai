// src/services/analysisService.ts
import axios from "axios";

const API_BASE_URL = "http://localhost:3000";

/* =======================
   Types
======================= */

export interface StudentAnalysisResponse {
  aiAnalysis: string;
  userId: string;
  academic: {
    averageScorePerSubject: {
      subject: string;
      averageScore: string;
      avgTimeTaken: string;
      totalExercises: string;
    }[];
    scorePerExercise: any[];
    scoreImprovement: {
      date: string;
      score: number;
    }[];
  };
  progression: {
    scoreEvolution: {
      date: string;
      score: number;
      timeTaken: number;
      subject: string;
    }[];
    subjectChapterBreakdown: {
      subject: string;
      chapter: string;
      grade: string;
      avgScore: string;
    }[];
  };
  engagement: {
    averageSessionDuration: {
      avgDurationMinutes: string;
    };
  };
  behavioral: {
    activityDays: any;
    totalExercisesDone: number;
  };
  insight: {
    briefSummary: string;
    strengths: string[];
    focusAreas: string[];
    advice: string[];
    nextGoal: string;
  };
}

/* KPI response (based on your backend) */
export interface StudentKpiResponse {
  userId: string;
  academic: any;
  behavioral: any;
  engagement: any;
  progression: any;
}

/* =======================
   API Calls
======================= */

/**
 * 1. Full AI analysis
 */
export async function getStudentAnalysis(userId: string) {
  const { data } = await axios.get<StudentAnalysisResponse>(
    `${API_BASE_URL}/data-analysis/${userId}`
  );

  return data;
}

/**
 * 2. KPI fetch (separate endpoint)
 */
export async function getStudentKpis(userId: string) {
  const { data } = await axios.get<StudentKpiResponse>(
    `${API_BASE_URL}/data-analysis/kpi/${userId}`
  );

  return data;
}
