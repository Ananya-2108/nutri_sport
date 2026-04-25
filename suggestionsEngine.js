/**
 * Generate smart suggestions based on user data
 * @param {object} user - User profile data
 * @param {object} stats - Daily stats { calories, protein, carbs, fat, hydration }
 * @returns {Array} suggestions - List of strings
 */
export const getSuggestions = (user, stats) => {
  const suggestions = [];

  // Calorie insights
  if (stats.calories < user.tdee * 0.8) {
    suggestions.push("Your calorie intake is quite low today. Try adding a healthy snack like nuts or yogurt.");
  } else if (stats.calories > user.tdee * 1.1) {
    suggestions.push("You've exceeded your calorie target. Consider a light walk or extra activity to balance it out.");
  }

  // Protein insights
  if (stats.protein < user.targetMacros.protein * 0.7) {
    suggestions.push("Protein intake is low. Adding lean meats, eggs, or lentils can help with muscle recovery.");
  }

  // Hydration insights
  if (stats.hydration < user.waterTarget * 0.5) {
    suggestions.push("Don't forget to hydrate! You're below half of your daily water goal.");
  }

  // Sport specific
  if (user.sportType === 'athlete' && stats.carbs < user.targetMacros.carbs * 0.8) {
    suggestions.push("As an athlete, ensure you're getting enough complex carbs for sustained energy.");
  }

  // Default
  if (suggestions.length === 0) {
    suggestions.push("Great job! You're perfectly on track with your nutrition goals today.");
  }

  return suggestions;
};
