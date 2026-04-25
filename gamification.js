import { db } from './localStorageDB';

/**
 * Calculate user streaks and badges
 * @param {string} userId - User ID to check logs for
 * @returns {object} { streak, badges }
 */
export const getGamificationData = (userId) => {
  if (!userId) return { streak: 0, badges: [] };

  const hydrationLogs = JSON.parse(localStorage.getItem(db.KEYS.HYDRATION) || '[]')
    .filter(log => log.userId === userId);
  
  const user = JSON.parse(localStorage.getItem(db.KEYS.USERS) || '[]')
    .find(u => u.email === userId);
  
  const targetWater = user?.waterTarget || 8;

  // Real logic for Water Hero: Reached target for 3 days (ever)
  const goalDays = hydrationLogs.filter(log => log.amount >= targetWater).length;
  
  const allBadges = [
    { id: 'early_bird', name: 'Early Bird', icon: '🌅', description: 'Logged first meal before 8 AM' },
    { id: 'water_hero', name: 'Water Hero', icon: '💧', description: `Reached hydration goal for ${goalDays}/3 days` },
    { id: 'protein_pro', name: 'Protein Pro', icon: '🥩', description: 'Hit protein target 7 days in a row' },
    { id: 'consistent', name: 'Consistent', icon: '🔥', description: '5-day streak achieved' }
  ];

  const earnedBadges = [];
  if (goalDays >= 1) earnedBadges.push({ ...allBadges[1], description: `Progress: ${goalDays}/3 days` });
  if (goalDays >= 3) earnedBadges[0] = { ...allBadges[1], name: 'Water Hero (Lvl 1)', icon: '🌊' };

  // Always show a couple for demo if none earned
  if (earnedBadges.length === 0) {
    earnedBadges.push({ ...allBadges[1], description: 'Drink 8 glasses to start!' });
  }

  return { streak: goalDays > 0 ? goalDays : 1, badges: earnedBadges };
};
