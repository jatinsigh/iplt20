import React from 'react';
import { Match } from '../types';

const TeamCard: React.FC<{ name: string }> = ({ name }) => (
  <div className="text-center">
    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto" />
    <h3 className="mt-2 text-lg font-bold text-white">{name}</h3>
  </div>
);

interface LiveMatchBannerProps {
  match: Match | null;
}

const LiveMatchBanner: React.FC<LiveMatchBannerProps> = ({ match }) => {
  if (!match) {
    return (
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-center">
        <h2 className="text-2xl font-bold text-white">No Live Match Currently</h2>
        <p className="text-blue-100 mt-2">Next match coming soon</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-red-600 to-orange-500 rounded-xl p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center">
        <div className="flex items-center mb-2 sm:mb-0">
          <span className="bg-white text-red-600 text-xs font-bold px-2 py-1 rounded-full animate-pulse">
            LIVE
          </span>
          <span className="ml-3 text-white font-medium">
            {match.venue} • {match.time}
          </span>
        </div>
        <div className="text-white text-sm">{match.date}</div>
      </div>

      <div className="mt-4 grid grid-cols-3 items-center">
        <TeamCard name={match.team1} />
        
        <div className="text-center">
          <div className="text-3xl font-bold text-white">VS</div>
          {match.score && (
            <div className="mt-2 bg-black/20 rounded-lg py-1 px-3 text-white font-mono text-sm">
              {match.score}
            </div>
          )}
        </div>
        
        <TeamCard name={match.team2} />
      </div>
    </div>
  );
};

export default LiveMatchBanner;