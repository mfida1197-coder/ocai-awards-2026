import { Route, Routes } from 'react-router-dom';
import PublicLayout from './components/PublicLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import HomePage from './features/awards/HomePage';
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import NominatePage from './features/nominations/NominatePage';
import MyNominationsPage from './features/nominations/MyNominationsPage';
import NotFoundPage from './components/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/nominate/:awardId" element={<NominatePage />} />
          <Route path="/my-nominations" element={<MyNominationsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
