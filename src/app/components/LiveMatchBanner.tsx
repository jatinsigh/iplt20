import React from 'react';
import Image from 'next/image';
import { Match } from '../types';
import { getTeamLogo } from '../lib/teamLogo';

interface LiveMatchBannerProps {
  match: Match | null;
}

const TeamCard: React.FC<{ name: string }> = ({ name }) => (
  <div className="text-center">
    <div className="relative w-16 h-16 mx-auto">
      <Image
        src={getTeamLogo(name)}
        alt={name}
        layout="fill"
        objectFit="contain"
        className="rounded-full"
      />
    </div>
    <h3 className="mt-2 text-lg font-bold text-high-contrast">{name}</h3>
  </div>
);

const LiveMatchBanner: React.FC<LiveMatchBannerProps> = ({ match }) => {
  if (!match) {
    return (
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-xl p-6 text-center">
        <h2 className="text-2xl font-bold text-white">No Live Match Currently</h2>
        <p className="text-blue-200 mt-2">Next match coming soon</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-red-700 to-orange-600 rounded-xl p-6 shadow-xl">
      <div className="flex flex-col sm:flex-row justify-between items-center">
        <div className="flex items-center mb-2 sm:mb-0">
          <span className="bg-white text-red-700 text-xs font-bold px-2 py-1 rounded-full animate-pulse">
            LIVE
          </span>
          <span className="ml-3 text-white font-medium text-medium-contrast">
            {match.venue} • {match.time}
          </span>
        </div>
        <div className="text-white text-sm text-medium-contrast">{match.date}</div>
      </div>

      <div className="mt-6 grid grid-cols-3 items-center gap-4">
        <TeamCard name={match.team1} />
        
        <div className="text-center">
          <div className="text-3xl font-bold text-white">VS</div>
          {match.score && (
            <div className="mt-3 bg-black/30 rounded-lg py-2 px-4 text-white font-mono text-sm backdrop-blur-sm">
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