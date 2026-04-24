// src/pages/LandingPage.tsx
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LandingPage.css';

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  // If already logged in, skip the landing page and go straight to the app
  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  return (
    <div className="landing-page fade-in">
      {/* ── Navbar ── */}
      <nav className="landing-navbar">
        <Link to="/" className="landing-logo">
          <div className="landing-logo-icon">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          kidai
        </Link>
        <div className="nav-links">
          <Link to="/login" className="nav-link">Sign In</Link>
          <Link to="/login" className="btn btn-primary" style={{ padding: '10px 24px', borderRadius: '100px' }}>
            Get Started
          </Link>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            ✨ Welcome to the future of learning
          </div>
          <h1 className="hero-title">
            Unlock your full <span>potential</span> with Kidai
          </h1>
          <p className="hero-subtitle">
            The AI-powered platform that transforms how you learn, track progress, and grow. 
            Interactive lessons, smart insights, and a beautiful experience.
          </p>
          <div className="hero-actions">
            <Link to="/login" className="btn-hero-primary">
              Start Learning Now
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <a href="#process" className="btn-hero-secondary">
              See How It Works
            </a>
          </div>
        </div>
      </section>

      {/* ── Process Steps Section ── */}
      <section id="process" className="process-section">
        <div className="process-header">
          <h2>Your Journey Starts Here</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', fontWeight: 600 }}>
            Three simple steps to unlock the Kidai experience
          </p>
        </div>

        <div className="process-grid">
          {/* Step 1 */}
          <div className="process-card">
            <div className="process-number">1</div>
            <div className="process-icon">🏠</div>
            <h3>Home Page</h3>
            <p>You are here! Discover what Kidai has to offer and see the amazing features we've built for your learning journey.</p>
          </div>

          {/* Step 2 */}
          <div className="process-card">
            <div className="process-number">2</div>
            <div className="process-icon">🔐</div>
            <h3>Sign In</h3>
            <p>Click the Get Started button to securely log in to your account. Your progress and data are always safe with us.</p>
            <Link to="/login" className="btn-link" style={{ marginTop: '16px', display: 'inline-block' }}>Go to Login →</Link>
          </div>

          {/* Step 3 */}
          <div className="process-card">
            <div className="process-number">3</div>
            <div className="process-icon">🚀</div>
            <h3>Enter the App</h3>
            <p>Welcome to your personal dashboard! Track your scores, take quizzes, and dive into your personalized lessons.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
