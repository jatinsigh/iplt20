import React from 'react';
import Image from 'next/image';
import { Match } from '../types';
import { getTeamLogo } from '../lib/teamLogo';

interface ScheduleListProps {
  schedule: Match[];
}

const ScheduleList: React.FC<ScheduleListProps> = ({ schedule }) => {
  // Group matches by date
  const groupedMatches: Record<string, Match[]> = {};
  
  schedule.forEach(match => {
    const date = match.date;
    if (!groupedMatches[date]) {
      groupedMatches[date] = [];
    }
    groupedMatches[date].push(match);
  });

  return (
    <div className="bg-contrast-card rounded-xl shadow-md overflow-hidden">
      <h2 className="text-xl font-bold p-4 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
        Match Schedule
      </h2>
      
      <div className="divide-y divide-gray-700 max-h-[500px] overflow-y-auto">
        {Object.entries(groupedMatches).map(([date, matches]) => (
          <div key={date} className="p-4">
            <h3 className="font-bold text-lg text-high-contrast mb-3">{date}</h3>
            
            {matches.map(match => (
              <div 
                key={match.id} 
                className={`mb-4 p-4 rounded-lg ${
                  match.status === 'LIVE' ? 'border-l-4 border-red-500 bg-red-900/10' : 
                  match.status === 'COMPLETED' ? 'border-l-4 border-gray-600' : 
                  'border-l-4 border-blue-500'
                }`}
              >
                <div className="flex justify-between text-sm text-medium-contrast mb-3">
                  <span>{match.time}</span>
                  <span>{match.venue}</span>
                </div>
                
                <div className="grid grid-cols-3 items-center gap-4">
                  <div className="text-center">
                    <div className="relative w-12 h-12 mx-auto">
                      <Image
                        src={getTeamLogo(match.team1)}
                        alt={match.team1}
                        layout="fill"
                        objectFit="contain"
                      />
                    </div>
                    <span className="font-medium mt-1 block text-high-contrast">{match.team1}</span>
                  </div>
                  
                  <div className="text-center">
                    <span className="font-bold text-gray-400">VS</span>
                    {match.status === 'LIVE' && (
                      <span className="block mt-1 text-xs bg-red-600 text-white px-2 py-1 rounded-full animate-pulse">
                        LIVE
                      </span>
                    )}
                    {match.status === 'COMPLETED' && match.score && (
                      <span className="block mt-1 text-sm font-mono text-medium-contrast">
                        {match.score}
                      </span>
                    )}
                  </div>
                  
                  <div className="text-center">
                    <div className="relative w-12 h-12 mx-auto">
                      <Image
                        src={getTeamLogo(match.team2)}
                        alt={match.team2}
                        layout="fill"
                        objectFit="contain"
                      />
                    </div>
                    <span className="font-medium mt-1 block text-high-contrast">{match.team2}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScheduleList;