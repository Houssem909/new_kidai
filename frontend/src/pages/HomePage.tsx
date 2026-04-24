import { useState, useEffect } from "react";
import {
  getStudentAnalysis,
  getStudentKpis,
  type StudentAnalysisResponse,
  type StudentKpiResponse,
} from "../services/analysisService";

import "./HomePage.css";

// Components
import SectionCard from "../components/layout/SectionCard";
import InsightCard from "../components/panels/InsightCard";
import MetricsRow from "../components/layout/MetricsRow";
import SubjectBarChart from "../components/renderers/SubjectBarChart";
import ScorePerExerciseLineChart from "../components/renderers/ScorePerExerciseLineChart";
import ChapterPerformanceChart from "../components/renderers/ChapterPerformanceChart";
import TimeVsScoreScatterChart from "../components/renderers/TimeVsScoreScatterChart";
import ScoreEvolutionLineChart from "../components/renderers/ScoreEvolutionLineChart";
import ActivityCalendar from "../components/renderers/ActivityCalendar";

const SUBJECT_COLORS: Record<string, string> = {
  Mathematics: "#7C6FCD",
  Sciences: "#E8981D",
  French: "#2BAE82",
};

const CHAPTER_COLORS: Record<string, string> = {
  "Sciences · Energy": "#E8981D",
  "French · Grammar": "#2BAE82",
  "Mathematics · Equations": "#9D95DE",
  "Mathematics · Triangles & Angles": "#E07070",
};

const USER_ID = "user-student-001";
const cacheKey = `student_analysis_${USER_ID}`;

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  const [kpiData, setKpiData] = useState<StudentKpiResponse | null>(null);
  const [analysisData, setAnalysisData] = useState<StudentAnalysisResponse | null>(null);
  const [showInsights, setShowInsights] = useState(false);
  const [insightLoading, setInsightLoading] = useState(false);

  useEffect(() => {
    getStudentKpis(USER_ID).then(setKpiData).catch(console.error);

    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      try {
        setAnalysisData(JSON.parse(cached));
        setShowInsights(true);
      } catch {
        localStorage.removeItem(cacheKey);
      }
    }

    setMounted(true);
  }, []);

  const handleLoadInsights = async (force = false) => {
    if (!force) {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        try {
          setAnalysisData(JSON.parse(cached));
          setShowInsights(true);
          return;
        } catch {
          localStorage.removeItem(cacheKey);
        }
      }
    }

    setInsightLoading(true);
    try {
      const res = await getStudentAnalysis(USER_ID);
      setAnalysisData(res);
      setShowInsights(true);
      localStorage.setItem(cacheKey, JSON.stringify(res));
    } catch (err) {
      console.error(err);
    } finally {
      setInsightLoading(false);
    }
  };

  if (!kpiData) {
    return <div className="page-loading">Loading your dashboard…</div>;
  }

  /* ── Derived data ── */
  const subjectBarData = kpiData.academic.averageScorePerSubject.map(
    (s: { subject: any; averageScore: string; avgTimeTaken: string }) => ({
      subject: s.subject,
      score: parseFloat(s.averageScore),
      time: parseFloat(s.avgTimeTaken),
    })
  );

  const exerciseLineData = kpiData.progression.scoreEvolution.map(
    (ex: { score: any; subject: any; timeTaken: any }, i: number) => ({
      name: `Ex ${i + 1}`,
      score: ex.score,
      subject: ex.subject,
      timeTaken: ex.timeTaken,
    })
  );

  const chapterData = kpiData.progression.subjectChapterBreakdown.map(
    (c: { subject: any; chapter: any; avgScore: string }) => ({
      label: `${c.subject} · ${c.chapter}`,
      score: parseFloat(c.avgScore),
    })
  );

  const scatterData = kpiData.progression.scoreEvolution.map(
    (ex: { timeTaken: any; score: any; subject: any }) => ({
      x: ex.timeTaken,
      y: ex.score,
      subject: ex.subject,
    })
  );

  const avgSession = Math.round(
    parseFloat(kpiData.engagement.averageSessionDuration.avgDurationMinutes)
  );

  const bestSubject = [...kpiData.academic.averageScorePerSubject].sort(
    (a, b) => parseFloat(b.averageScore) - parseFloat(a.averageScore)
  )[0];

  /* ── UI ── */
  return (
    <div className="page-wrapper">
      <div className={`content-container ${mounted ? "is-visible" : ""}`}>

        {/* ── Header ── */}
        <header className="page-header">
          <h1 className="main-title">Your Learning Journey</h1>
          <p className="subtitle">
            Track your progress, discover insights, and keep growing! 🌱
          </p>
        </header>

        {/* ── Metrics ── */}
        <MetricsRow
          exercisesDone={kpiData.behavioral.totalExercisesDone}
          avgSession={avgSession}
          bestSubjectScore={parseFloat(bestSubject.averageScore)}
          bestSubject={bestSubject.subject}
          activeDays={kpiData.behavioral.activityDays.length}
        />

        {/* ── AI Insights ── */}
        <h2 className="section-title">
          <span>🤖</span> AI Insights
        </h2>

        {showInsights && analysisData ? (
          <>
            <InsightCard
              insight={analysisData.insight}
              aiAnalysis={typeof analysisData.aiAnalysis === "string" ? analysisData.aiAnalysis : ""}
            />

            <div className="regen-row">
              <button
                className="cta-btn secondary"
                onClick={() => handleLoadInsights(true)}
                disabled={insightLoading}
              >
                {insightLoading ? "🔄 Regenerating…" : "🔄 Regenerate analysis"}
              </button>
            </div>
          </>
        ) : (
          <div className="insight-cta">
            <button
              className="cta-btn"
              onClick={() => handleLoadInsights(false)}
              disabled={insightLoading}
            >
              {insightLoading ? "Analyzing…" : "Generate AI analysis"}
            </button>
          </div>
        )}

        {/* ── Academic Performance ── */}
        <h2 className="section-title">
          <span>📊</span> Academic Performance
        </h2>

        <div className="grid-2">
          <SectionCard title="Average score by subject">
            <SubjectBarChart data={subjectBarData} subjectColors={SUBJECT_COLORS} />
          </SectionCard>

          <SectionCard title="Score per exercise">
            <ScorePerExerciseLineChart data={exerciseLineData} subjectColors={SUBJECT_COLORS} />
          </SectionCard>
        </div>

        <div className="grid-2">
          <SectionCard title="Chapter performance">
            <ChapterPerformanceChart data={chapterData} chapterColors={CHAPTER_COLORS} />
          </SectionCard>

          <SectionCard title="Time vs Score">
            <TimeVsScoreScatterChart data={scatterData} subjectColors={SUBJECT_COLORS} />
          </SectionCard>
        </div>

        {/* ── Engagement & History ── */}
        <h2 className="section-title">
          <span>🔥</span> Engagement & History
        </h2>

        <div className="grid-3">
          <SectionCard title="Score evolution" className="span-2">
            <ScoreEvolutionLineChart data={exerciseLineData} subjectColors={SUBJECT_COLORS} />
          </SectionCard>

          <SectionCard title="Login activity">
            <ActivityCalendar
              activeDays={kpiData.behavioral.activityDays.map(
                (d: { activeDate: any }) => d.activeDate
              )}
            />
            <div className="activity-legend">
              <div className="legend-dot" />
              <span>Active day</span>
            </div>
          </SectionCard>
        </div>

      </div>
    </div>
  );
}