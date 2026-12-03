/**
 * Name: Norma Long
 * Date: December 1, 2026
 * Assignment: Week 6 Assignment - Navigation
 * File: src/components/HistoryPage.tsx
 * Purpose: History page (Page 2) detailing key pioneers and chronological milestones of GPS.
 */

import React from 'react';
import type { Milestone } from '../types/gps';

/**
 * Renders the History & Pioneers page.
 * Input: None
 * Output: Chronological milestone cards rendered from a strongly typed array.
 */
const HistoryPage: React.FC = () => {
  // Typed array containing historical milestones in the invention of GPS
  const milestones: Milestone[] = [
    {
      id: 1,
      year: '1957',
      title: 'Sputnik & Doppler Shift Discovery',
      description:
        'Physicists William Guier and George Weiffenbach discovered they could pinpoint Sputnik’s orbit by measuring the Doppler shift of its radio signals—proving satellites could be tracked from Earth and vice versa.',
      keyFigure: 'William Guier & George Weiffenbach',
    },
    {
      id: 2,
      year: '1960s–1970s',
      title: 'Geoid Modeling & Mathematical Foundations',
      description:
        'Mathematician Dr. Gladys West programmed an IBM 7030 Stretch computer to model the exact shape of the Earth (the geoid), creating the mathematical baseline required for accurate satellite positioning.',
      keyFigure: 'Dr. Gladys West',
    },
    {
      id: 3,
      year: '1973',
      title: 'Launch of the NAVSTAR GPS Program',
      description:
        'Dr. Bradford Parkinson and Roger L. Easton synthesized earlier Navy and Air Force navigation systems into the unified NAVSTAR Global Positioning System.',
      keyFigure: 'Dr. Bradford Parkinson & Roger L. Easton',
    },
    {
      id: 4,
      year: '1978–1993',
      title: 'Full 24-Satellite Constellation Deployed',
      description:
        'Following the first Block I satellite launch in 1978, the full constellation of 24 operational satellites achieved Initial Operational Capability in December 1993.',
      keyFigure: 'U.S. Department of Defense',
    },
    {
      id: 5,
      year: 'May 2, 2000',
      title: 'End of Selective Availability',
      description:
        'Intentional signal degradation for civilian users was switched off, instantly improving everyday GPS accuracy from ~100 meters down to roughly 5–10 meters.',
      keyFigure: 'U.S. Civilian GPS Policy',
    },
  ];

  return (
    <div className="container my-5">
      <div className="mb-4">
        <h1 className="fw-bold">History & Pioneers of GPS</h1>
        <p className="text-secondary fs-5">
          How mathematical breakthroughs and satellite engineering turned radio timing into global navigation.
        </p>
      </div>

      <div className="row g-4">
        {milestones.map((item: Milestone) => (
          <div className="col-12" key={item.id}>
            <div className="card shadow-sm border-start border-primary border-4">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center flex-wrap mb-2">
                  <h4 className="card-title fw-bold mb-0">{item.title}</h4>
                  <span className="badge bg-primary fs-6">{item.year}</span>
                </div>
                <p className="card-text mt-2">{item.description}</p>
                <p className="card-subtitle text-muted small">
                  <strong>Key Contributor(s):</strong> {item.keyFigure}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryPage;