import { jsPDF } from 'jspdf';

/**
 * Generate a downloadable PDF report
 * @param {object} user - User profile
 * @param {Array} meals - Weekly meals
 * @param {object} stats - Summary stats
 */
export const generatePDFReport = (user, meals, stats) => {
  const doc = new jsPDF();
  const today = new Date().toLocaleDateString();

  // Header
  doc.setFontSize(22);
  doc.setTextColor(37, 99, 235);
  doc.text('NutriSport Progress Report', 20, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(100, 116, 139);
  doc.text(`Generated on: ${today}`, 20, 30);
  doc.line(20, 35, 190, 35);

  // User Details
  doc.setFontSize(16);
  doc.setTextColor(30, 41, 59);
  doc.text('User Profile', 20, 45);
  doc.setFontSize(12);
  doc.text(`Name: ${user.name}`, 20, 55);
  doc.text(`Goal: ${user.fitnessGoal}`, 20, 62);
  doc.text(`TDEE Target: ${user.tdee} kcal`, 20, 69);
  doc.text(`Current BMI: ${user.bmi}`, 20, 76);

  // Performance Summary
  doc.setFontSize(16);
  doc.text('Daily Performance', 20, 90);
  doc.setFontSize(12);
  doc.text(`Calories Consumed: ${stats.calories} kcal`, 20, 100);
  doc.text(`Protein: ${stats.protein}g`, 20, 107);
  doc.text(`Carbs: ${stats.carbs}g`, 20, 114);
  doc.text(`Fat: ${stats.fat}g`, 20, 121);
  doc.text(`Performance Score: ${stats.score}%`, 20, 128);

  // Footer
  doc.setFontSize(10);
  doc.setTextColor(156, 163, 175);
  doc.text('Stay consistent and achieve your goals with NutriSport.', 20, 280);

  doc.save(`NutriSport_Report_${user.name.replace(' ', '_')}.pdf`);
};
