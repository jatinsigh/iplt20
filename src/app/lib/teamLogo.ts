import { StaticImageData } from 'next/image';

// Define team logo mapping
type TeamLogoMap = {
  [key: string]: StaticImageData | string;
};

// Placeholder for actual imports - you'll need to add these files to your public folder
const teamLogos: TeamLogoMap = {
  'Mumbai Indians': '/teams/mumbai-indians.png',
  'Chennai Super Kings': '/teams/chennai-super-kings.png',
  'Royal Challengers Bangalore': '/teams/royal-challengers-bangalore.png',
  'Kolkata Knight Riders': '/teams/kolkata-knight-riders.png',
  'Delhi Capitals': '/teams/delhi-capitals.png',
  'Punjab Kings': '/teams/punjab-kings.png',
  'Rajasthan Royals': '/teams/rajasthan-royals.png',
  'Gujarat Titans': '/teams/gujarat-titans.png',
  'Sunrisers Hyderabad': '/teams/sunrisers-hyderabad.png',
  'Lucknow Super Giants': '/teams/lucknow-super-giants.png',
};

// Fallback logo
const fallbackLogo = '/teams/ipl-default.png';

// Get logo path with fallback
export const getTeamLogo = (teamName: string): string => {
  const normalizedTeam = Object.keys(teamLogos).find(
    key => key.toLowerCase() === teamName.toLowerCase()
  );
  
  const logo = normalizedTeam ? teamLogos[normalizedTeam] : fallbackLogo;
  return typeof logo === 'string' ? logo : logo.src;
};