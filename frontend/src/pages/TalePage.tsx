import { useState, useEffect, useRef } from 'react';
import Flipbook from '../components/Flipbook';
import { runPipeline } from '../services/orchestratorApi';
import type { PipelineResponse } from '../types/pipeline';
import { saveLatestTale, getLatestTale } from '../db/talesDB';
import './TalePage.css';

type Stage = 'idle' | 'generating' | 'opening' | 'open';

export default function TalePage() {
  const [data, setData] = useState<PipelineResponse | null>(null);
  const [stage, setStage] = useState<Stage>('idle');
  const particlesRef = useRef<HTMLDivElement[]>([]);

  /* ── Load saved tale (IndexedDB) ── */
  useEffect(() => {
    const load = async () => {
      try {
        const saved = await getLatestTale();
        if (saved) {
          setData(saved);
          setStage('open');
        }
      } catch (e) {
        console.error('Failed to load saved tale', e);
      }
    };

    load();

    /* ── Spawn floating dust particles ── */
    const container = document.querySelector('.tale-page') as HTMLElement;
    if (!container) return;

    const particles: HTMLDivElement[] = [];

    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div');
      p.className = 'dust-particle';

      const size = Math.random() * 3 + 1.5;

      p.style.cssText = `
        left: ${Math.random() * 100}%;
        width: ${size}px;
        height: ${size}px;
        animation-duration: ${Math.random() * 12 + 10}s;
        animation-delay: ${Math.random() * -20}s;
        opacity: ${Math.random() * 0.5 + 0.1};
      `;

      container.appendChild(p);
      particles.push(p);
    }

    particlesRef.current = particles;

    return () => particles.forEach(p => p.remove());
  }, []);

  const handleGenerate = async () => {
    if (stage !== 'idle') return;

    setStage('generating');

    try {
      const result = await runPipeline('user-student-001', 'TALE');
      setData(result);
      await saveLatestTale(result);
      setStage('opening');
      setTimeout(() => setStage('open'), 1200);
    } catch (error) {
      console.error('Magic failed:', error);
      setStage('idle');
    }
  };

  const handleRegenerate = async () => {
    if (stage === 'generating') return;

    setStage('generating');
    setData(null);

    try {
      const result = await runPipeline('user-student-001', 'TALE');
      setData(result);
      await saveLatestTale(result);
      setStage('opening');
      setTimeout(() => setStage('open'), 1200);
    } catch (error) {
      console.error('Regeneration failed:', error);
      setStage('open');
    }
  };

  return (
    <div className="tale-page">
      <div className="tale-content">

        {stage === 'open' && (
          <div className="generate-btn-wrapper">
            <button className="generate-btn" onClick={handleRegenerate}>
              <span className="btn-icon">🔄</span>
              Regenerate Tale
            </button>
            <span className="btn-hint">Create a new version of your story</span>
          </div>
        )}

        {stage === 'idle' && (
          <p className="tale-top-title">
            ✦ &nbsp; Enchanted Tales &nbsp; ✦
          </p>
        )}

        {stage !== 'open' && (
          <div className={`book-closed-stage${stage === 'generating' ? ' generating' : ''}${stage === 'opening' ? ' opening' : ''}`}>

            <div className="book-cover-3d" onClick={stage === 'idle' ? handleGenerate : undefined}>

              <div className="book-spine" />

              <div className="book-cover-face">

                <div className="cover-gold-frame" />

                <svg className="cover-filigree" viewBox="0 0 340 510" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                  <g fill="none" stroke="#D4AF37" strokeWidth="1.2" opacity="0.75">
                    <path d="M 28,28 Q 40,20 55,28 Q 45,38 38,50" strokeWidth="1" />
                    <path d="M 28,28 Q 20,40 28,55 Q 38,45 50,38" strokeWidth="1" />
                    <circle cx="38" cy="18" r="3.5" fill="#D4AF37" opacity="0.5" />
                    <circle cx="18" cy="38" r="3.5" fill="#D4AF37" opacity="0.5" />
                    <path d="M 22,22 C 35,10 55,15 60,30" strokeWidth="0.8" opacity="0.6" />
                    <path d="M 22,22 C 10,35 15,55 30,60" strokeWidth="0.8" opacity="0.6" />
                    <path d="M 35,25 Q 42,22 48,26 Q 44,32 38,34" strokeWidth="0.7" />
                    <path d="M 25,35 Q 22,42 26,48 Q 32,44 34,38" strokeWidth="0.7" />
                  </g>
                </svg>

                <div className="cover-inner">
                  <div className="cover-emblem">📜</div>
                  <div className="cover-divider" />
                  <p className="cover-title-text">Tales of Wonder</p>
                  <p className="cover-title-text" style={{ fontSize: 'clamp(0.65rem, 2vw, 0.85rem)' }}>& Ancient Magic</p>
                  <div className="cover-divider" />
                  <p className="cover-subtitle-text">Illustrated Chronicles</p>
                </div>

                {stage === 'generating' && (
                  <div className="loading-overlay">
                    <span className="rune-spinner">⚗️</span>
                    <p className="loading-text">Weaving the tale…</p>
                  </div>
                )}

              </div>

              <div className="book-glow" />
            </div>

            {stage === 'idle' && (
              <div className="generate-btn-wrapper">
                <button className="generate-btn" onClick={handleGenerate}>
                  <span className="btn-icon">✦</span>
                  Generate Your Tale
                </button>
                <span className="btn-hint">Open the book to begin</span>
              </div>
            )}

          </div>
        )}

        {stage === 'open' && data?.mediaOutput && (
          <div className="book-open-stage tale-flipbook-wrapper">
            <Flipbook media={data.mediaOutput} />
          </div>
        )}

      </div>
    </div>
  );
}
