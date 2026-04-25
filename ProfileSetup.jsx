import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { calculateBMR, calculateTDEE, calculateMacros, calculateBMI } from '../utils/nutritionEngine';
import { Activity, Target, User, Ruler, Weight } from 'lucide-react';

const ProfileSetup = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: '',
    height: '',
    weight: '',
    gender: 'male',
    sportType: 'beginner',
    fitnessGoal: 'maintenance',
    activityLevel: 'sedentary'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const bmr = calculateBMR(
      parseFloat(formData.weight), 
      parseFloat(formData.height), 
      parseInt(formData.age), 
      formData.gender
    );
    
    const tdee = calculateTDEE(bmr, formData.activityLevel);
    const macros = calculateMacros(tdee, formData.fitnessGoal);
    const bmi = calculateBMI(parseFloat(formData.weight), parseFloat(formData.height));

    updateUser({
      ...formData,
      bmr,
      tdee: Math.round(tdee),
      targetMacros: macros,
      bmi,
      onboarded: true,
      waterTarget: 8, // Default 8 glasses
    });

    navigate('/dashboard');
  };

  return (
    <div className="container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '500px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2>Complete Your Profile</h2>
          <p style={{ color: 'var(--text-secondary)' }}>We'll use this to personalize your plan.</p>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '1rem' }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ 
                width: '30px', height: '6px', borderRadius: '3px',
                background: step >= i ? 'var(--primary-color)' : 'var(--border-color)'
              }} />
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="animate-fade-in">
              <div className="grid-2 grid" style={{ marginBottom: '1rem' }}>
                <div className="input-group">
                  <label><User size={14} /> Age</label>
                  <input name="age" type="number" value={formData.age} onChange={handleChange} required />
                </div>
                <div className="input-group">
                  <label>Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange}>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>
              <div className="grid-2 grid">
                <div className="input-group">
                  <label><Ruler size={14} /> Height (cm)</label>
                  <input name="height" type="number" value={formData.height} onChange={handleChange} required />
                </div>
                <div className="input-group">
                  <label><Weight size={14} /> Weight (kg)</label>
                  <input name="weight" type="number" value={formData.weight} onChange={handleChange} required />
                </div>
              </div>
              <button type="button" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={handleNext}>Next</button>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-in">
              <div className="input-group">
                <label><Activity size={14} /> Activity Level</label>
                <select name="activityLevel" value={formData.activityLevel} onChange={handleChange}>
                  <option value="sedentary">Sedentary (Little/no exercise)</option>
                  <option value="lightly_active">Lightly Active (1-3 days/week)</option>
                  <option value="moderately_active">Moderately Active (3-5 days/week)</option>
                  <option value="very_active">Very Active (6-7 days/week)</option>
                  <option value="extra_active">Extra Active (Athlete/Physical Job)</option>
                </select>
              </div>
              <div className="input-group">
                <label>Sport Type</label>
                <select name="sportType" value={formData.sportType} onChange={handleChange}>
                  <option value="beginner">Beginner</option>
                  <option value="athlete">Athlete</option>
                  <option value="gym">Gym Enthusiast</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={handleBack}>Back</button>
                <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={handleNext}>Next</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fade-in">
              <div className="input-group">
                <label><Target size={14} /> Fitness Goal</label>
                <select name="fitnessGoal" value={formData.fitnessGoal} onChange={handleChange}>
                  <option value="weight_loss">Weight Loss</option>
                  <option value="muscle_gain">Muscle Gain</option>
                  <option value="endurance">Endurance</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Based on your goal, we'll calculate the perfect macronutrient balance for you.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={handleBack}>Back</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Complete Setup</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ProfileSetup;
