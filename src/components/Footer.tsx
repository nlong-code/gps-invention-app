/**
 * Name: Norma Long
 * Date: December 1, 2026
 * Assignment: Week 6 Assignment - Navigation
 * File: src/components/Footer.tsx
 * Purpose: Reusable footer component displayed at the bottom of every page.
 */

import React from 'react';

/**
 * Renders the application footer.
 * Input: None
 * Output: Styled Bootstrap footer element.
 */
const Footer: React.FC = () => {
  // Stores the current calendar year for copyright display
  const currentYear: number = 2026;

  return (
    <footer className="bg-dark text-white text-center py-3 mt-5">
      <div className="container">
        <p className="mb-1 fw-semibold">
          The Global Positioning System (GPS) — React & TypeScript Navigation Project
        </p>
        <small className="text-secondary">
          Created by Norma Long | Week 6 Assignment - Navigation | &copy; {currentYear}
        </small>
      </div>
    </footer>
  );
};

export default Footer;