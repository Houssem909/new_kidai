// src/pages/ResetPasswordPage.tsx
import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { resetPassword, validateResetToken } from '../services/authService';
import './LoginPage.css';

function getStrength(pw: string) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(s, 4);
}

const COLORS = ['', '#ef4444', '#f97316', '#eab308', '#22c55e'];
const LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];

export default function ResetPasswordPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const token = params.get('token') ?? '';

  const [tokenValid, setTokenValid] = useState<boolean | null>(null); // null = loading
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [strength, setStrength] = useState(0);
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Validate the token on mount
  useEffect(() => {
    if (!token) { setTokenValid(false); return; }
    validateResetToken(token)
      .then(() => setTokenValid(true))
      .catch(() => setTokenValid(false));
  }, [token]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const password = (form.elements.namedItem('password') as HTMLInputElement).value;
    const confirmPassword = (form.elements.namedItem('confirmPassword') as HTMLInputElement).value;

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setError(null);
    setLoading(true);
    try {
      await resetPassword(token, password, confirmPassword);
      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setLoading(false);
    }
  };

  /* ── Loading state ── */
  if (tokenValid === null) {
    return (
      <div className="auth-layout">
        <aside className="auth-panel">
          <div className="panel-logo">kidai <span>platform</span></div>
        </aside>
        <main className="auth-form-side">
          <div className="auth-card" style={{ textAlign: 'center' }}>
            <div className="spinner" style={{ margin: '0 auto', borderColor: 'rgba(109,40,217,0.3)', borderTopColor: '#7c3aed', width: 36, height: 36, borderWidth: 3 }} />
            <p style={{ marginTop: 16, color: '#6b7280' }}>Validating your link…</p>
          </div>
        </main>
      </div>
    );
  }

  /* ── Invalid / expired token ── */
  if (!tokenValid) {
    return (
      <div className="auth-layout">
        <aside className="auth-panel">
          <div className="panel-logo">kidai <span>platform</span></div>
        </aside>
        <main className="auth-form-side">
          <div className="auth-card page-enter success-center">
            <div className="success-icon" style={{ background: '#fef2f2' }}>
              <svg width="32" height="32" fill="none" stroke="#dc2626" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </div>
            <h1 className="auth-title">Link expired</h1>
            <p className="auth-subtitle">This reset link is invalid or has already been used. Please request a new one.</p>
            <Link to="/forgot-password" className="btn-primary" style={{ textDecoration: 'none' }}>
              Request new link
            </Link>
          </div>
        </main>
      </div>
    );
  }

  /* ── Success state ── */
  if (success) {
    return (
      <div className="auth-layout">
        <aside className="auth-panel">
          <div className="panel-logo">kidai <span>platform</span></div>
        </aside>
        <main className="auth-form-side">
          <div className="auth-card page-enter success-center">
            <div className="success-icon">
              <svg width="32" height="32" fill="none" stroke="#15803d" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h1 className="auth-title">Password updated!</h1>
            <p className="auth-subtitle">Your password has been changed. You can now sign in with your new password.</p>
            <button className="btn-primary" onClick={() => navigate('/login', { replace: true })}>
              Sign in now
            </button>
          </div>
        </main>
      </div>
    );
  }

  /* ── Reset form ── */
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
          <Link to="/login" className="back-link">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
            </svg>
            Back to sign in
          </Link>
          <h1 className="auth-title">Create new password</h1>
          <p className="auth-subtitle">Your new password must be at least 8 characters long.</p>

          {error && <div className="alert alert-error">⚠ {error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            {/* Password */}
            <div className="form-group">
              <label className="form-label" htmlFor="rp-password">New password</label>
              <div className="form-input-wrapper">
                <input
                  id="rp-password"
                  name="password"
                  type={showPw ? "text" : "password"}
                  className="form-input has-icon"
                  placeholder="Min. 8 characters"
                  required
                  minLength={8}
                  onChange={e => setStrength(getStrength(e.target.value))}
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
              {/* Strength bar */}
              {strength > 0 && (
                <div>
                  <div className="strength-bar">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="strength-segment" style={{ background: i <= strength ? COLORS[strength] : '' }} />
                    ))}
                  </div>
                  <div className="strength-label" style={{ color: COLORS[strength] }}>{LABELS[strength]}</div>
                </div>
              )}
            </div>

            {/* Confirm */}
            <div className="form-group">
              <label className="form-label" htmlFor="rp-confirm">Confirm new password</label>
              <div className="form-input-wrapper">
                <input
                  id="rp-confirm"
                  name="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  className="form-input has-icon"
                  placeholder="Repeat your password"
                  required
                />
                <button type="button" className="input-toggle" onClick={() => setShowConfirm(!showConfirm)} aria-label="Toggle confirm">
                  {showConfirm ? (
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

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? <><div className="spinner" /> Updating…</> : 'Update password'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
