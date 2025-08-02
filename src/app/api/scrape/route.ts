import { NextResponse } from 'next/server';
import { generateDummyData } from 'src/app/lib/dummyData';
import { scrapeMatches, scrapePointsTable } from 'src/app/lib/scraper';
import { ScheduleData } from 'src/app/types';

const CACHE_TIME = 300; // 5 minutes
let cachedData: ScheduleData | null = null;
let lastFetchTime = 0;

export async function GET() {
  // Memory caching implementation
  if (cachedData && Date.now() - lastFetchTime < CACHE_TIME * 1000) {
    return NextResponse.json(cachedData);
  }

  try {
    // Fetch data concurrently
    const [matchesData, pointsTable] = await Promise.all([
      scrapeMatches(),
      scrapePointsTable()
    ]);

    const result: ScheduleData = {
      liveMatch: matchesData.liveMatch,
      upcomingMatches: matchesData.upcomingMatches,
      pointsTable: pointsTable,
      schedule: matchesData.schedule
    };

    // Update cache
    cachedData = result;
    lastFetchTime = Date.now();

    const response = NextResponse.json(result);
    response.headers.set('Cache-Control', `s-maxage=${CACHE_TIME}`);
    return response;
  } catch (error) {
    console.error('Scraping error:', error);
    
    // Fallback to dummy data if scraping fails
    if (!cachedData) {
      cachedData = generateDummyData();
    }
    
    return NextResponse.json(cachedData as ScheduleData);
  }
}