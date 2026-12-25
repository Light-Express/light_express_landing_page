import { Navigate, Route, Routes } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<LandingPage />} />
    {/* A proper "not found" page arrives with Feature 9. */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
