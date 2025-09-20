import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronRight, Sparkles } from 'lucide-react';

const OnboardingFlow = () => {
  const { dispatch } = useApp();
  const [step, setStep] = useState(1);
  const [selectedMode, setSelectedMode] = useState('');
  const [selectedSounds, setSelectedSounds] = useState([]);

  const modes = [
    { id: 'focus', name: 'Focus', description: 'Enhance concentration', emoji: '🎯' },
    { id: 'deep-work', name: 'Deep Work', description: 'Minimize distractions', emoji: '🧠' },
    { id: 'creativity', name: 'Creativity', description: 'Inspire innovation', emoji: '🎨' },
    { id: 'relaxation', name: 'Relaxation', description: 'Unwind and reduce stress', emoji: '🌿' },
  ];

  const sounds = [
    { id: 'rain', name: 'Rain', category: 'nature', emoji: '🌧️' },
    { id: 'forest', name: 'Forest', category: 'nature', emoji: '🌲' },
    { id: 'ocean', name: 'Ocean', category: 'nature', emoji: '🌊' },
    { id: 'coffee-shop', name: 'Coffee Shop', category: 'ambient', emoji: '☕' },
    { id: 'white-noise', name: 'White Noise', category: 'ambient', emoji: '📻' },
    { id: 'lo-fi', name: 'Lo-Fi Beats', category: 'music', emoji: '🎵' },
  ];

  const handleComplete = () => {
    dispatch({
      type: 'UPDATE_PREFERENCES',
      payload: {
        preferredSounds: selectedSounds,
        genrePreferences: [selectedMode],
      },
    });
    dispatch({ type: 'COMPLETE_ONBOARDING' });
  };

  const toggleSound = (soundId) => {
    setSelectedSounds(prev =>
      prev.includes(soundId)
        ? prev.filter(id => id !== soundId)
        : [...prev, soundId]
    );
  };

  return (
    <div className="min-h-screen bg-app-bg flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-app-accent rounded-app-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">FocusFlow</h1>
          </div>
          <p className="text-xl text-gray-600">AI-powered soundscapes to supercharge your focus</p>
        </div>

        <div className="card animate-slide-up">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-semibold mb-2">Welcome to FocusFlow!</h2>
              <p className="text-gray-600 mb-6">
                Let's personalize your experience. What's your primary work mode?
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {modes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setSelectedMode(mode.id)}
                    className={`p-4 text-left rounded-app-md border-2 transition-all ${
                      selectedMode === mode.id
                        ? 'border-app-primary bg-app-primary bg-opacity-5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">{mode.emoji}</div>
                    <h3 className="font-semibold text-lg">{mode.name}</h3>
                    <p className="text-gray-600 text-sm">{mode.description}</p>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!selectedMode}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <span>Continue</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-semibold mb-2">Choose Your Sounds</h2>
              <p className="text-gray-600 mb-6">
                Select the types of sounds you enjoy. You can change these later.
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                {sounds.map((sound) => (
                  <button
                    key={sound.id}
                    onClick={() => toggleSound(sound.id)}
                    className={`p-4 text-center rounded-app-md border-2 transition-all ${
                      selectedSounds.includes(sound.id)
                        ? 'border-app-accent bg-app-accent bg-opacity-10'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">{sound.emoji}</div>
                    <div className="font-medium text-sm">{sound.name}</div>
                  </button>
                ))}
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setStep(1)}
                  className="btn-secondary flex-1"
                >
                  Back
                </button>
                <button
                  onClick={handleComplete}
                  className="btn-primary flex-1 flex items-center justify-center space-x-2"
                >
                  <span>Get Started</span>
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-center mt-6">
          <div className="flex space-x-2">
            {[1, 2].map((stepNum) => (
              <div
                key={stepNum}
                className={`w-2 h-2 rounded-full transition-colors ${
                  step >= stepNum ? 'bg-app-primary' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;