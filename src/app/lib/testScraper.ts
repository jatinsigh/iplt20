import { scrapeMatches, scrapePointsTable } from './scraper';

const testScraping = async () => {
  console.log('Testing points table scraping...');
  const pointsTable = await scrapePointsTable();
  console.log('Points Table:', pointsTable);
  
  console.log('\nTesting match scraping...');
  const matchesData = await scrapeMatches();
  console.log('Live Match:', matchesData.liveMatch);
  console.log('Upcoming Matches:', matchesData.upcomingMatches.length);
  console.log('Full Schedule:', matchesData.schedule.length);
};

testScraping();