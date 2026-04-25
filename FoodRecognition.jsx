import React from 'react';
import Navbar from '../components/Navbar';
import MockAIRecognition from '../components/MockAIRecognition';
import { useAuth } from '../context/AuthContext';
import { db } from '../utils/localStorageDB';
import { useNavigate } from 'react-router-dom';
import { Sparkles, History } from 'lucide-react';

const FoodRecognition = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleDetection = (food) => {
    db.addMeal({
      ...food,
      userId: user.email,
      type: 'AI Detected'
    });
    alert(`${food.name} added to your logs!`);
    navigate('/meals');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)' }}>
      <Navbar />
      <main className="container animate-fade-in">
        <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>
              <Sparkles size={24} style={{ marginRight: '0.5rem', color: 'var(--primary-color)' }} />
              AI Food Recognition
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>Identify nutritional content using advanced computer vision.</p>
          </div>
          <button className="btn btn-outline" onClick={() => navigate('/meals')}>
            <History size={18} style={{ marginRight: '0.5rem' }} /> View History
          </button>
        </header>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <MockAIRecognition onDetect={handleDetection} />
          
          <div className="card" style={{ marginTop: '2rem' }}>
            <h4>How it works</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div>
                <p style={{ fontWeight: 'bold', color: 'var(--primary-color)', fontSize: '1.25rem' }}>01</p>
                <p style={{ fontSize: '0.875rem' }}>Upload a clear photo of your meal.</p>
              </div>
              <div>
                <p style={{ fontWeight: 'bold', color: 'var(--primary-color)', fontSize: '1.25rem' }}>02</p>
                <p style={{ fontSize: '0.875rem' }}>Our AI analyzes volume and ingredients.</p>
              </div>
              <div>
                <p style={{ fontWeight: 'bold', color: 'var(--primary-color)', fontSize: '1.25rem' }}>03</p>
                <p style={{ fontSize: '0.875rem' }}>Nutrition data is automatically calculated.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FoodRecognition;
