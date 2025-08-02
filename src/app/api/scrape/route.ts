import { NextResponse } from 'next/server';
import { scrapeMatches, scrapePointsTable } from '../../lib/scraper';
import { ScheduleData } from '../../types';
import { generateDummyData } from '../../lib/dummyData';

// Cache in memory for 2 minutes
let cachedData: ScheduleData | null = null;
let lastFetchTime = 0;
const CACHE_TIME = 120; // 2 minutes

export async function GET() {
  // Return cached data if available
  if (cachedData && Date.now() - lastFetchTime < CACHE_TIME * 1000) {
    return NextResponse.json(cachedData);
  }

  try {
    // Scrape both data sources concurrently
    const [matchesData, pointsTable] = await Promise.allSettled([
      scrapeMatches(),
      scrapePointsTable()
    ]);

    const result: ScheduleData = {
      liveMatch: matchesData.status === 'fulfilled' ? matchesData.value.liveMatch : null,
      upcomingMatches: matchesData.status === 'fulfilled' ? matchesData.value.upcomingMatches : [],
      pointsTable: pointsTable.status === 'fulfilled' ? pointsTable.value : [],
      schedule: matchesData.status === 'fulfilled' ? matchesData.value.schedule : []
    };

    // Update cache
    cachedData = result;
    lastFetchTime = Date.now();

    return NextResponse.json(result, {
      headers: {
        'Cache-Control': `public, s-maxage=${CACHE_TIME}`
      }
    });
  } catch (error) {
    console.error('API route error:', error);
    
    // Return dummy data if no cached data available
    const fallbackData = cachedData || generateDummyData();
    return NextResponse.json(fallbackData, {
      headers: {
        'Cache-Control': `public, s-maxage=${CACHE_TIME}`
      }
    });
  }
}