import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { AdminDashboard, CallerDashboard, CloserDashboard } from './pages/Dashboards';
import { useAuth } from './components/AuthProvider';

const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles: string[] }) => {
  const { profile, isLoading } = useAuth();
  
  if (isLoading) return null;
  
  if (!profile || !allowedRoles.includes(profile.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

const RootRedirect = () => {
  const { profile, isLoading } = useAuth();
  
  if (isLoading) return <div className="min-h-screen bg-slate-50 dark:bg-slate-900"></div>;
  
  if (!profile) return <Navigate to="/login" replace />;
  
  if (profile.role === 'admin') return <Navigate to="/admin" replace />;
  if (profile.role === 'caller') return <Navigate to="/book" replace />;
  if (profile.role === 'closer') return <Navigate to="/appointments" replace />;
  
  return <Navigate to="/login" replace />;
};

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <RootRedirect />,
      },
      {
        path: 'admin',
        element: (
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'book',
        element: (
          <ProtectedRoute allowedRoles={['caller', 'admin']}>
            <CallerDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'appointments',
        element: (
          <ProtectedRoute allowedRoles={['closer', 'admin']}>
            <CloserDashboard />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;