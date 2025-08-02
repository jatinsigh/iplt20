import React from 'react';
import Image from 'next/image';
import { PointsTableEntry } from '../types';
import { getTeamLogo } from '../lib/teamLogo';

interface PointsTableProps {
  data: PointsTableEntry[];
}

const PointsTable: React.FC<PointsTableProps> = ({ data }) => {
  if (!data.length) {
    return (
      <div className="bg-contrast-card rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4 text-high-contrast">Points Table</h2>
        <p className="text-center text-medium-contrast py-8">Loading points table...</p>
      </div>
    );
  }

  return (
    <div className="bg-contrast-card rounded-xl shadow-md overflow-hidden">
      <h2 className="text-xl font-bold p-4 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
        Points Table
      </h2>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-800">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Team</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">P</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">W</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">L</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">NRR</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">Pts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {data.map((team, index) => (
              <tr 
                key={index} 
                className={index < 4 ? 'bg-green-900/20' : 'bg-gray-800/10 hover:bg-gray-700/20'}
              >
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="relative w-8 h-8 mr-3">
                      <Image
                        src={getTeamLogo(team.team)}
                        alt={team.team}
                        layout="fill"
                        objectFit="contain"
                      />
                    </div>
                    <span className="font-medium text-high-contrast">{team.team}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center text-medium-contrast">{team.played}</td>
                <td className="px-4 py-3 text-center text-green-400 font-bold">{team.won}</td>
                <td className="px-4 py-3 text-center text-medium-contrast">{team.lost}</td>
                <td className={`px-4 py-3 text-center font-mono ${
                  team.netRunRate > 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {team.netRunRate > 0 ? '+' : ''}{team.netRunRate.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-center font-bold text-yellow-400">{team.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PointsTable;