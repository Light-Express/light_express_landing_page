import { Route, Routes } from 'react-router-dom';
import { NotFoundPage } from '@/features/not-found';
import { LandingPage } from './pages/LandingPage';

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);
