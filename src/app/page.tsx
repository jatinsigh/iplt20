"use client";
import { LiveMatchBanner, PointsTable, ScheduleList } from './components/client';
import Notifications from './components/NotificationBell';
import PerformanceMetrics from './components/PerformanceMetrics';
import TeamStats from './components/TeamStats';
import { ScheduleData } from './types';
import { useState, useEffect } from 'react';

export default function Home() {
  const [data, setData] = useState<ScheduleData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/scrape');
      const result: ScheduleData = await res.json();
      setData(result);
      setError(null);
    } catch (err) {
      setError('Failed to load IPL data. Using cached/dummy data...');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading IPL data...</p>
        </div>
      </div>
    );
  }

  return (
  <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-3xl font-bold text-center mb-8 text-high-contrast">IPL T20 Live Dashboard</h1>
      
      {error && (
        <div className="bg-yellow-900/30 border-l-4 border-yellow-500 text-yellow-300 p-4 mb-6 rounded">
          <p>{error}</p>
        </div>
      )}
      
      <LiveMatchBanner match={data?.liveMatch || null} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <PointsTable data={data?.pointsTable || []} />
        <ScheduleList schedule={data?.schedule || []} />
        {data?.pointsTable && data.pointsTable.length > 0 && (
          <><TeamStats pointsTable={data.pointsTable} />
          <PerformanceMetrics />
          </>
        )}
      </div>
      
      <footer className="mt-12 text-center text-medium-contrast text-sm">
        <p>© {new Date().getFullYear()} IPL T20 Live Dashboard • Data from iplt20.com</p>
      </footer>
      <Notifications />
    </div>
  );
}

