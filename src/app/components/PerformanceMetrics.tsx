import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PerformanceMetrics = () => {
  // Mock data for performance metrics
  const data = [
    { match: 'Match 1', runs: 180, wickets: 5 },
    { match: 'Match 2', runs: 210, wickets: 7 },
    { match: 'Match 3', runs: 165, wickets: 4 },
    { match: 'Match 4', runs: 195, wickets: 6 },
    { match: 'Match 5', runs: 225, wickets: 8 },
    { match: 'Match 6', runs: 175, wickets: 5 },
    { match: 'Match 7', runs: 205, wickets: 7 },
  ];

  return (
    <div className="bg-contrast-card rounded-xl shadow-md mt-8">
      <h2 className="text-xl font-bold p-4 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
        Performance Metrics
      </h2>
      
      <div className="p-4">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="match" stroke="#ddd" />
              <YAxis yAxisId="left" stroke="#48bb78" />
              <YAxis yAxisId="right" orientation="right" stroke="#e53e3e" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#2d3748', 
                  borderColor: '#4a5568',
                  color: 'white'
                }}
                itemStyle={{ color: 'white' }}
              />
              <Legend />
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="runs" 
                stroke="#48bb78" 
                activeDot={{ r: 8 }} 
                name="Runs Scored" 
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="wickets" 
                stroke="#e53e3e" 
                name="Wickets Taken" 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <h3 className="font-bold text-white mb-2">Batting Average</h3>
            <div className="text-3xl font-bold text-yellow-400">42.5</div>
            <div className="flex items-center mt-2">
              <span className="text-green-500 mr-2">↑ 2.3%</span>
              <span className="text-gray-400 text-sm">from last season</span>
            </div>
          </div>
          
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <h3 className="font-bold text-white mb-2">Economy Rate</h3>
            <div className="text-3xl font-bold text-blue-400">7.2</div>
            <div className="flex items-center mt-2">
              <span className="text-red-500 mr-2">↓ 0.8%</span>
              <span className="text-gray-400 text-sm">from last season</span>
            </div>
          </div>
          
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <h3 className="font-bold text-white mb-2">Strike Rate</h3>
            <div className="text-3xl font-bold text-purple-400">135.7</div>
            <div className="flex items-center mt-2">
              <span className="text-green-500 mr-2">↑ 5.1%</span>
              <span className="text-gray-400 text-sm">from last season</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceMetrics;