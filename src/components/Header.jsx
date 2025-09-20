import React, { useState } from 'react';
import { Settings, User, Crown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import PreferenceSelector from './PreferenceSelector';

const Header = () => {
  const { state } = useApp();
  const [showSettings, setShowSettings] = useState(false);

  return (
    <>
      <header className="bg-app-surface shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-app-accent rounded-app-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <h1 className="text-xl font-semibold text-gray-900">FocusFlow</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {state.subscriptionTier !== 'free' && (
                <div className="flex items-center space-x-1 text-yellow-600">
                  <Crown className="w-4 h-4" />
                  <span className="text-sm font-medium capitalize">{state.subscriptionTier}</span>
                </div>
              )}
              
              <button
                onClick={() => setShowSettings(true)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-app-sm transition-colors"
              >
                <Settings className="w-5 h-5" />
              </button>
              
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-app-sm transition-colors">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-app-surface rounded-app-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Preferences</h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="p-6">
              <PreferenceSelector variant="detailed" />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;