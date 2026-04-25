import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Activity, TrendingUp, AlertTriangle, 
  CheckCircle, Mail, Settings, BarChart3,
  Calendar, Info
} from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const TrainerView = ({ user, stats, meals, workouts, performanceScore, onContact }) => {
  const navigate = useNavigate();
  
  const adherenceData = {
    labels: ['Calories', 'Protein', 'Carbs', 'Fat'],
    datasets: [
      {
        label: 'Target',
        data: [user.tdee, user.targetMacros.protein, user.targetMacros.carbs, user.targetMacros.fat],
        backgroundColor: 'rgba(148, 163, 184, 0.2)',
        borderColor: '#94a3b8',
        borderWidth: 1,
      },
      {
        label: 'Actual',
        data: [stats.calories, stats.protein, stats.carbs, stats.fat],
        backgroundColor: 'rgba(37, 99, 235, 0.6)',
        borderColor: '#2563eb',
        borderWidth: 1,
      }
    ]
  };

  const warnings = [];
  if (performanceScore < 70) warnings.push("Low adherence to daily targets.");
  if (stats.calories > user.tdee * 1.2) warnings.push("Significant calorie surplus detected.");
  if (stats.protein < user.targetMacros.protein * 0.8) warnings.push("Inadequate protein intake for goal.");

  return (
    <div className="card animate-fade-in" style={{ 
      marginBottom: '2rem', 
      borderColor: 'var(--danger-color)', 
      borderLeft: '5px solid var(--danger-color)',
      background: 'var(--card-bg)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger-color)' }}>
          <User size={24} /> Advanced Trainer Dashboard
        </h3>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }} onClick={onContact}>
            <Mail size={14} style={{ marginRight: '0.4rem' }} /> Contact User
          </button>
          <button 
            className="btn btn-primary" 
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', background: 'var(--danger-color)' }}
            onClick={() => navigate('/onboarding')}
          >
            <Settings size={14} style={{ marginRight: '0.4rem' }} /> Adjust Goals
          </button>
        </div>
      </div>

      <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
        <div style={{ padding: '1rem', background: 'var(--bg-color)', borderRadius: '8px' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>CONSISTENCY</p>
          <h2 style={{ color: performanceScore > 80 ? 'var(--accent-color)' : 'var(--warning-color)' }}>{performanceScore}%</h2>
          <p style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>Last 7 days average</p>
        </div>
        <div style={{ padding: '1rem', background: 'var(--bg-color)', borderRadius: '8px' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>METRIC STATUS</p>
          <h2>{user.weight} <span style={{ fontSize: '1rem' }}>kg</span></h2>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>BMI: {user.bmi} ({user.bmi < 25 ? 'Healthy' : 'Overweight'})</p>
        </div>
        <div style={{ padding: '1rem', background: 'var(--bg-color)', borderRadius: '8px' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>ENERGY GAP</p>
          <h2 style={{ color: 'var(--primary-color)' }}>{Math.round(user.tdee - stats.calories)} <span style={{ fontSize: '1rem' }}>kcal</span></h2>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Remaining for today</p>
        </div>
      </div>

      <div className="grid grid-2" style={{ gap: '2rem' }}>
        <div>
          <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart3 size={18} /> Nutrition Adherence (Target vs Actual)
          </h4>
          <div style={{ height: '200px' }}>
            <Bar 
              data={adherenceData} 
              options={{ 
                maintainAspectRatio: false,
                scales: { y: { beginAtZero: true } }
              }} 
            />
          </div>
        </div>

        <div>
          <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={18} /> Health Flags & Warnings
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {warnings.length > 0 ? warnings.map((w, i) => (
              <div key={i} style={{ 
                padding: '0.75rem', borderRadius: '8px', 
                background: 'rgba(245, 158, 11, 0.1)', 
                color: 'var(--warning-color)',
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                fontSize: '0.875rem'
              }}>
                <Info size={16} /> {w}
              </div>
            )) : (
              <div style={{ 
                padding: '0.75rem', borderRadius: '8px', 
                background: 'rgba(16, 185, 129, 0.1)', 
                color: 'var(--accent-color)',
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                fontSize: '0.875rem'
              }}>
                <CheckCircle size={16} /> All metrics within healthy range.
              </div>
            )}
          </div>

          <h4 style={{ marginTop: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={18} /> Recent Activity Logs
          </h4>
          <div style={{ fontSize: '0.8125rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ padding: '0.5rem', background: 'var(--bg-color)', borderRadius: '6px' }}>
              <strong>Last Meal:</strong> {meals.length > 0 ? meals[meals.length-1].name : 'None'}
            </div>
            <div style={{ padding: '0.5rem', background: 'var(--bg-color)', borderRadius: '6px' }}>
              <strong>Last Workout:</strong> {workouts.length > 0 ? workouts[workouts.length-1].name : 'None'}
            </div>
            <div style={{ padding: '0.5rem', background: 'var(--bg-color)', borderRadius: '6px' }}>
              <strong>Goal Consistency:</strong> {performanceScore > 90 ? 'High' : performanceScore > 70 ? 'Moderate' : 'Low'}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
        <h4 style={{ marginBottom: '1rem' }}>Trainer Recommendations (Adaptive)</h4>
        <div className="grid grid-3" style={{ gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(37, 99, 235, 0.05)', borderRadius: '8px', fontSize: '0.8125rem' }}>
            <strong>Nutrition:</strong> {stats.protein < user.targetMacros.protein ? "Increase protein density in breakfast." : "Maintain current protein intake."}
          </div>
          <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '8px', fontSize: '0.8125rem' }}>
            <strong>Activity:</strong> {workouts.length === 0 ? "Prescribe 20min light cardio." : "Excellent workout consistency."}
          </div>
          <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '8px', fontSize: '0.8125rem' }}>
            <strong>Recovery:</strong> "Ensure 7-8 hours of sleep for optimal BMR."
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainerView;
