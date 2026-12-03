/**
 * Name: Norma Long
 * Date: December 1, 2026
 * Assignment: Week 6 Assignment - Navigation
 * File: src/types/gps.ts
 * Purpose: Defines TypeScript interfaces used across components to enforce type safety.
 */

/** Represents a single historical milestone in GPS development */
export interface Milestone {
  id: number;
  year: string;
  title: string;
  description: string;
  keyFigure: string;
}

/** Props passed into the reusable TriviaCard component */
export interface TriviaCardProps {
  factTitle: string;
  factDetail: string;
  badgeText: string;
}

/** Return object structure for the GPS signal travel-time calculator function */
export interface SignalCalculationResult {
  distanceKm: number;
  travelTimeMilliseconds: number;
  statusMessage: string;
}