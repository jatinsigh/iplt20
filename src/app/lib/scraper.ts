import * as cheerio from 'cheerio';
import puppeteer from 'puppeteer';
import { Match, PointsTableEntry } from '../types';
import { generateDummyData } from './dummyData';

// Feature flag to control dummy data usage
const USE_DUMMY_DATA = process.env.USE_DUMMY_DATA === 'true';

// Helper to clean text
const cleanText = (text: string | null) => 
  text?.replace(/\n/g, '').replace(/\s+/g, ' ').trim() || '';

// Common function to scrape with Puppeteer
const scrapeWithPuppeteer = async (url: string) => {
  // If dummy data is enabled, return early
  if (USE_DUMMY_DATA) return '';
  
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  // Set realistic browser headers
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36');
  await page.setExtraHTTPHeaders({
    'Accept-Language': 'en-US,en;q=0.9',
    'Referer': 'https://www.iplt20.com/',
  });

  try {
    await page.goto(url, {
      waitUntil: 'networkidle2',
      timeout: 60000
    });
    
    // Wait for content to load
    await page.waitForSelector('.match-list__item, .standings__table-wrap', { timeout: 15000 });
    return await page.content();
  } finally {
    await browser.close();
  }
};

// Points table scraper
export const scrapePointsTable = async (): Promise<PointsTableEntry[]> => {
  // Return dummy data if feature flag is enabled
  if (USE_DUMMY_DATA) return generateDummyData().pointsTable;
  
  try {
    const html = await scrapeWithPuppeteer('https://www.iplt20.com/points-table/men/2024');
    const $ = cheerio.load(html);
    const pointsTable: PointsTableEntry[] = [];
    
    $('.standings__table-wrap tbody tr').each((index, row) => {
      const cols = $(row).find('td');
      if (cols.length < 8) return;
      
      const team = cleanText(cols.eq(1).find('.standings__team-name').text()) || `Team ${index}`;
      const played = parseInt(cleanText(cols.eq(2).text()), 10) || 0;
      const won = parseInt(cleanText(cols.eq(3).text()), 10) || 0;
      const lost = parseInt(cleanText(cols.eq(4).text()), 10) || 0;
      const netRunRate = parseFloat(cleanText(cols.eq(6).text())) || 0;
      const points = parseInt(cleanText(cols.eq(7).text()), 10) || 0;
      
      pointsTable.push({ team, played, won, lost, netRunRate, points });
    });
    
    return pointsTable.length > 0 ? pointsTable : generateDummyData().pointsTable;
  } catch (error) {
    console.error('Points table scraping error:', error);
    return generateDummyData().pointsTable;
  }
};

// Match schedule scraper
export const scrapeMatches = async (): Promise<{
  liveMatch: Match | null;
  upcomingMatches: Match[];
  schedule: Match[];
}> => {
  // Return dummy data if feature flag is enabled
  if (USE_DUMMY_DATA) {
    const dummyData = generateDummyData();
    return {
      liveMatch: dummyData.liveMatch,
      upcomingMatches: dummyData.upcomingMatches,
      schedule: dummyData.schedule
    };
  }
  
  try {
    const html = await scrapeWithPuppeteer('https://www.iplt20.com/matches/results/2024');
    const $ = cheerio.load(html);
    
    let liveMatch: Match | null = null;
    const upcomingMatches: Match[] = [];
    const schedule: Match[] = [];
    
    // Parse all match cards
    $('.match-list__item').each((index, element) => {
      const match = $(element);
      
      // Extract teams
      const team1 = cleanText(match.find('.match-item__team--a .name').text()) || 'Team A';
      const team2 = cleanText(match.find('.match-item__team--b .name').text()) || 'Team B';
      
      // Extract venue and date/time
      const venue = cleanText(match.find('.match-item__venue').text()) || 'Venue';
      const dateTime = cleanText(match.find('.match-item__date').text()) || '';
      const [date = 'TBD', time = 'TBD'] = dateTime.split('•').map(s => s.trim());
      
      // Extract scores
      const scoreA = cleanText(match.find('.match-item__score--a').text()) || '';
      const scoreB = cleanText(match.find('.match-item__score--b').text()) || '';
      const score = scoreA && scoreB ? `${team1}: ${scoreA} vs ${team2}: ${scoreB}` : '';
      
      // Determine match status
      let status: 'UPCOMING' | 'LIVE' | 'COMPLETED' = 'COMPLETED';
      if (match.find('.match-item__status').text().includes('Upcoming')) status = 'UPCOMING';
      if (match.find('.match-item__status').text().includes('Live')) status = 'LIVE';
      
      // Create match object
      const matchObj: Match = {
        id: `match-${Date.now()}-${index}`,
        date,
        time,
        team1,
        team2,
        venue,
        status,
        score: status !== 'UPCOMING' ? score : undefined
      };
      
      // Add to appropriate lists
      schedule.push(matchObj);
      
      if (status === 'LIVE') {
        liveMatch = matchObj;
      } else if (status === 'UPCOMING') {
        upcomingMatches.push(matchObj);
      }
    });
    
    // If no matches found, return dummy data
    if (schedule.length === 0) {
      const dummyData = generateDummyData();
      return {
        liveMatch: dummyData.liveMatch,
        upcomingMatches: dummyData.upcomingMatches,
        schedule: dummyData.schedule
      };
    }
    
    return { liveMatch, upcomingMatches, schedule };
  } catch (error) {
    console.error('Match scraping error:', error);
    const dummyData = generateDummyData();
    return {
      liveMatch: dummyData.liveMatch,
      upcomingMatches: dummyData.upcomingMatches,
      schedule: dummyData.schedule
    };
  }
};