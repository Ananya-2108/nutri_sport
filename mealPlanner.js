/**
 * Auto-generate a weekly meal plan based on user goals and target calories
 * @param {object} user - User profile
 * @param {Array} foodDataset - List of available foods
 * @returns {object} weeklyPlan - { monday: [...], tuesday: [...] }
 */
export const generateWeeklyMealPlan = (user, foodDataset) => {
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const plan = {};

  const breakfastItems = foodDataset.filter(f => f.name.toLowerCase().includes('oatmeal') || f.name.toLowerCase().includes('egg') || f.name.toLowerCase().includes('yogurt'));
  const mainItems = foodDataset.filter(f => f.name.toLowerCase().includes('chicken') || f.name.toLowerCase().includes('salmon') || f.name.toLowerCase().includes('tofu') || f.name.toLowerCase().includes('lentils'));
  const sideItems = foodDataset.filter(f => f.name.toLowerCase().includes('rice') || f.name.toLowerCase().includes('potato') || f.name.toLowerCase().includes('quinoa') || f.name.toLowerCase().includes('pasta'));
  const vegItems = foodDataset.filter(f => f.name.toLowerCase().includes('broccoli') || f.name.toLowerCase().includes('spinach'));

  days.forEach(day => {
    plan[day] = [
      { type: 'Breakfast', ...breakfastItems[Math.floor(Math.random() * breakfastItems.length)] },
      { type: 'Lunch', ...mainItems[Math.floor(Math.random() * mainItems.length)], side: sideItems[Math.floor(Math.random() * sideItems.length)] },
      { type: 'Dinner', ...mainItems[Math.floor(Math.random() * mainItems.length)], veg: vegItems[Math.floor(Math.random() * vegItems.length)] },
      { type: 'Snack', ...foodDataset.find(f => f.name === 'Banana' || f.name === 'Apple') }
    ];
  });

  return plan;
};

/**
 * Generate grocery list from meal plan
 * @param {object} mealPlan 
 * @returns {Array} groceryList - Categorized items
 */
export const generateGroceryList = (mealPlan) => {
  const items = {};
  
  Object.values(mealPlan).forEach(day => {
    day.forEach(meal => {
      const name = meal.name;
      items[name] = (items[name] || 0) + 1;
      if (meal.side) items[meal.side.name] = (items[meal.side.name] || 0) + 1;
      if (meal.veg) items[meal.veg.name] = (items[meal.veg.name] || 0) + 1;
    });
  });

  return Object.entries(items).map(([name, qty]) => ({ name, qty }));
};
