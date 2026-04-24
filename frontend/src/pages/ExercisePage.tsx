import { useEffect, useState } from 'react';
import { runPipeline } from '../services/orchestratorApi';
import type { PipelineResponse } from '../types/pipeline';
import './ExercisePage.css';

const STORAGE_KEY = 'latest_exercise_content';

export default function ExercisePage() {
  const [data, setData] = useState<PipelineResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [revealedAnswers, setRevealedAnswers] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setData(parsed);
      } catch (error) {
        console.error('Failed to parse saved exercise data:', error);
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const handleGenerate = async () => {
    try {
      setLoading(true);
      const result = await runPipeline('user-student-001', 'EXERCISE');

      setData(result);
      setRevealedAnswers([]);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    } catch (error) {
      console.error('Failed to generate exercises:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleAnswer = (index: number) => {
    setRevealedAnswers((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  const content = data?.contentOutput;

  return (
    <div className="exercise-page">
      <div className="exercise-container">
        <div className="exercise-header">
          <div>
            <h1>Exercise Generator</h1>
            <p>Personalized exercises based on student performance</p>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="generate-btn"
          >
            {loading
              ? 'Generating...'
              : content
              ? 'Regenerate Exercises'
              : 'Generate Exercises'}
          </button>
        </div>

        {!content && !loading && (
          <div className="empty-state">
            Click Generate Exercises to create a personalized exercise set.
          </div>
        )}

        {loading && (
          <div className="loading-state">Preparing exercises...</div>
        )}

        {content && !loading && (
          <div>
            <div className="exercise-card">
              <h2>{content.title}</h2>

              <p className="exercise-meta">
                Subject: {content.subject} • Grade: {content.targetGrade}
              </p>

              {content.metadata && (
                <div className="metadata-block">
                  <p>
                    <strong>Difficulty:</strong> {content.metadata.difficulty}
                  </p>
                  <p>
                    <strong>Estimated Duration:</strong>{' '}
                    {content.metadata.estimatedDurationMinutes} minutes
                  </p>
                  <p>
                    <strong>Goal:</strong> {content.metadata.pedagogicalGoal}
                  </p>
                </div>
              )}
            </div>

            <div className="exercise-list">
              {content.exercises?.map((exercise: any) => {
                const isOpen = revealedAnswers.includes(exercise.index);

                return (
                  <div key={exercise.index} className="exercise-item">
                    <h3 className="exercise-title">
                      Exercise {exercise.index}
                    </h3>

                    <p className="exercise-question">{exercise.question}</p>

                    {exercise.hint && (
                      <div className="hint-box">
                        <strong>Hint:</strong> {exercise.hint}
                      </div>
                    )}

                    <button
                      onClick={() => toggleAnswer(exercise.index)}
                      className="toggle-answer-btn"
                    >
                      {isOpen ? 'Hide Answer' : 'Show Answer'}
                    </button>

                    {isOpen && (
                      <div className="answer-box">
                        <p>
                          <strong>Correct Answer:</strong>{' '}
                          {exercise.correctAnswer}
                        </p>

                        {exercise.explanation && (
                          <p>
                            <strong>Explanation:</strong>{' '}
                            {exercise.explanation}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
