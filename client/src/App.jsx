import { Route, Routes } from 'react-router-dom';
import PublicLayout from './components/PublicLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import AdminRoute from './routes/AdminRoute';
import HomePage from './features/awards/HomePage';
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import NominatePage from './features/nominations/NominatePage';
import MyNominationsPage from './features/nominations/MyNominationsPage';
import AdminLayout from './features/admin/AdminLayout';
import DashboardPage from './features/admin/DashboardPage';
import NominationsPage from './features/admin/NominationsPage';
import AwardsPage from './features/admin/AwardsPage';
import UsersPage from './features/admin/UsersPage';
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

      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="nominations" element={<NominationsPage />} />
          <Route path="awards" element={<AwardsPage />} />
          <Route path="users" element={<UsersPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
