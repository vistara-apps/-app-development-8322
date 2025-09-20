import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  isOnboarded: false,
  currentSession: null,
  preferences: {
    preferredSounds: ['nature', 'ambient'],
    dislikedSounds: [],
    genrePreferences: ['focus', 'deep-work'],
  },
  listeningHistory: [],
  subscriptionTier: 'free',
  currentSoundscape: null,
  isPlaying: false,
  timer: {
    duration: 25 * 60, // 25 minutes in seconds
    remaining: 25 * 60,
    isActive: false,
    mode: 'pomodoro',
  },
  soundscapeModes: [
    { id: 'focus', name: 'Focus', description: 'Enhance concentration with gentle ambient sounds', color: 'bg-blue-500' },
    { id: 'deep-work', name: 'Deep Work', description: 'Minimize distractions for complex tasks', color: 'bg-purple-500' },
    { id: 'creativity', name: 'Creativity', description: 'Inspire innovative thinking', color: 'bg-yellow-500' },
    { id: 'relaxation', name: 'Relaxation', description: 'Unwind and reduce stress', color: 'bg-green-500' },
  ],
  availableSounds: [
    { id: 'rain', name: 'Rain', category: 'nature', premium: false },
    { id: 'forest', name: 'Forest', category: 'nature', premium: false },
    { id: 'ocean', name: 'Ocean Waves', category: 'nature', premium: true },
    { id: 'coffee-shop', name: 'Coffee Shop', category: 'ambient', premium: false },
    { id: 'white-noise', name: 'White Noise', category: 'ambient', premium: false },
    { id: 'binaural', name: 'Binaural Beats', category: 'focus', premium: true },
    { id: 'lo-fi', name: 'Lo-Fi Beats', category: 'music', premium: true },
    { id: 'classical', name: 'Classical', category: 'music', premium: true },
  ],
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'COMPLETE_ONBOARDING':
      return { ...state, isOnboarded: true };
    case 'UPDATE_PREFERENCES':
      return { ...state, preferences: { ...state.preferences, ...action.payload } };
    case 'START_SESSION':
      return {
        ...state,
        currentSession: {
          sessionId: Date.now(),
          userId: state.user?.userId,
          mode: action.payload.mode,
          startTime: new Date(),
          soundscapeConfig: action.payload.soundscapeConfig,
        },
        currentSoundscape: action.payload.soundscapeConfig,
        isPlaying: true,
      };
    case 'END_SESSION':
      return {
        ...state,
        currentSession: null,
        isPlaying: false,
        listeningHistory: [...state.listeningHistory, {
          ...state.currentSession,
          endTime: new Date(),
        }],
      };
    case 'TOGGLE_PLAYBACK':
      return { ...state, isPlaying: !state.isPlaying };
    case 'UPDATE_TIMER':
      return { ...state, timer: { ...state.timer, ...action.payload } };
    case 'TICK_TIMER':
      if (state.timer.remaining > 0 && state.timer.isActive) {
        return {
          ...state,
          timer: { ...state.timer, remaining: state.timer.remaining - 1 }
        };
      }
      return state;
    case 'RESET_TIMER':
      return {
        ...state,
        timer: { ...state.timer, remaining: state.timer.duration, isActive: false }
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Timer effect
  useEffect(() => {
    let interval;
    if (state.timer.isActive && state.timer.remaining > 0) {
      interval = setInterval(() => {
        dispatch({ type: 'TICK_TIMER' });
      }, 1000);
    } else if (state.timer.remaining === 0 && state.timer.isActive) {
      // Timer completed
      dispatch({ type: 'UPDATE_TIMER', payload: { isActive: false } });
      dispatch({ type: 'END_SESSION' });
    }
    return () => clearInterval(interval);
  }, [state.timer.isActive, state.timer.remaining]);

  // Load saved state from localStorage
  useEffect(() => {
    const savedState = localStorage.getItem('focusflow-state');
    if (savedState) {
      const parsed = JSON.parse(savedState);
      if (parsed.isOnboarded) {
        dispatch({ type: 'COMPLETE_ONBOARDING' });
      }
      if (parsed.preferences) {
        dispatch({ type: 'UPDATE_PREFERENCES', payload: parsed.preferences });
      }
    }
  }, []);

  // Save state to localStorage
  useEffect(() => {
    localStorage.setItem('focusflow-state', JSON.stringify({
      isOnboarded: state.isOnboarded,
      preferences: state.preferences,
      subscriptionTier: state.subscriptionTier,
    }));
  }, [state.isOnboarded, state.preferences, state.subscriptionTier]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}