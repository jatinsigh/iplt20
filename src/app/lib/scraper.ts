import axios from 'axios';
import * as cheerio from 'cheerio';
import { Match, PointsTableEntry } from '../types';
import puppeteer from 'puppeteer';

// Enhanced headers to mimic a real browser
const getHeaders = () => ({
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.5',
  'Accept-Encoding': 'gzip, deflate, br',
  'Connection': 'keep-alive',
  'Upgrade-Insecure-Requests': '1',
  'Sec-Fetch-Dest': 'document',
  'Sec-Fetch-Mode': 'navigate',
  'Sec-Fetch-Site': 'none',
  'Sec-Fetch-User': '?1',
  'Cache-Control': 'max-age=0',
  'TE': 'trailers',
});

// Helper to clean text
const cleanText = (text: string | null) => 
  text?.replace(/\n/g, '').replace(/\s+/g, ' ').trim() || '';

// Enhanced points table scraper
export const scrapePointsTable = async (): Promise<PointsTableEntry[]> => {
  try {
    const { data } = await axios.get('https://www.iplt20.com/points-table/2024', {
      headers: getHeaders(),
    });
    
    const $ = cheerio.load(data);
    const pointsTable: PointsTableEntry[] = [];
    
    $('.table tbody tr').each((index, row) => {
      if (index === 0) return; // Skip header
      
      const cols = $(row).find('td');
      if (cols.length < 8) return;
      
      const team = cleanText(cols.eq(1).text()) || `Team ${index}`;
      const played = parseInt(cleanText(cols.eq(2).text()), 10) || 0;
      const won = parseInt(cleanText(cols.eq(3).text()), 10) || 0;
      const lost = parseInt(cleanText(cols.eq(4).text()), 10) || 0;
      const netRunRate = parseFloat(cleanText(cols.eq(6).text())) || 0;
      const points = parseInt(cleanText(cols.eq(7).text()), 10) || 0;
      
      pointsTable.push({ team, played, won, lost, netRunRate, points });
    });
    
    return pointsTable;
  } catch (error) {
    console.error('Points table scraping error:', error);
    return [];
  }
};

export const scrapeWithPuppeteer = async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Set user agent
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36');
  
  // Go to matches page
  await page.goto('https://www.iplt20.com/matches/schedule/men/2024', {
    waitUntil: 'networkidle2',
    timeout: 30000
  });
  
  // Get HTML content
  const html = await page.content();
  await browser.close();
  
  return html;
};

// Enhanced match scraper
export const scrapeMatches = async (): Promise<{
  liveMatch: Match | null;
  upcomingMatches: Match[];
  schedule: Match[];
}> => {
  try {
    const html = await scrapeWithPuppeteer();
    const $ = cheerio.load(html);

    let liveMatch: Match | null = null;
    const upcomingMatches: Match[] = [];
    const schedule: Match[] = [];
    
    // Parse live match
    const liveSection = $('.match-item--live').first();
    if (liveSection.length) {
      const team1 = cleanText(liveSection.find('.match-item__team--a').text()) || 'Team A';
      const team2 = cleanText(liveSection.find('.match-item__team--b').text()) || 'Team B';
      const venue = cleanText(liveSection.find('.match-item__venue').text()) || 'Venue';
      const dateTime = cleanText(liveSection.find('.match-item__date').text()) || '';
      const score = cleanText(liveSection.find('.match-item__score').text()) || '';
      
      const [date = 'Today', time = 'Now'] = dateTime.split('•').map(s => s.trim());
      
      liveMatch = {
        id: `live-${Date.now()}`,
        date,
        time,
        team1,
        team2,
        venue,
        status: 'LIVE',
        score
      };
    }
    
    // Parse upcoming matches
    $('.js-match-list-upcoming .match-item').each((index, element) => {
      const match = $(element);
      const team1 = cleanText(match.find('.match-item__team--a').text()) || `Team ${index+1}A`;
      const team2 = cleanText(match.find('.match-item__team--b').text()) || `Team ${index+1}B`;
      const venue = cleanText(match.find('.match-item__venue').text()) || 'Venue';
      const dateTime = cleanText(match.find('.match-item__date').text()) || '';
      
      const [date = 'TBD', time = 'TBD'] = dateTime.split('•').map(s => s.trim());
      
      upcomingMatches.push({
        id: `upcoming-${index}`,
        date,
        time,
        team1,
        team2,
        venue,
        status: 'UPCOMING'
      });
    });
    
    // Parse all matches
    $('.match-item').each((index, element) => {
      const match = $(element);
      const team1 = cleanText(match.find('.match-item__team--a').text()) || `Team ${index+1}A`;
      const team2 = cleanText(match.find('.match-item__team--b').text()) || `Team ${index+1}B`;
      const venue = cleanText(match.find('.match-item__venue').text()) || 'Venue';
      const dateTime = cleanText(match.find('.match-item__date').text()) || '';
      const score = cleanText(match.find('.match-item__score').text()) || '';
      
      const [date = 'TBD', time = 'TBD'] = dateTime.split('•').map(s => s.trim());
      const status = match.hasClass('match-item--live') ? 'LIVE' : 
                   match.hasClass('match-item--result') ? 'COMPLETED' : 'UPCOMING';
      
      schedule.push({
        id: `match-${index}`,
        date,
        time,
        team1,
        team2,
        venue,
        status,
        score: status !== 'UPCOMING' ? score : undefined
      });
    });
    
    return { liveMatch, upcomingMatches, schedule };
  } catch (error) {
    console.error('Puppeteer scraping error:', error);
    return { liveMatch: null, upcomingMatches: [], schedule: [] };
  }
};