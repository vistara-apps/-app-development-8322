import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Play, Pause, Volume2, VolumeX, SkipForward, Settings } from 'lucide-react';

const SoundscapePlayer = ({ variant = 'basic' }) => {
  const { state, dispatch } = useApp();
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTrack, setCurrentTrack] = useState('Gentle Rain & Forest');
  const audioRef = useRef(null);

  const togglePlayback = () => {
    if (!state.currentSession && !state.isPlaying) {
      // Start new session
      const defaultMode = state.soundscapeModes[0];
      dispatch({
        type: 'START_SESSION',
        payload: {
          mode: defaultMode.id,
          soundscapeConfig: {
            sounds: state.preferences.preferredSounds,
            volume: volume,
            mode: defaultMode.id,
          },
        },
      });
    } else {
      dispatch({ type: 'TOGGLE_PLAYBACK' });
    }
  };

  const generateNewSoundscape = () => {
    // Simulate AI generation by randomly selecting from preferred sounds
    const availableSounds = state.availableSounds.filter(sound =>
      state.preferences.preferredSounds.includes(sound.id) ||
      state.preferences.preferredSounds.includes(sound.category)
    );
    
    if (availableSounds.length > 0) {
      const randomSound = availableSounds[Math.floor(Math.random() * availableSounds.length)];
      setCurrentTrack(`AI-Generated ${randomSound.name} Mix`);
    }
  };

  useEffect(() => {
    if (state.currentSoundscape) {
      // Update current track based on soundscape config
      const sounds = state.currentSoundscape.sounds || [];
      if (sounds.length > 0) {
        const soundNames = sounds.map(soundId => {
          const sound = state.availableSounds.find(s => s.id === soundId);
          return sound ? sound.name : soundId;
        });
        setCurrentTrack(soundNames.join(' + '));
      }
    }
  }, [state.currentSoundscape, state.availableSounds]);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Soundscape Player</h2>
        {variant === 'withControls' && (
          <button
            onClick={generateNewSoundscape}
            className="flex items-center space-x-2 text-app-accent hover:text-app-accent-dark text-sm font-medium"
          >
            <Settings className="w-4 h-4" />
            <span>Generate New</span>
          </button>
        )}
      </div>

      {/* Visual Waveform */}
      <div className="bg-gray-100 rounded-app-md p-6 mb-6">
        <div className="flex items-center justify-center h-24">
          {state.isPlaying ? (
            <div className="flex items-center space-x-1">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-app-accent rounded-full animate-pulse"
                  style={{
                    width: '3px',
                    height: `${Math.random() * 40 + 10}px`,
                    animationDelay: `${i * 50}ms`,
                    animationDuration: `${800 + Math.random() * 400}ms`,
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="text-gray-400 text-center">
              <Volume2 className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm">Press play to start your soundscape</p>
            </div>
          )}
        </div>
      </div>

      {/* Track Info */}
      <div className="text-center mb-6">
        <h3 className="font-semibold text-lg mb-1">{currentTrack}</h3>
        <p className="text-gray-600 text-sm">
          {state.currentSession?.mode ? 
            `${state.soundscapeModes.find(m => m.id === state.currentSession.mode)?.name} Mode` :
            'Ready to focus'
          }
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-6 mb-6">
        {variant === 'withControls' && (
          <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
            <SkipForward className="w-5 h-5 transform rotate-180" />
          </button>
        )}
        
        <button
          onClick={togglePlayback}
          className="w-14 h-14 bg-app-primary text-white rounded-full flex items-center justify-center hover:bg-opacity-90 transition-all transform hover:scale-105"
        >
          {state.isPlaying ? (
            <Pause className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6 ml-1" />
          )}
        </button>

        {variant === 'withControls' && (
          <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
            <SkipForward className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Volume Control */}
      {variant === 'withControls' && (
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>
          
          <div className="flex-1">
            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseInt(e.target.value));
                setIsMuted(false);
              }}
              className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, hsl(160, 80%, 40%) 0%, hsl(160, 80%, 40%) ${isMuted ? 0 : volume}%, #e5e7eb ${isMuted ? 0 : volume}%, #e5e7eb 100%)`
              }}
            />
          </div>
          
          <span className="text-sm text-gray-600 w-8 text-right">
            {isMuted ? 0 : volume}
          </span>
        </div>
      )}

      {/* Session Status */}
      {state.currentSession && (
        <div className="mt-4 p-3 bg-app-accent bg-opacity-10 rounded-app-md">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-app-accent">Session Active</span>
            <button
              onClick={() => dispatch({ type: 'END_SESSION' })}
              className="text-xs text-gray-600 hover:text-gray-800"
            >
              End Session
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SoundscapePlayer;