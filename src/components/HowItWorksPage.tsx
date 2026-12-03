/**
 * Name: Norma Long
 * Date: December 1, 2026
 * Assignment: Week 6 Assignment - Navigation
 * File: src/components/HowItWorksPage.tsx
 * Purpose: Technical explanation page (Page 3) featuring an interactive TypeScript signal travel-time function.
 */

import React, { useState } from 'react';
import type { SignalCalculationResult } from '../types/gps';

/**
 * Calculates how many milliseconds a GPS radio signal takes to travel from a satellite to a receiver.
 * Control Structure: Validates that the input distance is greater than zero before dividing by the speed of light.
 * Input: distanceKm (number) - Distance between satellite and receiver in kilometers (standard orbit ~20,200 km).
 * Output: SignalCalculationResult - Object containing rounded distance, travel time in milliseconds, and status text.
 */
export function calculateSignalTravelTime(distanceKm: number): SignalCalculationResult {
  // Speed of light in kilometers per second (constant physical speed of GPS radio waves)
  const speedOfLightKmPerSec: number = 299792.458;

  // Input validation control structure to prevent zero or negative distances
  if (distanceKm <= 0 || Number.isNaN(distanceKm)) {
    return {
      distanceKm: 0,
      travelTimeMilliseconds: 0,
      statusMessage: 'Please enter a valid positive distance in kilometers.',
    };
  }

  // Convert travel time from seconds to milliseconds (1 second = 1,000 milliseconds)
  const timeInSeconds: number = distanceKm / speedOfLightKmPerSec;
  const timeInMilliseconds: number = Number((timeInSeconds * 1000).toFixed(2));

  return {
    distanceKm,
    travelTimeMilliseconds: timeInMilliseconds,
    statusMessage: `A GPS signal traveling ${distanceKm.toLocaleString()} km reaches your receiver in ${timeInMilliseconds} ms.`,
  };
}

/**
 * Renders the How GPS Works page with interactive TypeScript calculation controls.
 * Input: None
 * Output: Trilateration guide and live signal travel-time calculator.
 */
const HowItWorksPage: React.FC = () => {
  // State variable storing the user's selected satellite distance in kilometers
  const [distanceInput, setDistanceInput] = useState<number>(20200);

  // State variable storing the structured calculation output
  const [result, setResult] = useState<SignalCalculationResult>(() =>
    calculateSignalTravelTime(20200)
  );

  /**
   * Event handler triggered when the user submits the distance form.
   * Input: event (React.FormEvent<HTMLFormElement>)
   * Output: Updates component state with the new SignalCalculationResult.
   */
  const handleCalculate = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const updatedResult: SignalCalculationResult = calculateSignalTravelTime(distanceInput);
    setResult(updatedResult);
  };

  return (
    <div className="container my-5">
      <h1 className="fw-bold mb-3">How GPS Works: Trilateration & Timing</h1>
      <p className="fs-5 text-secondary mb-4">
        GPS receivers determine your exact position by measuring how long radio signals take to
        arrive from at least four satellites simultaneously.
      </p>

      <div className="row g-4">
        {/* Explanation Column */}
        <div className="col-lg-6">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h4 className="card-title fw-bold">3-Step Positioning Process</h4>
              <ol className="list-group list-group-numbered list-group-flush mt-3">
                <li className="list-group-item">
                  <strong>Satellite Broadcast:</strong> Each satellite continuously transmits its
                  exact orbital location and the precise atomic timestamp when the signal left.
                </li>
                <li className="list-group-item">
                  <strong>Time-of-Flight Calculation:</strong> Your phone or vehicle navigation unit
                  compares the arrival time against the broadcast timestamp and multiplies by the
                  speed of light.
                </li>
                <li className="list-group-item">
                  <strong>3D Trilateration:</strong> Intersecting distance spheres from three
                  satellites narrow down latitude, longitude, and altitude, while a fourth
                  satellite synchronizes clock accuracy.
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* Interactive TypeScript Function Column */}
        <div className="col-lg-6">
          <div className="card h-100 shadow-sm border-primary">
            <div className="card-header bg-primary text-white fw-bold">
              Interactive GPS Signal Travel-Time Calculator (TypeScript)
            </div>
            <div className="card-body">
              <p className="text-muted">
                Test how fast radio signals travel from orbit to your GPS receiver. Standard GPS
                satellites orbit at <strong>20,200 km</strong> (overhead) up to{' '}
                <strong>25,800 km</strong> (near the horizon).
              </p>

              <form onSubmit={handleCalculate} className="mb-3">
                <label htmlFor="distanceKmInput" className="form-label fw-semibold">
                  Satellite-to-Receiver Distance (km):
                </label>
                <div className="input-group">
                  <input
                    id="distanceKmInput"
                    type="number"
                    className="form-control"
                    value={distanceInput}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setDistanceInput(Number(e.target.value))
                    }
                    min={1}
                    max={50000}
                    required
                  />
                  <button type="submit" className="btn btn-primary">
                    Calculate Time
                  </button>
                </div>
              </form>

              {/* Quick Preset Buttons for Easy Testing */}
              <div className="d-flex gap-2 flex-wrap mb-3">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => {
                    setDistanceInput(20200);
                    setResult(calculateSignalTravelTime(20200));
                  }}
                >
                  Overhead Orbit (20,200 km)
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => {
                    setDistanceInput(25800);
                    setResult(calculateSignalTravelTime(25800));
                  }}
                >
                  Horizon Angle (25,800 km)
                </button>
              </div>

              {/* Calculation Output Display */}
              <div
                className={`alert ${
                  result.travelTimeMilliseconds > 0 ? 'alert-success' : 'alert-warning'
                } mb-0`}
                role="alert"
              >
                <strong>Result:</strong> {result.statusMessage}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksPage;