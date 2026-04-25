import Papa from 'papaparse';

/**
 * Fetch and parse the food dataset CSV
 * @returns {Promise<Array>} List of food items
 */
export const loadFoodDataset = async () => {
  try {
    const response = await fetch('/src/data/food_dataset.csv');
    const csvText = await response.text();
    
    return new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          resolve(results.data);
        },
        error: (error) => {
          reject(error);
        }
      });
    });
  } catch (error) {
    console.error('Error loading food dataset:', error);
    return [];
  }
};
