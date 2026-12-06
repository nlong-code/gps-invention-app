
/**
 * Name: Norma Long
 * Date: December 1, 2026
 * Assignment: Week 6 Assignment - Navigation
 * File: src/components/HistoryPage.tsx
 * Purpose: History page detailing key pioneers and chronological milestones of GPS.
 */

import React from 'react';
import type { Milestone } from '../types/gps';

const HistoryPage: React.FC = () => {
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
        'Intentional signal degradation for civilian users was switched off, improving everyday GPS accuracy.',
      keyFigure: 'U.S. Civilian GPS Policy',
    },
  ];

  return (
    <div className="container my-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">History & Pioneers of GPS</h1>
        <p className="text-secondary fs-5">
          Meet the people whose mathematics, research, and engineering helped
          make modern GPS possible.
        </p>
      </div>

      {/* GPS Pioneer Pictures */}
      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="card h-100 shadow border-0">
            <img
             src="/images/gladys-west.jpg"
              className="card-img-top"
              alt="Portrait of Dr. Gladys West"
              style={{
                height: '300px',
                objectFit: 'contain',
                backgroundColor: '#f1f3f5',
              }}
            />
            <div className="card-body text-center">
              <h3 className="card-title fw-bold">Dr. Gladys West</h3>
              <p className="text-primary fw-semibold">
                Mathematician and GPS Pioneer
              </p>
              <p className="card-text">
                Dr. West developed mathematical models of Earth's shape.
                Her calculations helped provide the foundation for accurate
                satellite positioning and modern GPS technology.
              </p>
              <a
                href="https://edu.lva.virginia.gov/changemakers/items/show/362"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-primary"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card h-100 shadow border-0">
            <img
              src="/images/bradford-parkinson.jpg"
              className="card-img-top"
              alt="Portrait of Dr. Bradford Parkinson"
              style={{
                height: '300px',
                objectFit: 'contain',
                backgroundColor: '#f1f3f5',
              }}
            />
            <div className="card-body text-center">
              <h3 className="card-title fw-bold">Dr. Bradford Parkinson</h3>
              <p className="text-primary fw-semibold">
                Architect of the GPS Program
              </p>
              <p className="card-text">
                Dr. Parkinson helped lead the development of the NAVSTAR GPS
                program in 1973. His leadership helped turn the satellite
                navigation concept into a working system.
              </p>
              <a
                href="https://www.gps.gov/member/brad-parkinson"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-primary"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* GPS Historical Timeline */}
      <h2 className="fw-bold mb-4 text-center">GPS Historical Timeline</h2>

      <div className="row g-4">
        {milestones.map((item: Milestone) => (
          <div className="col-12" key={item.id}>
            <div className="card shadow-sm border-start border-primary border-4">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center flex-wrap mb-2">
                  <h4 className="card-title fw-bold mb-0">
                    {item.title}
                  </h4>
                  <span className="badge bg-primary fs-6">
                    {item.year}
                  </span>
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
