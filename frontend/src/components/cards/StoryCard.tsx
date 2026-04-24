import type { ContentType } from '../../types/pipeline';

const TYPE_CONFIG: Record<ContentType, { emoji: string; label: string; color: string; bg: string; accent: string }> = {
  TALE:     { emoji: '📖', label: 'Tale',     color: '#ff6b9d', bg: '#fff0f5', accent: '#ffe0ec' },
  COMIC:    { emoji: '💥', label: 'Comic',    color: '#f59e0b', bg: '#fffbeb', accent: '#fef3c7' },
  LESSON:   { emoji: '🌟', label: 'Lesson',   color: '#10b981', bg: '#f0fdf4', accent: '#d1fae5' },
  EXERCISE: { emoji: '💪', label: 'Exercise', color: '#3b82f6', bg: '#eff6ff', accent: '#dbeafe' },
  QUIZ:     { emoji: '🧩', label: 'Quiz',     color: '#f97316', bg: '#fff7ed', accent: '#ffedd5' },
};

const LOADING_MESSAGES: Record<ContentType, string[]> = {
  TALE:     ['Spinning a magical tale...', 'Once upon a time...', 'Adding fairy dust ✨'],
  COMIC:    ['Drawing super panels...', 'Ka-Pow! Loading...', 'Inking the pages 🎨'],
  LESSON:   ['Preparing your lesson...', 'Gathering knowledge ⭐', 'Making it fun! 🎯'],
  EXERCISE: ['Building your workout...', 'Getting ready 💪', 'Exercise incoming!'],
  QUIZ:     ['Crafting tricky questions...', 'Shuffling answers 🃏', 'Almost ready! 🧩'],
};

export default function StoryCard({
  data,
  loading,
  activeType,
}: {
  data: any;
  loading: boolean;
  activeType: ContentType | null;
}) {
  const cfg = activeType ? TYPE_CONFIG[activeType] : null;

  if (loading && activeType) {
    const msgs = LOADING_MESSAGES[activeType];
    return (
      <div className="story-card story-card--loading" style={{ '--card-color': cfg!.color, '--card-bg': cfg!.bg, '--card-accent': cfg!.accent } as React.CSSProperties}>
        <div className="loading-inner">
          <div className="loading-emoji">{cfg!.emoji}</div>
          <div className="loading-dots">
            <span /><span /><span />
          </div>
          <p className="loading-msg">{msgs[Math.floor(Date.now() / 1500) % msgs.length]}</p>
        </div>

        <style>{loadingStyles}</style>
      </div>
    );
  }

  if (!data || !cfg) {
    return (
      <div className="story-card story-card--empty">
        <div className="empty-inner">
          <div className="empty-icons">
            <span>📖</span><span>💥</span><span>🌟</span><span>💪</span><span>🧩</span>
          </div>
          <h2 className="empty-title">Pick your adventure!</h2>
          <p className="empty-sub">Choose a content type from the sidebar<br/>and let the magic begin ✨</p>

          <div className="type-pills">
            {Object.entries(TYPE_CONFIG).map(([type, c]) => (
              <span key={type} className="type-pill" style={{ background: c.accent, color: c.color }}>
                {c.emoji} {c.label}
              </span>
            ))}
          </div>
        </div>

        <style>{emptyStyles}</style>
      </div>
    );
  }

  const content = data.contentOutput;

  return (
    <div
      className="story-card story-card--filled"
      style={{ '--card-color': cfg.color, '--card-bg': cfg.bg, '--card-accent': cfg.accent } as React.CSSProperties}
    >
      <div className="card-header">
        <span className="card-type-badge">
          <span>{cfg.emoji}</span>
          <span>{cfg.label}</span>
        </span>
        <h2 className="card-title">{content?.title ?? 'Your Content'}</h2>
        {content?.subtitle && <p className="card-subtitle">{content.subtitle}</p>}
      </div>

      <div className="card-divider" />

      <div className="card-body">
        {content?.body ? (
          <p className="card-text">{content.body}</p>
        ) : (
          <pre className="card-json">{JSON.stringify(content, null, 2)}</pre>
        )}
      </div>

      {content?.tags && (
        <div className="card-tags">
          {content.tags.map((tag: string) => (
            <span key={tag} className="card-tag">{tag}</span>
          ))}
        </div>
      )}

      <style>{filledStyles}</style>
    </div>
  );
}

const base = `
  @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800;900&display=swap');

  .story-card {
    background: white;
    border-radius: 28px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.07);
    min-height: 420px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    flex: 1;
  }
`;

const loadingStyles = base + `
  .story-card--loading {
    background: var(--card-bg);
    border: 2.5px dashed var(--card-color);
    align-items: center;
    justify-content: center;
  }

  .loading-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }

  .loading-emoji {
    font-size: 64px;
    animation: bounce-emoji 0.7s ease-in-out infinite alternate;
    filter: drop-shadow(0 8px 16px rgba(0,0,0,0.15));
  }

  @keyframes bounce-emoji {
    0% { transform: translateY(0) rotate(-5deg); }
    100% { transform: translateY(-20px) rotate(5deg); }
  }

  .loading-dots {
    display: flex;
    gap: 8px;
  }

  .loading-dots span {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--card-color);
    animation: dot-pop 1.2s ease-in-out infinite;
  }

  .loading-dots span:nth-child(2) { animation-delay: 0.2s; }
  .loading-dots span:nth-child(3) { animation-delay: 0.4s; }

  @keyframes dot-pop {
    0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
    40% { transform: scale(1.3); opacity: 1; }
  }

  .loading-msg {
    font-family: 'Fredoka One', cursive;
    font-size: 18px;
    color: var(--card-color);
    opacity: 0.9;
  }
`;

const emptyStyles = base + `
  .story-card--empty {
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 100%);
    border: 2.5px dashed #c7d2fe;
  }

  .empty-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    text-align: center;
    padding: 40px;
  }

  .empty-icons {
    display: flex;
    gap: 8px;
    font-size: 28px;
    animation: sway 2s ease-in-out infinite;
  }

  .empty-icons span { animation: float-icon 2s ease-in-out infinite; }
  .empty-icons span:nth-child(2) { animation-delay: 0.2s; }
  .empty-icons span:nth-child(3) { animation-delay: 0.4s; }
  .empty-icons span:nth-child(4) { animation-delay: 0.6s; }
  .empty-icons span:nth-child(5) { animation-delay: 0.8s; }

  @keyframes float-icon {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }

  .empty-title {
    font-family: 'Fredoka One', cursive;
    font-size: 28px;
    color: #1e1b4b;
  }

  .empty-sub {
    font-family: 'Nunito', sans-serif;
    font-size: 15px;
    color: #8b8fa8;
    font-weight: 600;
    line-height: 1.6;
  }

  .type-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
    margin-top: 8px;
  }

  .type-pill {
    font-family: 'Nunito', sans-serif;
    font-weight: 800;
    font-size: 13px;
    padding: 6px 14px;
    border-radius: 100px;
    display: flex;
    align-items: center;
    gap: 5px;
  }
`;

const filledStyles = base + `
  .story-card--filled {
    background: var(--card-bg);
  }

  .card-header {
    padding: 28px 28px 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .card-type-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: white;
    border: 1.5px solid var(--card-accent);
    border-radius: 100px;
    padding: 5px 14px;
    font-family: 'Nunito', sans-serif;
    font-weight: 800;
    font-size: 13px;
    color: var(--card-color);
    width: fit-content;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  }

  .card-title {
    font-family: 'Fredoka One', cursive;
    font-size: 30px;
    color: #1e1b4b;
    line-height: 1.2;
  }

  .card-subtitle {
    font-family: 'Nunito', sans-serif;
    font-size: 15px;
    color: #8b8fa8;
    font-weight: 600;
  }

  .card-divider {
    height: 2px;
    background: var(--card-accent);
    margin: 0 28px;
    border-radius: 2px;
  }

  .card-body {
    padding: 20px 28px;
    flex: 1;
  }

  .card-text {
    font-family: 'Nunito', sans-serif;
    font-size: 16px;
    color: #374151;
    line-height: 1.8;
    font-weight: 600;
  }

  .card-json {
    font-size: 13px;
    color: #6b7280;
    background: white;
    border-radius: 14px;
    padding: 16px;
    overflow-x: auto;
    font-family: monospace;
    border: 1.5px solid var(--card-accent);
  }

  .card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 0 28px 24px;
  }

  .card-tag {
    font-family: 'Nunito', sans-serif;
    font-weight: 800;
    font-size: 12px;
    background: white;
    border: 1.5px solid var(--card-accent);
    color: var(--card-color);
    padding: 4px 12px;
    border-radius: 100px;
  }
`;