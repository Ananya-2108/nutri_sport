/**
 * Calculate BMR using Mifflin-St Jeor Equation
 * @param {number} weight - Weight in kg
 * @param {number} height - Height in cm
 * @param {number} age - Age in years
 * @param {string} gender - 'male' or 'female'
 * @returns {number} BMR
 */
export const calculateBMR = (weight, height, age, gender) => {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
};

/**
 * Calculate TDEE based on activity level
 * @param {number} bmr - Basal Metabolic Rate
 * @param {string} activityLevel - 'sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extra_active'
 * @returns {number} TDEE
 */
export const calculateTDEE = (bmr, activityLevel) => {
  const multipliers = {
    sedentary: 1.2,
    lightly_active: 1.375,
    moderately_active: 1.55,
    very_active: 1.725,
    extra_active: 1.9,
  };
  return bmr * (multipliers[activityLevel] || 1.2);
};

/**
 * Generate Macronutrient Distribution
 * @param {number} tdee - Total Daily Energy Expenditure
 * @param {string} goal - 'weight_loss', 'muscle_gain', 'maintenance', 'endurance'
 * @returns {object} { protein, carbs, fats } in grams
 */
export const calculateMacros = (tdee, goal) => {
  let proteinPct, carbsPct, fatPct;

  switch (goal) {
    case 'weight_loss':
      proteinPct = 0.40;
      carbsPct = 0.35;
      fatPct = 0.25;
      break;
    case 'muscle_gain':
      proteinPct = 0.30;
      carbsPct = 0.50;
      fatPct = 0.20;
      break;
    case 'endurance':
      proteinPct = 0.20;
      carbsPct = 0.60;
      fatPct = 0.20;
      break;
    default: // maintenance
      proteinPct = 0.25;
      carbsPct = 0.50;
      fatPct = 0.25;
  }

  return {
    protein: Math.round((tdee * proteinPct) / 4),
    carbs: Math.round((tdee * carbsPct) / 4),
    fat: Math.round((tdee * fatPct) / 9),
  };
};

/**
 * Calculate BMI
 * @param {number} weight - in kg
 * @param {number} height - in cm
 * @returns {number} BMI
 */
export const calculateBMI = (weight, height) => {
  const heightInMeters = height / 100;
  return parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));
};

/**
 * Calculate Performance Score (0-100)
 * @param {object} stats - { waterIntake, caloriesConsumed, targetCalories, proteinConsumed, targetProtein }
 * @returns {number} score
 */
export const calculatePerformanceScore = (stats) => {
  const { waterIntake, caloriesConsumed, targetCalories, proteinConsumed, targetProtein } = stats;
  
  const waterScore = Math.min(waterIntake / 8, 1) * 20; // 20%
  const calorieScore = (1 - Math.min(Math.abs(caloriesConsumed - targetCalories) / targetCalories, 1)) * 40; // 40%
  const proteinScore = Math.min(proteinConsumed / targetProtein, 1) * 40; // 40%
  
  return Math.round(waterScore + calorieScore + proteinScore);
};
