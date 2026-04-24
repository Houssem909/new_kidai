import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import HomePage from './pages/HomePage';
import TalePage from './pages/TalePage';
import ComicPage from './pages/ComicPage.tsx';
import LessonPage from './pages/LessonPage.tsx';
import ExercisePage from './pages/ExercisePage.tsx';
import QuizPage from './pages/QuizPage.tsx';

function AppLayout() {
  return (
    <div className="app-root" style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1, overflowY: 'auto' }}>
        <Topbar />
        <Routes>
          <Route path="/home" element={<HomePage />} />
          <Route path="/tale" element={<TalePage />} />
          <Route path="/comic" element={<ComicPage />} />
          <Route path="/lesson" element={<LessonPage />} />
          <Route path="/exercise" element={<ExercisePage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* Protected app routes */}
          <Route path="/*" element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

