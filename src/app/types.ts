export type Match = {
  id: string;
  date: string;
  time: string;
  team1: string;
  team2: string;
  venue: string;
  status: 'UPCOMING' | 'LIVE' | 'COMPLETED';
  score?: string;
};

export type PointsTableEntry = {
  team: string;
  played: number;
  won: number;
  lost: number;
  netRunRate: number;
  points: number;
};

export type ScheduleData = {
  liveMatch: Match | null;
  upcomingMatches: Match[];
  pointsTable: PointsTableEntry[];
  schedule: Match[];
};