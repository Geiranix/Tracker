import React from 'react';
import './global.css'

const WelcomeSection = () => {
  return (
    <section className="welcome-section">
      <h1 className="title">Welcome to GymTracker</h1>
      <p className="subtitle">
        Your personal fitness companion for tracking workout progress
      </p>

      <div className="features">
        <div className="feature-card">
          <h3 className="feature-title">Track Progress</h3>
          <p className="feature-text">
            Monitor your weight lifting progress across different workout days
          </p>
        </div>

        <div className="feature-card">
          <h3 className="feature-title">Visual Analytics</h3>
          <p className="feature-text">
            See your improvements with charts and progress indicators
          </p>
        </div>

        <div className="feature-card">
          <h3 className="feature-title">Session History</h3>
          <p className="feature-text">
            Review and edit your previous workout sessions
          </p>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
