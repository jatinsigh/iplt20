import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface TeamStatsProps {
  pointsTable: {
    team: string;
    played: number;
    won: number;
    lost: number;
    points: number;
  }[];
}

const TeamStats: React.FC<TeamStatsProps> = ({ pointsTable }) => {
  // Prepare data for the chart
  const chartData = pointsTable.map(team => ({
    name: team.team,
    Wins: team.won,
    Losses: team.lost,
  }));

  return (
    <div className="bg-contrast-card rounded-xl shadow-md mt-8">
      <h2 className="text-xl font-bold p-4 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
        Team Performance
      </h2>
      
      <div className="p-4">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="name" stroke="#ddd" angle={-45} textAnchor="end" height={60} />
              <YAxis stroke="#ddd" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#2d3748', 
                  borderColor: '#4a5568',
                  color: 'white'
                }}
                itemStyle={{ color: 'white' }}
              />
              <Bar dataKey="Wins" fill="#48bb78" name="Wins" />
              <Bar dataKey="Losses" fill="#e53e3e" name="Losses" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pointsTable.map(team => (
            <div 
              key={team.team} 
              className="bg-gray-800 p-4 rounded-lg border border-gray-700"
            >
              <h3 className="font-bold text-lg text-white mb-2">{team.team}</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-center p-2 bg-green-900/30 rounded">
                  <div className="text-2xl font-bold text-green-400">{team.won}</div>
                  <div className="text-xs text-green-300">Wins</div>
                </div>
                <div className="text-center p-2 bg-red-900/30 rounded">
                  <div className="text-2xl font-bold text-red-400">{team.lost}</div>
                  <div className="text-xs text-red-300">Losses</div>
                </div>
                <div className="text-center p-2 bg-blue-900/30 rounded">
                  <div className="text-2xl font-bold text-blue-400">{team.played}</div>
                  <div className="text-xs text-blue-300">Played</div>
                </div>
                <div className="text-center p-2 bg-yellow-900/30 rounded">
                  <div className="text-2xl font-bold text-yellow-400">{team.points}</div>
                  <div className="text-xs text-yellow-300">Points</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamStats;