import React, { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    dashboard: "Dashboard",
    calories: "Calories",
    protein: "Protein",
    carbs: "Carbs",
    fat: "Fat",
    hydration: "Hydration",
    meals: "Meals",
    workouts: "Workouts",
    settings: "Settings",
    login: "Login",
    signup: "Sign Up",
    logout: "Logout",
    remaining: "Remaining",
    consumed: "Consumed",
    goal: "Goal",
    target: "Target",
    water_target: "Water Target",
    add_meal: "Add Meal",
    add_workout: "Add Workout",
    performance_score: "Performance Score",
    weekly_progress: "Weekly Progress",
    body_metrics: "Body Metrics",
    weight_tracker: "Weight Tracker",
    update_weight: "Update Weight",
    bmi: "BMI",
    achievements: "Achievements",
    language: "Language",
    tamil: "Tamil",
    english: "English",
    welcome_back: "Welcome Back",
    fitness_overview: "Here's your daily fitness overview.",
    report: "Report",
    bmr_energy: "BMR ENERGY",
    weight: "Weight",
    nutrition_hub: "Nutrition Hub",
    view_logs: "View Logs",
    smart_insights: "Smart Insights",
    streak: "Streak",
    days: "Days",
    wrong_entry: "Wrong Entry",
    energy_expenditure: "Energy Expenditure Analysis",
    metabolic_metrics: "Metabolic Metrics",
    bmr_desc: "Energy required at rest.",
    tdee_desc: "Goal based on activity.",
    what_is_bmr: "What is BMR & TDEE?",
    bmr_explanation: "BMR (Basal Metabolic Rate) is the calories your body burns to maintain basic life functions. TDEE (Total Daily Energy Expenditure) adds your physical activity to BMR.",
    comparison_analysis: "Comparison Analysis",
    status_excess: "EXCESS",
    status_deficit: "DEFICIT",
    status_balanced: "BALANCED",
  },
  ta: {
    dashboard: "தகவல்தளம்",
    calories: "கலோரிகள்",
    protein: "புரதம்",
    carbs: "மாவுச்சத்து",
    fat: "கொழுப்பு",
    hydration: "நீரேற்றம்",
    meals: "உணவுகள்",
    workouts: "உடற்பயிற்சிகள்",
    settings: "அமைப்புகள்",
    login: "உள்நுழை",
    signup: "பதிவு செய்க",
    logout: "வெளியேறு",
    remaining: "மீதமுள்ளது",
    consumed: "உட்கொண்டது",
    goal: "இலக்கு",
    target: "இலக்கு",
    water_target: "தண்ணீர் இலக்கு",
    add_meal: "உணவைச் சேர்",
    add_workout: "பயிற்சியைச் சேர்",
    performance_score: "செயல்திறன் மதிப்பெண்",
    weekly_progress: "வாராந்திர முன்னேற்றம்",
    body_metrics: "உடல் அளவீடுகள்",
    weight_tracker: "எடை கண்காணிப்பு",
    update_weight: "எடையை புதுப்பி",
    bmi: "பிஎம்ஐ",
    achievements: "சாதனைகள்",
    language: "மொழி",
    tamil: "தமிழ்",
    english: "ஆங்கிலம்",
    welcome_back: "நல்வரவு",
    fitness_overview: "உங்கள் இன்றைய உடல்நலக் கண்ணோட்டம்.",
    report: "அறிக்கை",
    bmr_energy: "பிஎம்ஆர் ஆற்றல்",
    weight: "எடை",
    nutrition_hub: "ஊட்டச்சத்து மையம்",
    view_logs: "பதிவுகளைப் பார்",
    smart_insights: "நுண்ணறிவுத் தகவல்கள்",
    streak: "தொடர்ச்சி",
    days: "நாட்கள்",
    wrong_entry: "தவறான பதிவு",
    energy_expenditure: "ஆற்றல் செலவின ஆய்வு",
    metabolic_metrics: "வளர்சிதை மாற்ற அளவீடுகள்",
    bmr_desc: "ஓய்வில் இருக்கும்போது தேவைப்படும் ஆற்றல்.",
    tdee_desc: "செயல்பாட்டின் அடிப்படையில் இலக்கு.",
    what_is_bmr: "BMR மற்றும் TDEE என்றால் என்ன?",
    bmr_explanation: "BMR என்பது உங்கள் உடல் அடிப்படை செயல்பாடுகளை பராமரிக்க எரிக்கும் கலோரிகள். TDEE என்பது உடற்பயிற்சியையும் உள்ளடக்கியது.",
    comparison_analysis: "ஒப்பீட்டு ஆய்வு",
    status_excess: "அதிகம்",
    status_deficit: "குறைவு",
    status_balanced: "சமநிலை",
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(localStorage.getItem('nutrisport_lang') || 'en');

  const t = (key) => translations[lang][key] || key;

  const toggleLanguage = (newLang) => {
    setLang(newLang);
    localStorage.setItem('nutrisport_lang', newLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
