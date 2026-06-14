import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'sonner';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import Reservations from './pages/Reservations';
import Customers from './pages/Customers';
import Staff from './pages/Staff';
import Finance from './pages/Finance';
import Invoices from './pages/Invoices';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

// Placeholder for remaining pages
const Placeholder = ({ title }: { title: string }) => (
  <div className="space-y-6">
    <h2 className="text-5xl font-bold text-primary tracking-tight">{title}</h2>
    <div className="glass-card p-20 rounded-[2.5rem] flex flex-col items-center justify-center text-center">
       <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mb-6">
          <div className="w-10 h-10 border-4 border-elegant-gold border-t-transparent rounded-full animate-spin" />
       </div>
       <p className="text-xl font-bold text-primary">Module Under Development</p>
       <p className="text-soft-slate mt-2 max-w-md">Our team is working hard to bring this feature to your premium management dashboard.</p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" theme="dark" richColors />
        <Routes>
          <Route path="/" element={<LoginPage />} />
          
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/staff" element={<Staff />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/invoices" element={<Invoices />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
