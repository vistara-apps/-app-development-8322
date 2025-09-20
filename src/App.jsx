import React, { useState, useEffect } from 'react';
import AppShell from './components/AppShell';
import SoundscapePlayer from './components/SoundscapePlayer';
import TimerControls from './components/TimerControls';
import PreferenceSelector from './components/PreferenceSelector';
import OnboardingFlow from './components/OnboardingFlow';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-app-bg">
        <AppShell />
      </div>
    </AppProvider>
  );
}

export default App;