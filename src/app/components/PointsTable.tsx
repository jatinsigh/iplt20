import React from 'react';
import { PointsTableEntry } from '../types';

interface PointsTableProps {
  data: PointsTableEntry[];
}

const PointsTable: React.FC<PointsTableProps> = ({ data }) => {
  if (!data.length) {
    return (
      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">Points Table</h2>
        <p className="text-center text-gray-500 py-8">Loading points table...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <h2 className="text-xl font-bold p-4 bg-gray-800 text-white">Points Table</h2>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Team</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">P</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">W</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">L</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">NRR</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Pts</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((team, index) => (
              <tr key={index} className={index < 4 ? 'bg-green-50' : ''}>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8 mr-2" />
                    <span className="font-medium text-sm">{team.team}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">{team.played}</td>
                <td className="px-4 py-3 text-center text-green-600 font-bold">{team.won}</td>
                <td className="px-4 py-3 text-center">{team.lost}</td>
                <td className={`px-4 py-3 text-center ${team.netRunRate > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {team.netRunRate.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-center font-bold">{team.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PointsTable;