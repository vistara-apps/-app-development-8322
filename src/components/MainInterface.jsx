import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import SoundscapePlayer from './SoundscapePlayer';
import TimerControls from './TimerControls';
import ModeSelector from './ModeSelector';
import SessionHistory from './SessionHistory';

const MainInterface = () => {
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState('player');

  const tabs = [
    { id: 'player', name: 'Player', icon: '🎵' },
    { id: 'history', name: 'History', icon: '📊' },
  ];

  return (
    <div className="space-y-8">
      {/* Mode Selection */}
      <ModeSelector />

      {/* Main Player Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <SoundscapePlayer variant="withControls" />
        </div>
        <div>
          <TimerControls variant="pomodoro" />
        </div>
      </div>

      {/* Tabs */}
      <div className="card">
        <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-app-md">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-app-sm transition-colors ${
                activeTab === tab.id
                  ? 'bg-app-surface text-app-primary shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>{tab.icon}</span>
              <span className="font-medium">{tab.name}</span>
            </button>
          ))}
        </div>

        {activeTab === 'player' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {state.soundscapeModes.map((mode) => (
                <button
                  key={mode.id}
                  className="p-4 text-center rounded-app-md border border-gray-200 hover:border-app-primary hover:bg-app-primary hover:bg-opacity-5 transition-all"
                >
                  <div className={`w-8 h-8 ${mode.color} rounded-full mx-auto mb-2`}></div>
                  <div className="text-sm font-medium">{mode.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'history' && <SessionHistory />}
      </div>
    </div>
  );
};

export default MainInterface;