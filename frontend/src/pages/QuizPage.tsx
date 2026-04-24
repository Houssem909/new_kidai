import { useState, useEffect } from "react";
import { runPipeline } from "../services/orchestratorApi";
import type { PipelineResponse } from "../types/pipeline";
import "./QuizPage.css";

const STORAGE_KEY = "quiz-data";

export default function QuizPage() {
  const [data, setData] = useState<PipelineResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const quiz = data?.contentOutput?.quizQuestions;

  // =========================
  // LOAD FROM LOCAL STORAGE
  // =========================
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);
      setData(parsed.data);
      setCurrentIndex(parsed.currentIndex || 0);
      setScore(parsed.score || 0);
    }
  }, []);

  // =========================
  // SAVE TO LOCAL STORAGE
  // =========================
  useEffect(() => {
    if (!data) return;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        data,
        currentIndex,
        score,
      })
    );
  }, [data, currentIndex, score]);

  // =========================
  // GENERATE NEW QUIZ
  // =========================
  const handleGenerate = async () => {
    setLoading(true);

    const result = await runPipeline("user-student-001", "QUIZ");

    setData(result);
    setCurrentIndex(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);

    setLoading(false);
  };

  // =========================
  // RESTART SAME QUIZ
  // =========================
  const handleRestart = () => {
    setCurrentIndex(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
  };

  const currentQuestion = quiz?.[currentIndex];

  const handleSubmit = () => {
    if (!currentQuestion || !selected) return;

    const isCorrect = selected === currentQuestion.correctAnswer;

    if (isCorrect) setScore((s) => s + 1);

    setShowResult(true);
  };

  const nextQuestion = () => {
    setSelected(null);
    setShowResult(false);
    setCurrentIndex((i) => i + 1);
  };

  const isFinished = quiz && currentIndex >= quiz.length;

  return (
    <div className="quiz-container">

      <h1>🧠 Quiz Mode</h1>

      {/* TOP BUTTON */}
      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate Quiz"}
      </button>

      {!quiz && !loading && (
        <p>Click generate to start</p>
      )}

      {quiz && !isFinished && currentQuestion && (
        <div className="quiz-card">

          <h2>
            Question {currentIndex + 1} / {quiz.length}
          </h2>

          <p className="question">{currentQuestion.question}</p>

          <div className="options">
            {currentQuestion.options.map((opt) => (
              <button
                key={opt.label}
                className={`option ${
                  selected === opt.label ? "selected" : ""
                }`}
                onClick={() => setSelected(opt.label)}
                disabled={showResult}
              >
                {opt.label}. {opt.text}
              </button>
            ))}
          </div>

          {!showResult ? (
            <button onClick={handleSubmit} disabled={!selected}>
              Submit
            </button>
          ) : (
            <div className="result">
              {selected === currentQuestion.correctAnswer ? (
                <p className="correct">✅ Correct!</p>
              ) : (
                <p className="wrong">
                  ❌ Wrong (Correct: {currentQuestion.correctAnswer})
                </p>
              )}

              <p className="explanation">
                {currentQuestion.explanation}
              </p>

              <button onClick={nextQuestion}>
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* FINISHED STATE */}
      {isFinished && (
        <div className="final">
          <h2>🎉 Quiz Completed</h2>

          <p>
            Score: {score} / {quiz.length}
          </p>

          <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
            
            {/* RESTART SAME QUIZ */}
            <button onClick={handleRestart}>
              🔁 Restart Quiz
            </button>

            {/* GENERATE NEW QUIZ */}
            <button onClick={handleGenerate}>
              🔄 Generate New Quiz
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
