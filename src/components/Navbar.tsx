/**
 * Name: Norma Long
 * Date: December 1, 2026
 * Assignment: Week 6 Assignment - Navigation
 * File: src/components/Navbar.tsx
 * Purpose: Top navigation bar component using React Router NavLink for client-side page switching.
 */

import React from 'react';
import { NavLink } from 'react-router-dom';

/**
 * Renders the responsive Bootstrap 5 navigation bar.
 * Input: None
 * Output: JSX navigation header with active route highlighting.
 */
const Navbar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          🛰️ GPS Invention Hub
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }: { isActive: boolean }) =>
                  isActive ? 'nav-link active fw-semibold' : 'nav-link'
                }
              >
                Overview
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/history"
                className={({ isActive }: { isActive: boolean }) =>
                  isActive ? 'nav-link active fw-semibold' : 'nav-link'
                }
              >
                History & Pioneers
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/how-it-works"
                className={({ isActive }: { isActive: boolean }) =>
                  isActive ? 'nav-link active fw-semibold' : 'nav-link'
                }
              >
                How GPS Works
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;