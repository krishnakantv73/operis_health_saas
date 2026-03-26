import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.tsx';

const Login = React.lazy(() => import('../modules/auth/pages/Login.tsx'));
const AdminDashboard = React.lazy(() => import('../modules/admin/pages/AdminDashboard.tsx'));
const ReceptionDashboard = React.lazy(() => import('../modules/receptionist/pages/ReceptionDashboard.tsx'));
const DoctorDashboard = React.lazy(() => import('../modules/doctor/pages/DoctorDashboard.tsx'));
const PatientDashboard = React.lazy(() => import('../modules/patient/pages/PatientDashboard.tsx'));
const DashboardHome = React.lazy(() => import('../modules/shared/DashboardHome.tsx'));
const MainLayout = React.lazy(() => import('../components/layout/MainLayout.tsx'));

const AppRoutes: React.FC = () => {
  const auth = useContext(AuthContext);
  const role = auth?.user?.role;
  const token = auth?.token;

  // If no token, show only login
  if (!token) {
    return (
      <React.Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </React.Suspense>
    );
  }

  // If logged in, show dashboard wrapped with the main layout so global navs render
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/login" element={<Navigate to={`/${role?.toLowerCase()}`} />} />
        {role === 'ADMIN' && (
          <Route path="/admin" element={<MainLayout><AdminDashboard /></MainLayout>} />
        )}
        {role === 'RECEPTIONIST' && (
          <Route path="/reception" element={<MainLayout><ReceptionDashboard /></MainLayout>} />
        )}
        {role === 'DOCTOR' && (
          <Route path="/doctor" element={<MainLayout><DoctorDashboard /></MainLayout>} />
        )}
        {role === 'PATIENT' && (
          <Route path="/patient" element={<MainLayout><PatientDashboard /></MainLayout>} />
        )}
        {/* Dashboard home route */}
        <Route path="/dashboard" element={<MainLayout><DashboardHome /></MainLayout>} />
        <Route path="/" element={<Navigate to={`/${role?.toLowerCase() || 'doctor'}`} />} />
        <Route path="*" element={<Navigate to={`/${role?.toLowerCase() || 'doctor'}`} />} />
      </Routes>
    </React.Suspense>
  );
};

export default AppRoutes;
