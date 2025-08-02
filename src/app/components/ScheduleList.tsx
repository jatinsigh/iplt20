import React from 'react';
import { Match } from '../types';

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
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <h2 className="text-xl font-bold p-4 bg-gray-800 text-white">Match Schedule</h2>
      
      <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
        {Object.entries(groupedMatches).map(([date, matches]) => (
          <div key={date} className="p-4">
            <h3 className="font-bold text-lg text-gray-800 mb-3">{date}</h3>
            
            {matches.map(match => (
              <div 
                key={match.id} 
                className={`mb-4 p-3 rounded-lg border ${
                  match.status === 'LIVE' ? 'border-red-500 bg-red-50' : 
                  match.status === 'COMPLETED' ? 'border-gray-300' : 'border-blue-200'
                }`}
              >
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>{match.time}</span>
                  <span>{match.venue}</span>
                </div>
                
                <div className="grid grid-cols-3 items-center">
                  <div className="text-center">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-12 h-12 mx-auto" />
                    <span className="font-medium mt-1 block">{match.team1}</span>
                  </div>
                  
                  <div className="text-center">
                    <span className="font-bold text-gray-700">VS</span>
                    {match.status === 'LIVE' && (
                      <span className="block mt-1 text-xs bg-red-500 text-white px-2 py-1 rounded-full animate-pulse">
                        LIVE
                      </span>
                    )}
                    {match.status === 'COMPLETED' && match.score && (
                      <span className="block mt-1 text-sm font-mono">{match.score}</span>
                    )}
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-12 h-12 mx-auto" />
                    <span className="font-medium mt-1 block">{match.team2}</span>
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