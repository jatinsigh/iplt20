import { ScheduleData, Match, PointsTableEntry } from '../types';

export const generateDummyData = (): ScheduleData => {
  const teams = [
    'Mumbai Indians', 'Chennai Super Kings', 'Royal Challengers Bangalore',
    'Kolkata Knight Riders', 'Delhi Capitals', 'Punjab Kings',
    'Rajasthan Royals', 'Gujarat Titans'
  ];
  
  // Generate points table with realistic data
  const pointsTable: PointsTableEntry[] = teams.map((team, index) => ({
    team,
    played: 14,
    won: 8 + index,
    lost: 6 - index,
    netRunRate: 0.5 + (index * 0.1),
    points: 16 + (index * 2)
  })).sort((a, b) => b.points - a.points);
  
  // Generate match schedule with realistic IPL 2025 dates
  const schedule: Match[] = [];
  const upcomingMatches: Match[] = [];
  
  const venues = [
    'Wankhede Stadium, Mumbai',
    'M. Chinnaswamy Stadium, Bangalore',
    'Narendra Modi Stadium, Ahmedabad',
    'MA Chidambaram Stadium, Chennai',
    'Arun Jaitley Stadium, Delhi',
    'Eden Gardens, Kolkata'
  ];
  
  // Generate 60 matches (typical IPL season)
  for (let i = 0; i < 60; i++) {
    const team1 = teams[Math.floor(Math.random() * teams.length)];
    let team2 = teams[Math.floor(Math.random() * teams.length)];
    // Ensure different teams
    while (team2 === team1) {
      team2 = teams[Math.floor(Math.random() * teams.length)];
    }
    
    // Generate dates from May to June 2025
    const matchDate = new Date(2025, 4, 15 + Math.floor(i / 3));
    const dateStr = matchDate.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
    
    // Generate match time (afternoon or evening)
    const hour = 15 + (i % 2) * 3; // 3 PM or 7 PM
    const timeStr = `${hour}:00`;
    
    const venue = venues[i % venues.length];
    
    // Determine status (first 50 completed, next 5 upcoming, last 5 live)
    let status: 'UPCOMING' | 'LIVE' | 'COMPLETED' = 'COMPLETED';
    if (i >= 55) status = 'LIVE';
    else if (i >= 50) status = 'UPCOMING';
    
    // Generate realistic scores
    let score = '';
    if (status !== 'UPCOMING') {
      const score1 = `${Math.floor(Math.random() * 180) + 120}/${Math.floor(Math.random() * 8)}`;
      const overs1 = (Math.random() * 20).toFixed(1);
      const score2 = `${Math.floor(Math.random() * 180) + 120}/${Math.floor(Math.random() * 8)}`;
      const overs2 = (Math.random() * 20).toFixed(1);
      
      score = `${team1}: ${score1} (${overs1}) vs ${team2}: ${score2} (${overs2})`;
    }
    
    const match: Match = {
      id: `match-${i}`,
      date: dateStr,
      time: timeStr,
      team1,
      team2,
      venue,
      status,
      score
    };
    
    schedule.push(match);
    
    if (status === 'UPCOMING') {
      upcomingMatches.push(match);
    }
  }
  
  // Create a live match from the last match in the array
  const liveMatch = schedule.find(m => m.status === 'LIVE') || null;
  
  return {
    liveMatch,
    upcomingMatches,
    pointsTable,
    schedule
  };
};