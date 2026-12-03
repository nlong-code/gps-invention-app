/**
 * Name: Norma Long
 * Date: December 1, 2026
 * Assignment: Week 6 Assignment - Navigation
 * File: src/components/TriviaCard.tsx
 * Purpose: Reusable UI card component for presenting structured GPS facts.
 */

import React from 'react';
import type { TriviaCardProps } from '../types/gps';

/**
 * Renders a Bootstrap card displaying a single GPS trivia fact.
 * Input: props (TriviaCardProps) - contains factTitle, factDetail, and badgeText.
 * Output: JSX card element.
 */
const TriviaCard: React.FC<TriviaCardProps> = ({ factTitle, factDetail, badgeText }) => {
  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="card-body">
        <span className="badge bg-info text-dark mb-2">{badgeText}</span>
        <h5 className="card-title fw-bold">{factTitle}</h5>
        <p className="card-text text-muted">{factDetail}</p>
      </div>
    </div>
  );
};

export default TriviaCard;