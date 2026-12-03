/**
 * Name: Norma Long
 * Date: December 1, 2026
 * Assignment: Week 6 Assignment - Navigation
 * File: src/components/HomePage.tsx
 * Purpose: Landing page (Page 1) introducing the Global Positioning System and its impact.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import TriviaCard from './TriviaCard';

/**
 * Renders the Home/Overview page.
 * Input: None
 * Output: Hero banner, overview summary, and three TriviaCard components.
 */
const HomePage: React.FC = () => {
  return (
    <div className="container my-5">
      {/* Hero Section */}
      <div className="p-5 mb-4 bg-white rounded-3 shadow-sm border">
        <div className="container-fluid py-2">
          <span className="badge bg-primary mb-2">Featured Invention</span>
          <h1 className="display-5 fw-bold">The Global Positioning System (GPS)</h1>
          <p className="col-md-9 fs-5 text-secondary mt-3">
            Originally developed by the U.S. Department of Defense for military navigation,
            GPS transformed modern life—powering turn-by-turn highway routing, commercial
            trucking logistics, aviation, emergency response, and precision agriculture.
          </p>
          <div className="d-flex gap-2 mt-4">
            <Link to="/history" className="btn btn-primary btn-lg">
              Explore History &rarr;
            </Link>
            <Link to="/how-it-works" className="btn btn-outline-primary btn-lg">
              Try Signal Calculator
            </Link>
          </div>
        </div>
      </div>

      {/* Key Highlights Grid */}
      <h2 className="h4 fw-bold mb-3">Why GPS Changed the World</h2>
      <div className="row g-4">
        <div className="col-md-4">
          <TriviaCard
            badgeText="Global Coverage"
            factTitle="24+ Orbiting Satellites"
            factDetail="A constellation of satellites orbits Earth at roughly 20,200 km (12,550 miles), ensuring at least four satellites are visible from almost anywhere on the planet."
          />
        </div>
        <div className="col-md-4">
          <TriviaCard
            badgeText="Atomic Precision"
            factTitle="Nanosecond Timekeeping"
            factDetail="Each GPS satellite carries onboard atomic clocks accurate to within a few billionths of a second to prevent positioning drift."
          />
        </div>
        <div className="col-md-4">
          <TriviaCard
            badgeText="Civilian Access"
            factTitle="Free Global Utility"
            factDetail="Opened for civilian use in the 1980s and upgraded in 2000 when Selective Availability was turned off, boosting consumer accuracy tenfold."
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;