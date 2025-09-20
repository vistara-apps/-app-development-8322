import React from 'react';
import { useApp } from '../context/AppContext';
import { Play, Pause, RotateCcw, Clock } from 'lucide-react';

const TimerControls = ({ variant = 'pomodoro' }) => {
  const { state, dispatch } = useApp();

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    dispatch({
      type: 'UPDATE_TIMER',
      payload: { isActive: !state.timer.isActive }
    });
  };

  const resetTimer = () => {
    dispatch({ type: 'RESET_TIMER' });
  };

  const setDuration = (minutes) => {
    const seconds = minutes * 60;
    dispatch({
      type: 'UPDATE_TIMER',
      payload: {
        duration: seconds,
        remaining: seconds,
        isActive: false,
      }
    });
  };

  const progress = ((state.timer.duration - state.timer.remaining) / state.timer.duration) * 100;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Focus Timer</h2>
        <Clock className="w-5 h-5 text-gray-600" />
      </div>

      {/* Circular Progress */}
      <div className="relative w-40 h-40 mx-auto mb-6">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="2"
            fill="transparent"
            className="text-gray-200"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="2"
            fill="transparent"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
            className="text-app-primary transition-all duration-1000 ease-out"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold">{formatTime(state.timer.remaining)}</div>
            <div className="text-sm text-gray-600 capitalize">{state.timer.mode}</div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-4 mb-6">
        <button
          onClick={resetTimer}
          className="p-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
        
        <button
          onClick={toggleTimer}
          className="w-12 h-12 bg-app-primary text-white rounded-full flex items-center justify-center hover:bg-opacity-90 transition-all transform hover:scale-105"
        >
          {state.timer.isActive ? (
            <Pause className="w-5 h-5" />
          ) : (
            <Play className="w-5 h-5 ml-0.5" />
          )}
        </button>
      </div>

      {/* Preset Durations */}
      {variant === 'pomodoro' && (
        <div className="space-y-3">
          <div className="text-sm font-medium text-gray-700 mb-2">Quick Set</div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: '25m', minutes: 25 },
              { label: '45m', minutes: 45 },
              { label: '60m', minutes: 60 },
            ].map((preset) => (
              <button
                key={preset.minutes}
                onClick={() => setDuration(preset.minutes)}
                className={`py-2 px-3 text-sm rounded-app-sm border transition-colors ${
                  state.timer.duration === preset.minutes * 60
                    ? 'border-app-primary bg-app-primary text-white'
                    : 'border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {variant === 'custom' && (
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            Custom Duration (minutes)
          </label>
          <input
            type="number"
            min="1"
            max="120"
            value={Math.floor(state.timer.duration / 60)}
            onChange={(e) => setDuration(parseInt(e.target.value) || 25)}
            className="input-field"
          />
        </div>
      )}

      {/* Status */}
      {state.timer.isActive && (
        <div className="mt-4 p-3 bg-green-50 rounded-app-md">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-green-700">Timer Active</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimerControls;