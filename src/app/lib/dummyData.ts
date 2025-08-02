import { ScheduleData, Match, PointsTableEntry } from '../types';

export const generateDummyData = (): ScheduleData => {
  const teams = [
    'Mumbai Indians', 'Chennai Super Kings', 'Royal Challengers Bangalore',
    'Kolkata Knight Riders', 'Delhi Capitals', 'Punjab Kings',
    'Rajasthan Royals', 'Sunrisers Hyderabad'
  ];
  
  // Generate points table
  const pointsTable: PointsTableEntry[] = teams.map((team, index) => ({
    team,
    played: 14,
    won: 8 + index,
    lost: 6 - index,
    netRunRate: 0.5 + (index * 0.1),
    points: 16 + (index * 2)
  })).sort((a, b) => b.points - a.points);
  
  // Generate matches
  const schedule: Match[] = [];
  const upcomingMatches: Match[] = [];
  
  for (let i = 0; i < 30; i++) {
    const team1 = teams[Math.floor(Math.random() * teams.length)];
    const team2 = teams.filter(t => t !== team1)[Math.floor(Math.random() * (teams.length - 1))];
    
    const match: Match = {
      id: `match-${i}`,
      date: `2023-05-${15 + Math.floor(i / 3)}`,
      time: `${18 + (i % 3)}:00`,
      team1,
      team2,
      venue: ['Wankhede', 'Chepauk', 'Chinnaswamy', 'Eden Gardens'][i % 4],
      status: i === 0 ? 'LIVE' : (i < 5 ? 'UPCOMING' : 'COMPLETED')
    };
    
    schedule.push(match);
    if (i < 5 && i !== 0) upcomingMatches.push(match);
  }
  
  return {
    liveMatch: schedule.find(m => m.status === 'LIVE') || null,
    upcomingMatches,
    pointsTable,
    schedule
  };
};