import React from 'react';
import { useApp } from '../context/AppContext';
import { Clock, Calendar, TrendingUp } from 'lucide-react';

const SessionHistory = () => {
  const { state } = useApp();

  const formatDuration = (startTime, endTime) => {
    const duration = Math.floor((new Date(endTime) - new Date(startTime)) / 1000 / 60);
    return `${duration} min`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const totalSessions = state.listeningHistory.length;
  const totalTime = state.listeningHistory.reduce((acc, session) => {
    return acc + Math.floor((new Date(session.endTime) - new Date(session.startTime)) / 1000 / 60);
  }, 0);

  const mostUsedMode = state.listeningHistory.reduce((acc, session) => {
    acc[session.mode] = (acc[session.mode] || 0) + 1;
    return acc;
  }, {});

  const topMode = Object.entries(mostUsedMode).sort(([,a], [,b]) => b - a)[0];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-app-md">
          <div className="flex items-center space-x-3">
            <Clock className="w-8 h-8 text-blue-600" />
            <div>
              <div className="text-2xl font-bold text-blue-900">{totalTime}</div>
              <div className="text-sm text-blue-700">Minutes Focused</div>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-app-md">
          <div className="flex items-center space-x-3">
            <Calendar className="w-8 h-8 text-green-600" />
            <div>
              <div className="text-2xl font-bold text-green-900">{totalSessions}</div>
              <div className="text-sm text-green-700">Sessions</div>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-app-md">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-purple-600" />
            <div>
              <div className="text-2xl font-bold text-purple-900 capitalize">
                {topMode ? topMode[0] : 'N/A'}
              </div>
              <div className="text-sm text-purple-700">Top Mode</div>
            </div>
          </div>
        </div>
      </div>

      {/* Session List */}
      <div>
        <h3 className="font-semibold mb-4">Recent Sessions</h3>
        
        {state.listeningHistory.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No sessions yet. Start your first focus session!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {state.listeningHistory.slice(-10).reverse().map((session, index) => {
              const mode = state.soundscapeModes.find(m => m.id === session.mode);
              
              return (
                <div key={session.sessionId || index} className="flex items-center justify-between p-4 bg-gray-50 rounded-app-md">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 ${mode?.color || 'bg-gray-400'} rounded-full`}></div>
                    <div>
                      <div className="font-medium capitalize">{session.mode}</div>
                      <div className="text-sm text-gray-600">
                        {formatDate(session.startTime)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="font-medium">
                      {formatDuration(session.startTime, session.endTime)}
                    </div>
                    <div className="text-sm text-gray-600">
                      {session.soundscapeConfig?.sounds?.length || 0} sounds
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default SessionHistory;