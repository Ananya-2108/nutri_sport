import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import WaterTracker from '../components/WaterTracker';
import { useAuth } from '../context/AuthContext';
import { db } from '../utils/localStorageDB';
import { Droplets, Info, AlertCircle } from 'lucide-react';

const Hydration = () => {
  const { user } = useAuth();
  const [intake, setIntake] = useState(0);

  useEffect(() => {
    if (user) {
      setIntake(db.getTodayHydration(user.email));
    }
  }, [user]);

  const handleUpdate = (newIntake) => {
    setIntake(newIntake);
    db.updateHydration(user.email, newIntake);
  };

  const getStatus = () => {
    if (intake < 4) return { text: "Dehydrated", color: "#ef4444", icon: <AlertCircle size={20} /> };
    if (intake < 8) return { text: "Getting There", color: "#f59e0b", icon: <Info size={20} /> };
    return { text: "Fully Hydrated", color: "#10b981", icon: <Droplets size={20} /> };
  };

  const status = getStatus();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)' }}>
      <Navbar />
      <main className="container animate-fade-in">
        <header style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Hydration Station</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Proper hydration is key to performance and recovery.</p>
        </header>

        <div className="grid grid-2">
          <WaterTracker intake={intake} onUpdate={handleUpdate} />
          
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ 
                display: 'inline-flex', padding: '1rem', 
                background: `${status.color}20`, color: status.color, 
                borderRadius: '50%', marginBottom: '1rem' 
              }}>
                {status.icon}
              </div>
              <h3 style={{ color: status.color }}>{status.text}</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                You've consumed {(intake * 0.25).toFixed(2)}L of water today.
              </p>
            </div>

            <div style={{ background: 'var(--bg-color)', padding: '1rem', borderRadius: '8px', borderLeft: `4px solid ${status.color}` }}>
              <h5 style={{ marginBottom: '0.5rem' }}>Did you know?</h5>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Drinking water can boost your metabolism by 24–30% over a period of 1–1.5 hours, helping you burn a few more calories.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Hydration;
