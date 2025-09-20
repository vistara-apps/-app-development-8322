import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Check, X } from 'lucide-react';

const PreferenceSelector = ({ variant = 'tags' }) => {
  const { state, dispatch } = useApp();
  const [localPreferences, setLocalPreferences] = useState(state.preferences);

  const categories = [
    { id: 'nature', name: 'Nature', emoji: '🌿' },
    { id: 'ambient', name: 'Ambient', emoji: '🎵' },
    { id: 'focus', name: 'Focus', emoji: '🎯' },
    { id: 'music', name: 'Music', emoji: '🎶' },
  ];

  const togglePreference = (soundId, isLiked) => {
    setLocalPreferences(prev => {
      const newPrefs = { ...prev };
      
      if (isLiked) {
        newPrefs.preferredSounds = [...(newPrefs.preferredSounds || []), soundId];
        newPrefs.dislikedSounds = (newPrefs.dislikedSounds || []).filter(id => id !== soundId);
      } else {
        newPrefs.dislikedSounds = [...(newPrefs.dislikedSounds || []), soundId];
        newPrefs.preferredSounds = (newPrefs.preferredSounds || []).filter(id => id !== soundId);
      }
      
      return newPrefs;
    });
  };

  const savePreferences = () => {
    dispatch({ type: 'UPDATE_PREFERENCES', payload: localPreferences });
  };

  const getSoundPreference = (soundId) => {
    if (localPreferences.preferredSounds?.includes(soundId)) return 'liked';
    if (localPreferences.dislikedSounds?.includes(soundId)) return 'disliked';
    return 'neutral';
  };

  if (variant === 'tags') {
    return (
      <div className="space-y-4">
        <h3 className="font-semibold">Sound Preferences</h3>
        <div className="flex flex-wrap gap-2">
          {state.availableSounds.map((sound) => {
            const preference = getSoundPreference(sound.id);
            return (
              <button
                key={sound.id}
                onClick={() => togglePreference(sound.id, preference !== 'liked')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  preference === 'liked'
                    ? 'bg-app-accent text-white'
                    : preference === 'disliked'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {sound.name}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {categories.map((category) => {
        const categorySounds = state.availableSounds.filter(sound => sound.category === category.id);
        
        return (
          <div key={category.id} className="space-y-3">
            <h3 className="flex items-center space-x-2 font-semibold">
              <span>{category.emoji}</span>
              <span>{category.name}</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categorySounds.map((sound) => {
                const preference = getSoundPreference(sound.id);
                
                return (
                  <div
                    key={sound.id}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-app-md"
                  >
                    <div className="flex items-center space-x-3">
                      <span>{sound.name}</span>
                      {sound.premium && (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                          Pro
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => togglePreference(sound.id, false)}
                        className={`p-1 rounded-full transition-colors ${
                          preference === 'disliked'
                            ? 'bg-red-100 text-red-600'
                            : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                        }`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => togglePreference(sound.id, true)}
                        className={`p-1 rounded-full transition-colors ${
                          preference === 'liked'
                            ? 'bg-app-accent text-white'
                            : 'text-gray-400 hover:text-app-accent hover:bg-green-50'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
      
      <button
        onClick={savePreferences}
        className="btn-primary w-full"
      >
        Save Preferences
      </button>
    </div>
  );
};

export default PreferenceSelector;