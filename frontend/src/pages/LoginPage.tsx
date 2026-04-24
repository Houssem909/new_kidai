// src/pages/LoginPage.tsx
import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LoginPage.css';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const password = (form.elements.namedItem('password') as HTMLInputElement).value;

    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      navigate('/home', { replace: true });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      {/* Left decorative panel */}
      <aside className="auth-panel">
        <div className="panel-logo">kidai <span>platform</span></div>
        <div className="panel-tagline">
          <h2>Intelligence for<br /><em>every decision</em></h2>
          <p>The AI-powered platform that transforms how your team works, learns, and grows.</p>
        </div>
        <div className="panel-features">
          <div className="feature-item"><div className="feature-dot" />AI-assisted workflows</div>
          <div className="feature-item"><div className="feature-dot" />Real-time collaboration</div>
          <div className="feature-item"><div className="feature-dot" />Enterprise-grade security</div>
        </div>
      </aside>

      {/* Right form */}
      <main className="auth-form-side">
        <div className="auth-card page-enter">
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Sign in to your Kidai account to continue.</p>

          {error && <div className="alert alert-error">⚠ {error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <div className="label-row">
                <label className="form-label" htmlFor="password" style={{ margin: 0 }}>Password</label>
                <Link to="/forgot-password" className="btn-link" style={{ fontSize: 13 }}>
                  Forgot password?
                </Link>
              </div>
              <div className="form-input-wrapper">
                <input
                  id="password"
                  name="password"
                  type={showPw ? "text" : "password"}
                  className="form-input has-icon"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                />
                <button type="button" className="input-toggle" onClick={() => setShowPw(!showPw)} aria-label="Toggle password">
                  {showPw ? (
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <label className="checkbox-label">
              <input type="checkbox" name="remember" /> Remember me for 30 days
            </label>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? <><div className="spinner" /> Signing in…</> : 'Sign in'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
