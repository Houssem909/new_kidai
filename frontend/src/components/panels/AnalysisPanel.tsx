const STAT_ICONS: Record<string, string> = {
  score: '⭐',
  level: '🎯',
  words: '📝',
  time: '⏱️',
  grade: '🏆',
  difficulty: '🔥',
  progress: '📈',
};

export default function AnalysisPanel({ analysis }: { analysis: any }) {
  return (
    <div className="analysis-panel">
      <div className="panel-header">
        <span className="panel-icon">🔍</span>
        <h3 className="panel-title">Analysis</h3>
      </div>

      {!analysis ? (
        <div className="panel-empty">
          <div className="empty-graphic">🤖</div>
          <p className="empty-text">AI analysis will appear here after you generate content</p>
        </div>
      ) : (
        <div className="panel-content">
          {typeof analysis === 'object' && !Array.isArray(analysis) ? (
            Object.entries(analysis).map(([key, val]) => {
              const icon = STAT_ICONS[key.toLowerCase()] ?? '📊';
              const isNumber = typeof val === 'number';
              const isPercent = key.toLowerCase().includes('percent') || key.toLowerCase().includes('progress');

              return (
                <div key={key} className="stat-card">
                  <div className="stat-icon">{icon}</div>
                  <div className="stat-info">
                    <span className="stat-key">{key.replace(/_/g, ' ')}</span>
                    {isPercent && isNumber ? (
                      <div className="stat-bar-wrap">
                        <div className="stat-bar" style={{ width: `${Math.min(100, val as number)}%` }} />
                        <span className="stat-val">{val}%</span>
                      </div>
                    ) : (
                      <span className="stat-val">{String(val)}</span>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <p className="analysis-text">{String(analysis)}</p>
          )}
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@600;700;800;900&display=swap');

        .analysis-panel {
          background: white;
          border-radius: 24px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.07);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          flex: 1;
          min-height: 420px;
        }

        .panel-header {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 20px 20px 16px;
          border-bottom: 2px solid #f3e8ff;
          background: linear-gradient(135deg, #f5f0ff 0%, #fff 100%);
        }

        .panel-icon {
          font-size: 20px;
          width: 36px;
          height: 36px;
          background: #f3e8ff;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .panel-title {
          font-family: 'Fredoka One', cursive;
          font-size: 20px;
          color: #7c3aed;
        }

        .panel-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex: 1;
          padding: 32px;
          gap: 16px;
          text-align: center;
        }

        .empty-graphic {
          font-size: 52px;
          animation: robot-blink 3s ease-in-out infinite;
        }

        @keyframes robot-blink {
          0%, 90%, 100% { transform: scale(1); }
          95% { transform: scale(0.95) rotate(3deg); }
        }

        .empty-text {
          font-family: 'Nunito', sans-serif;
          font-size: 14px;
          color: #9ca3af;
          font-weight: 600;
          line-height: 1.6;
        }

        .panel-content {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 16px;
          flex: 1;
          overflow-y: hidden;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #faf5ff;
          border: 1.5px solid #ede9fe;
          border-radius: 14px;
          padding: 12px 14px;
          transition: transform 0.2s;
        }

        .stat-card:hover {
          transform: translateX(3px);
          background: #f5f0ff;
        }

        .stat-icon {
          font-size: 18px;
          width: 34px;
          height: 34px;
          background: white;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 2px 6px rgba(0,0,0,0.06);
        }

        .stat-info {
          flex: 1;
          min-width: 0;
        }

        .stat-key {
          display: block;
          font-family: 'Nunito', sans-serif;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #9ca3af;
          margin-bottom: 3px;
        }

        .stat-val {
          font-family: 'Fredoka One', cursive;
          font-size: 17px;
          color: #7c3aed;
        }

        .stat-bar-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .stat-bar-wrap .stat-val {
          font-size: 14px;
          flex-shrink: 0;
        }

        .stat-bar {
          height: 8px;
          background: linear-gradient(90deg, #c77dff, #7c3aed);
          border-radius: 100px;
          flex: 1;
          min-width: 0;
          transition: width 0.8s ease;
        }

        .analysis-text {
          font-family: 'Nunito', sans-serif;
          font-size: 14px;
          color: #4b5563;
          font-weight: 600;
          line-height: 1.7;
          padding: 4px 0;
        }
      `}</style>
    </div>
  );
}