import React from 'react';
import { useApp } from '../context/AppContext';
import OnboardingFlow from './OnboardingFlow';
import MainInterface from './MainInterface';
import Header from './Header';

const AppShell = ({ variant = 'default' }) => {
  const { state } = useApp();

  if (!state.isOnboarded) {
    return <OnboardingFlow />;
  }

  return (
    <div className="min-h-screen bg-app-bg">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <MainInterface />
      </main>
    </div>
  );
};

export default AppShell;