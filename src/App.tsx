import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginForm from './components/LoginForm';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import IncomingLetters from './pages/IncomingLetters';
import OutgoingLetters from './pages/OutgoingLetters';
import Employees from './pages/Employees';
import Archives from './pages/Archives';
import Reports from './pages/Reports';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!user) {
    return <LoginForm />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onPageChange={setCurrentPage} />;
      case 'incoming-letters':
        return <IncomingLetters />;
      case 'outgoing-letters':
        return <OutgoingLetters />;
      case 'employees':
        return <Employees />;
      case 'archives':
        return <Archives />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard onPageChange={setCurrentPage} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;