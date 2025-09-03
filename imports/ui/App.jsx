import React, { useState, useEffect } from 'react';
// Componentes principales
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Dashboard } from './pages/Dashboard';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { LegalPage } from './pages/LegalPage';
import { TermsPage } from './pages/TermsPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';

import { DepositModal } from './components/DepositModal';
import { TransactionModal } from './components/TransactionModal';
import { ContactModal } from './components/ContactModal';
import { TransactionsHistory } from './pages/TransactionsHistory';

export const App = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [modal, setModal] = useState({ isOpen: false, type: null });

  const navigateTo = (view) => {
    setCurrentView(view);
    window.history.pushState({}, '', `/${view === 'dashboard' ? '' : view}`);
  };

  const openModal = (type) => setModal({ isOpen: true, type });
  const closeModal = () => setModal({ isOpen: false, type: null });

  useEffect(() => {
    const handlePopState = () => {
      // pathParts: ["reset-password"] o ["reset-password","<token>"] o ["login"], etc.
      const pathParts = window.location.pathname.split('/').filter(Boolean);
      const path = pathParts[0] || '';
      const token = new URLSearchParams(window.location.search).get('token');

      if (path === 'reset-password') {
        // Siempre forzar la vista de reset si la ruta es /reset-password
        setCurrentView('reset-password');
      } else if (path) {
        setCurrentView(path);
      } else {
        setCurrentView('dashboard');
      }

      // Opcional: si viene el token en el path tipo /reset-password/<token>, moverlo a query
      // para mantener formato consistente al navegar dentro del SPA.
      if (path === 'reset-password' && !token && pathParts.length > 1) {
        const pathToken = pathParts[1];
        const newUrl = `/reset-password?token=${encodeURIComponent(pathToken)}`;
        window.history.replaceState({}, '', newUrl);
      }
    };

    window.addEventListener('popstate', handlePopState);
    handlePopState(); // primera carga
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const renderView = () => {
    const props = { navigateTo, openModal };

    switch (currentView) {
      case 'dashboard': return <Dashboard {...props} />;
      case 'login': return <LoginPage {...props} />;
      case 'signup': return <SignupPage {...props} />;
      case 'forgot-password': return <ForgotPasswordPage setCurrentView={setCurrentView} />;
      case 'reset-password': return <ResetPasswordPage {...props} />;
      case 'legal': return <LegalPage navigateTo={navigateTo}/>;
      case 'terms': return <TermsPage navigateTo={navigateTo} />;
      case 'history': return <TransactionsHistory {...props} />;
      default: return <Dashboard {...props} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-white">
      <Header navigateTo={navigateTo} openModal={openModal} />
      <main className="flex-grow">{renderView()}</main>
      <Footer navigateTo={navigateTo} />

      {/* Modales */}
      <ContactModal isOpen={modal.isOpen && modal.type === 'newContact'} onClose={closeModal} />
      <DepositModal isOpen={modal.isOpen && modal.type === 'deposit'} onClose={closeModal} />
      <TransactionModal isOpen={modal.isOpen && modal.type === 'transfer'} onClose={closeModal} />
    </div>
  );
};
