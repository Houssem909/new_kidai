// src/pages/ForgotPasswordPage.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { forgotPassword } from '../services/authService';
import './LoginPage.css';

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value;
    setError(null);
    setLoading(true);
    try {
      await forgotPassword(email);
      setSentTo(email);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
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

      <main className="auth-form-side">
        <div className="auth-card page-enter">
          {sentTo ? (
            /* ── Success state ── */
            <div className="success-center">
              <div className="success-icon">
                <svg width="32" height="32" fill="none" stroke="#15803d" strokeWidth="2.5" viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h1 className="auth-title">Check your email</h1>
              <p className="auth-subtitle">
                We've sent a password reset link to <strong>{sentTo}</strong>.
                Check your inbox (and spam folder) — the link expires in <strong>1 hour</strong>.
              </p>
              <div className="alert alert-info" style={{ textAlign: 'left' }}>
                Don't see it? Check your spam folder or try a different email.
              </div>
              <Link to="/login" className="btn-primary" style={{ textDecoration: 'none', marginTop: 8 }}>
                Back to sign in
              </Link>
            </div>
          ) : (
            /* ── Form state ── */
            <>
              <Link to="/login" className="back-link">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <line x1="19" y1="12" x2="5" y2="12"/>
                  <polyline points="12 19 5 12 12 5"/>
                </svg>
                Back to sign in
              </Link>
              <h1 className="auth-title">Reset password</h1>
              <p className="auth-subtitle">
                Enter your email and we'll send you instructions to reset your password.
              </p>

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
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? <><div className="spinner" /> Sending…</> : 'Send reset link'}
                </button>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
