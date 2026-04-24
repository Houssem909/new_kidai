import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import type { ContentType } from '../../types/pipeline';
import './Sidebar.css';

const NAV_ITEMS: {
  type: ContentType | 'HOME';
  label: string;
  emoji: string;
  color: string;
  bg: string;
  glow: string;
  path: string;
}[] = [
  { type: 'HOME',     label: 'Home',     emoji: '🏠', color: '#7c3aed', bg: 'rgba(124,58,237,0.08)',  glow: 'rgba(124,58,237,0.2)',  path: '/home'     },
  { type: 'TALE',     label: 'Tale',     emoji: '📖', color: '#db2777', bg: 'rgba(219,39,119,0.08)',  glow: 'rgba(219,39,119,0.2)',  path: '/tale'     },
  { type: 'COMIC',    label: 'Comics',   emoji: '💥', color: '#d97706', bg: 'rgba(217,119,6,0.08)',   glow: 'rgba(217,119,6,0.2)',   path: '/comic'    },
  { type: 'LESSON',   label: 'Lesson',   emoji: '🌟', color: '#059669', bg: 'rgba(5,150,105,0.08)',   glow: 'rgba(5,150,105,0.2)',   path: '/lesson'   },
  { type: 'EXERCISE', label: 'Exercise', emoji: '💪', color: '#2563eb', bg: 'rgba(37,99,235,0.08)',   glow: 'rgba(37,99,235,0.2)',   path: '/exercise' },
  { type: 'QUIZ',     label: 'Quiz',     emoji: '🧩', color: '#ea580c', bg: 'rgba(234,88,12,0.08)',   glow: 'rgba(234,88,12,0.2)',   path: '/quiz'     },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar__logo">
        <img src="src\assets\logo.png" alt="KidAI Logo" className="sidebar__logo-img" />
      </div>

      {/* Nav */}
      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.type}
              className={`nav-btn${isActive ? ' nav-btn--active' : ''}`}
              style={{
                '--item-color': item.color,
                '--item-bg': item.bg,
                '--item-glow': item.glow,
              } as React.CSSProperties}
              onClick={() => navigate(item.path)}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="nav-icon">{item.emoji}</span>
              <span className="nav-label">{item.label}</span>
              {isActive && <span className="nav-dot" aria-hidden="true" />}
            </button>
          );
        })}
      </nav>

      {/* Divider */}
      <div className="sidebar__divider" aria-hidden="true" />

      {/* Logout */}
      <button className="logout-btn" onClick={logout}>
        <span className="logout-icon">
          <span className="logout-emoji">👋</span>
        </span>
        <span>Log out</span>
      </button>
    </aside>
  );
}