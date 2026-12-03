/**
 * Name: Norma Long
 * Date: December 1, 2026
 * Assignment: Week 6 Assignment - Navigation
 * File: src/App.tsx
 * Purpose: Root application component configuring React Router navigation across three pages.
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import HistoryPage from './components/HistoryPage';
import HowItWorksPage from './components/HowItWorksPage';

/**
 * Main App component wrapping the shared Navbar, routed page views, and Footer.
 * Input: None
 * Output: Complete multi-page React application.
 */
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        {/* Persistent Navigation Bar */}
        <Navbar />

        {/* Dynamic Page Content Controlled by React Router */}
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
          </Routes>
        </main>

        {/* Persistent Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;