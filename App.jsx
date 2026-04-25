import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProfileSetup from './pages/ProfileSetup';
import Dashboard from './pages/Dashboard';
import EnergyAnalysis from './pages/EnergyAnalysis';
import Meals from './pages/Meals';
import Workouts from './pages/Workouts';
import TrainerDashboard from './pages/TrainerDashboard';
import Hydration from './pages/Hydration';
import FoodRecognition from './pages/FoodRecognition';
import BodyMetrics from './pages/BodyMetrics';
import MealPlanner from './pages/MealPlanner';
import GroceryList from './pages/GroceryList';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/onboarding" element={<PrivateRoute><ProfileSetup /></PrivateRoute>} />
              <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
              <Route path="/energy" element={<PrivateRoute><EnergyAnalysis /></PrivateRoute>} />
              <Route path="/meals" element={<PrivateRoute><Meals /></PrivateRoute>} />
              <Route path="/workouts" element={<PrivateRoute><Workouts /></PrivateRoute>} />
              <Route path="/hydration" element={<PrivateRoute><Hydration /></PrivateRoute>} />
              <Route path="/ai-recognition" element={<PrivateRoute><FoodRecognition /></PrivateRoute>} />
              <Route path="/metrics" element={<PrivateRoute><BodyMetrics /></PrivateRoute>} />
              <Route path="/meal-planner" element={<PrivateRoute><MealPlanner /></PrivateRoute>} />
              <Route path="/grocery" element={<PrivateRoute><GroceryList /></PrivateRoute>} />
              <Route path="/trainer" element={<PrivateRoute><TrainerDashboard /></PrivateRoute>} />
              <Route path="/" element={<Navigate to="/dashboard" />} />
            </Routes>
          </Router>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
