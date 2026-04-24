// src/components/layout/Topbar.tsx
import { useState, useEffect } from 'react';
import { Bell, Globe, Sparkles, User, Settings, Moon, Sun } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Topbar.css';

const LANGUAGES = ['English', 'French', 'Arabic'];

export default function Topbar() {
  const { logout } = useAuth();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof document === 'undefined') {
      return false;
    }

    const storedTheme = localStorage.getItem('kidai-theme');
    if (storedTheme) {
      return storedTheme === 'dark';
    }

    return document.documentElement.classList.contains('dark-theme');
  });
  const [notifications] = useState(3); // Mock notification count

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    document.documentElement.classList.toggle('dark-theme', isDarkMode);
    localStorage.setItem('kidai-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((value) => !value);
  };

  return (
    <header className="topbar">
      <div className="topbar__glow" />

      <div className="greeting-area">
        <div className="greeting-content">
          <div className="greeting-text">
            <h2 className="greeting-title">Welcome back !</h2>
            <p className="greeting-sub">Ready for some learning adventure?</p>
          </div>
        </div>
      </div>

      <div className="topbar-actions">
        {/* Language Selector */}
        <div className="lang-pill">
          <Globe size={16} strokeWidth={2.5} />
          <select className="lang-select" defaultValue="English">
            {LANGUAGES.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>

        {/* Theme Toggle */}
        <button
          className="icon-btn theme-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {isDarkMode ? <Sun size={18} strokeWidth={2.5} /> : <Moon size={18} strokeWidth={2.5} />}
        </button>

        {/* Notifications */}


        {/* Sparkles/Quick Actions */}


        {/* Profile Menu */}
        <div className="profile-menu">
          <button className="profile-btn">
            <span className="profile-name">User</span>
            <span className="profile-arrow">▼</span>
          </button>

          {/* Dropdown Menu */}
          <div className="profile-dropdown">
            <div className="dropdown-item">
              <User size={16} />
              <span>Profile</span>
            </div>
            <div className="dropdown-item">
              <Settings size={16} />
              <span>Settings</span>
            </div>
            <div className="dropdown-divider" />
            <div className="dropdown-item logout" onClick={logout}>
              <span>👋</span>
              <span>Log out</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

