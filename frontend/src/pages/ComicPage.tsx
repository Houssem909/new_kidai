import { useEffect, useState } from 'react';
import { runPipeline } from '../services/orchestratorApi';
import type { PipelineResponse } from '../types/pipeline';
import { saveLatestComic, getLatestComic } from '../db/comicsDB';
import './ComicPage.css';

const SFX = ['POW!', 'ZAP!', 'BOOM!', 'WOW!', 'HUH?', 'SNAP!'];

type Stage = 'idle' | 'generating' | 'open';

export default function ComicPage() {
  const [data, setData] = useState<PipelineResponse | null>(null);
  const [stage, setStage] = useState<Stage>('idle');

  /* ── Load saved comic (separate from TalePage) ── */
  useEffect(() => {
    const load = async () => {
      try {
        const saved = await getLatestComic();

        if (saved) {
          setData(saved);
          setStage('open');
        }
      } catch (e) {
        console.error('Failed to load saved comic', e);
      }
    };

    load();
  }, []);

  const handleGenerate = async () => {
    if (stage === 'generating') return;

    setStage('generating');

    try {
      const result = await runPipeline('user-student-001', 'COMIC');

      setData(result);

      // save only after success
      await saveLatestComic(result);

      setStage('open');
    } catch (error) {
      console.error('Comic generation failed:', error);

      // keep previous comic if backend fails
      setStage(data ? 'open' : 'idle');
    }
  };

  const handleRegenerate = async () => {
    if (stage === 'generating') return;

    setStage('generating');

    try {
      const result = await runPipeline('user-student-001', 'COMIC');

      setData(result);

      // overwrite only on success
      await saveLatestComic(result);

      setStage('open');
    } catch (error) {
      console.error('Comic regeneration failed:', error);

      // restore old comic instead of deleting it
      setStage('open');
    }
  };

  const panels = data?.mediaOutput?.pages || [];

  return (
    <div className="comic-page">
      <div className="comic-container">

        <div className="comic-header">
          <div>
            <h1 className="comic-header-title">💥 Comic Book</h1>
            <p className="comic-header-sub">
              Your story, panel by panel
            </p>
          </div>

          <button
            className="comic-generate-btn"
            onClick={stage === 'open' ? handleRegenerate : handleGenerate}
            disabled={stage === 'generating'}
          >
            {stage === 'generating'
              ? '⏳ Drawing...'
              : stage === 'open'
              ? '🔄 Regenerate'
              : '💥 Generate'}
          </button>
        </div>

        {stage === 'generating' && (
          <div className="comic-loading">
            <span className="comic-loading-sfx">
              DRAWING...
            </span>
          </div>
        )}

        {panels.length > 0 && stage !== 'generating' && (
          <div className="comic-grid">

            <div className="comic-row">
              {[0, 1, 2].map((idx) =>
                panels[idx] ? (
                  <div
                    key={idx}
                    className={`comic-panel panel-${idx + 1}`}
                  >
                    <div className="panel-inner">
                      <img
                        src={panels[idx].imageUrl}
                        className="comic-panel__img"
                        alt=""
                      />

                      <div className="comic-panel__overlay" />
                      <div className="comic-panel__number">
                        #{idx + 1}
                      </div>

                      <div className="comic-panel__sfx">
                        {SFX[idx]}
                      </div>

                      {panels[idx].dialogue && (
                        <div className="comic-panel__bubble">
                          {panels[idx].dialogue}
                        </div>
                      )}
                    </div>
                  </div>
                ) : null
              )}
            </div>

            <div className="comic-row">
              {[3, 4, 5].map((idx) =>
                panels[idx] ? (
                  <div
                    key={idx}
                    className={`comic-panel panel-${idx + 1}`}
                  >
                    <div className="panel-inner">
                      <img
                        src={panels[idx].imageUrl}
                        className="comic-panel__img"
                        alt=""
                      />

                      <div className="comic-panel__overlay" />
                      <div className="comic-panel__number">
                        #{idx + 1}
                      </div>

                      {panels[idx].dialogue && (
                        <div className="comic-panel__bubble">
                          {panels[idx].dialogue}
                        </div>
                      )}
                    </div>
                  </div>
                ) : null
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
