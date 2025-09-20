import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles } from 'lucide-react';

const ModeSelector = () => {
  const { state, dispatch } = useApp();

  const startSession = (mode) => {
    dispatch({
      type: 'START_SESSION',
      payload: {
        mode: mode.id,
        soundscapeConfig: {
          sounds: state.preferences.preferredSounds,
          volume: 70,
          mode: mode.id,
        },
      },
    });
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-6">Choose Your Focus Mode</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {state.soundscapeModes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => startSession(mode)}
            className={`group p-6 text-left rounded-app-lg border-2 transition-all hover:scale-105 ${
              state.currentSession?.mode === mode.id
                ? 'border-app-primary bg-app-primary bg-opacity-5'
                : 'border-gray-200 hover:border-app-primary hover:shadow-md'
            }`}
          >
            <div className={`w-12 h-12 ${mode.color} rounded-app-md mb-4 flex items-center justify-center group-hover:scale-110 transition-transform`}>
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            
            <h3 className="font-semibold text-lg mb-2">{mode.name}</h3>
            <p className="text-gray-600 text-sm mb-4">{mode.description}</p>
            
            {state.currentSession?.mode === mode.id ? (
              <div className="flex items-center space-x-2 text-app-primary">
                <div className="w-2 h-2 bg-app-primary rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Active</span>
              </div>
            ) : (
              <span className="text-app-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Start Session →
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ModeSelector;