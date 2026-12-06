
import { useState } from 'react';

function HowItWorksPage() {
  const [distance, setDistance] = useState('20200');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState('');

  const questions = [
    {
      question: 'What does GPS stand for?',
      answers: [
        'Global Positioning System',
        'General Positioning Service',
        'Geographic Public Signal',
        'Global Personal Satellite',
      ],
      correct: 'Global Positioning System',
      explanation: 'GPS stands for Global Positioning System.',
    },
    {
      question: 'How many satellites are typically needed for a 3D GPS position?',
      answers: ['One', 'Two', 'Three', 'Four'],
      correct: 'Four',
      explanation: 'A receiver typically uses at least four satellites to calculate its 3D position and correct its clock.',
    },
    {
      question: 'What type of signals do GPS satellites send?',
      answers: ['Sound waves', 'Radio signals', 'Water waves', 'Light beams'],
      correct: 'Radio signals',
      explanation: 'GPS satellites send radio signals containing location and timing information.',
    },
    {
      question: 'What is trilateration?',
      answers: [
        'Taking photographs',
        'Measuring temperature',
        'Finding a location using distances from satellites',
        'Predicting the weather',
      ],
      correct: 'Finding a location using distances from satellites',
      explanation: 'Trilateration uses distance measurements from several satellites to determine a receiver’s location.',
    },
  ];

  const [questionNumber, setQuestionNumber] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const calculateTime = () => {
    const kilometers = Number(distance);

    if (!distance || !Number.isFinite(kilometers) || kilometers <= 0) {
      setError('Please enter a distance greater than zero.');
      setResult(null);
      return;
    }

    const speedOfLight = 299792.458;
    const milliseconds = (kilometers / speedOfLight) * 1000;

    setResult(milliseconds);
    setError('');
  };

  const selectAnswer = (selected: string) => {
    if (answer !== null) return;

    setAnswer(selected);

    if (selected === questions[questionNumber].correct) {
      setScore((previous) => previous + 1);
    }
  };

  const nextQuestion = () => {
    if (questionNumber < questions.length - 1) {
      setQuestionNumber((previous) => previous + 1);
      setAnswer(null);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setQuestionNumber(0);
    setScore(0);
    setAnswer(null);
    setFinished(false);
  };

  const currentQuestion = questions[questionNumber];

  return (
    <main className="container py-5">
      <section className="text-center mb-5">
        <span className="badge bg-primary rounded-pill px-3 py-2">
          GPS TECHNOLOGY
        </span>
        <h1 className="display-4 fw-bold text-primary mt-3">
          How GPS Works
        </h1>
        <p className="lead text-secondary mx-auto" style={{ maxWidth: '750px' }}>
          Have you ever wondered how your phone knows exactly where you are?
          GPS uses satellites orbiting Earth to help calculate your location.
          Let's explore how it works!
        </p>
      </section>

      <section className="card border-0 shadow-lg rounded-4 mb-5">
        <div className="card-body p-4 text-center">
          <h2 className="fw-bold mb-3">GPS Satellites and Earth</h2>
          <p className="text-secondary">
            Satellites send signals from space to GPS receivers on Earth.
          </p>

          <svg
            viewBox="0 0 600 320"
            role="img"
            aria-label="GPS satellites sending signals to Earth"
            style={{ width: '100%', maxWidth: '600px', height: 'auto' }}
          >
            <defs>
              <linearGradient id="earthColor" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#48c6ef" />
                <stop offset="100%" stopColor="#1768ac" />
              </linearGradient>
            </defs>

            <rect width="600" height="320" rx="20" fill="#071b3a" />

            {Array.from({ length: 35 }).map((_, i) => (
              <circle
                key={i}
                cx={(i * 83 + 29) % 590}
                cy={(i * 47 + 15) % 300}
                r="1.5"
                fill="white"
              />
            ))}

            <circle cx="300" cy="220" r="75" fill="url(#earthColor)" />
            <path d="M255 185 L285 165 L305 190 L290 215 L260 210 Z" fill="#57c785" />
            <path d="M320 190 L350 185 L365 215 L340 235 L315 220 Z" fill="#57c785" />

            <g transform="translate(130 75)">
              <rect x="-20" y="-10" width="40" height="20" fill="#facc15" />
              <rect x="-45" y="-18" width="20" height="36" fill="#4387dc" />
              <rect x="25" y="-18" width="20" height="36" fill="#4387dc" />
              <circle cy="-20" r="5" fill="white" />
            </g>

            <g transform="translate(470 90)">
              <rect x="-20" y="-10" width="40" height="20" fill="#facc15" />
              <rect x="-45" y="-18" width="20" height="36" fill="#4387dc" />
              <rect x="25" y="-18" width="20" height="36" fill="#4387dc" />
              <circle cy="-20" r="5" fill="white" />
            </g>

            <g transform="translate(300 35)">
              <rect x="-20" y="-10" width="40" height="20" fill="#facc15" />
              <rect x="-45" y="-18" width="20" height="36" fill="#4387dc" />
              <rect x="25" y="-18" width="20" height="36" fill="#4387dc" />
              <circle cy="-20" r="5" fill="white" />
            </g>

            <path d="M130 100 L270 190 M470 115 L340 190 M300 70 L300 145"
              stroke="#facc15" strokeWidth="3" strokeDasharray="7 6" fill="none" />

            <g transform="translate(500 245)">
              <rect x="-10" y="0" width="20" height="38" rx="5" fill="white" />
              <rect x="-6" y="5" width="12" height="24" fill="#1768ac" />
            </g>

            <text x="130" y="125" fill="white" fontSize="13" textAnchor="middle">Satellite</text>
            <text x="470" y="140" fill="white" fontSize="13" textAnchor="middle">Satellite</text>
            <text x="300" y="15" fill="white" fontSize="13" textAnchor="middle">Satellite</text>
            <text x="300" y="310" fill="white" fontSize="14" textAnchor="middle">Earth</text>
            <text x="500" y="295" fill="white" fontSize="12" textAnchor="middle">GPS Receiver</text>
          </svg>

          <p className="small text-secondary mt-3">
            GPS satellites send radio signals to receivers on Earth.
          </p>
        </div>
      </section>

      <section className="mb-5">
        <h2 className="fw-bold text-center mb-4">The Three Steps of GPS</h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 text-center">
              <div className="display-3 mb-3">🛰️</div>
              <h3 className="h5 fw-bold text-primary">1. Satellites Send Signals</h3>
              <p className="text-secondary mb-0">
                GPS satellites orbit Earth and send radio signals containing
                their location and the time the signal was sent.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 text-center">
              <div className="display-3 mb-3">📱</div>
              <h3 className="h5 fw-bold text-primary">2. Your Device Receives Signals</h3>
              <p className="text-secondary mb-0">
                Your phone or GPS receiver picks up signals and measures
                how long they took to arrive.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 text-center">
              <div className="display-3 mb-3">📍</div>
              <h3 className="h5 fw-bold text-primary">3. Your Location Is Calculated</h3>
              <p className="text-secondary mb-0">
                The receiver uses distances from several satellites to
                calculate your location through trilateration.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="card border-0 shadow-lg rounded-4 mb-5">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="display-5">⏱️</div>
            <h2 className="fw-bold text-primary mt-2">
              GPS Signal Travel-Time Calculator
            </h2>
            <p className="text-secondary">
              Enter a distance to estimate how long a GPS signal takes to travel.
            </p>
          </div>

          <div className="mx-auto" style={{ maxWidth: '650px' }}>
            <label htmlFor="distance" className="form-label fw-semibold">
              Distance in kilometers
            </label>

            <input
              id="distance"
              type="number"
              min="0.01"
              step="any"
              className="form-control form-control-lg mb-3"
              value={distance}
              onChange={(event) => setDistance(event.target.value)}
            />

            <button
              type="button"
              className="btn btn-outline-primary mb-3"
              onClick={() => {
                setDistance('20200');
                setResult(null);
                setError('');
              }}
            >
              Use Typical GPS Satellite Distance
            </button>

            <button
              type="button"
              className="btn btn-primary btn-lg w-100"
              onClick={calculateTime}
            >
              Calculate Signal Travel Time
            </button>

            {error && <div className="alert alert-danger mt-3">{error}</div>}

            {result !== null && (
              <div className="alert alert-success text-center mt-4">
                <h3 className="h5 fw-bold">Your Result</h3>
                <p className="display-6 fw-bold mb-1">
                  {result.toFixed(3)} milliseconds
                </p>
                <p className="mb-0">
                  Estimated signal travel time based on the speed of light.
                </p>
              </div>
            )}

            <p className="small text-secondary mt-3">
              The calculation uses the speed of light, approximately
              299,792.458 kilometers per second. Actual GPS positioning
              involves additional timing corrections.
            </p>
          </div>
        </div>
      </section>

      <section className="card border-0 shadow-lg rounded-4 mb-5">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="display-5">🧠</div>
            <h2 className="fw-bold text-primary mt-2">Test Your GPS Knowledge</h2>
            <p className="text-secondary">
              Answer these four questions to see what you learned.
            </p>
          </div>

          {!finished ? (
            <div className="mx-auto" style={{ maxWidth: '700px' }}>
              <div className="d-flex justify-content-between mb-2">
                <strong>Question {questionNumber + 1} of {questions.length}</strong>
                <strong className="text-primary">Score: {score}</strong>
              </div>

              <div className="progress mb-4">
                <div
                  className="progress-bar"
                  style={{
                    width: `${((questionNumber + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>

              <h3 className="h5 fw-bold mb-4">{currentQuestion.question}</h3>

              <div className="d-grid gap-2">
                {currentQuestion.answers.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    className={`btn text-start p-3 ${
                      answer === null
                        ? 'btn-outline-primary'
                        : choice === currentQuestion.correct
                          ? 'btn-success'
                          : choice === answer
                            ? 'btn-danger'
                            : 'btn-outline-secondary'
                    }`}
                    onClick={() => selectAnswer(choice)}
                    disabled={answer !== null}
                  >
                    {choice}
                  </button>
                ))}
              </div>

              {answer !== null && (
                <div className="alert alert-info mt-4">
                  <strong>
                    {answer === currentQuestion.correct ? 'Correct!' : 'Not quite!'}
                  </strong>
                  <p className="mb-0 mt-1">{currentQuestion.explanation}</p>
                </div>
              )}

              {answer !== null && (
                <button
                  type="button"
                  className="btn btn-primary btn-lg w-100 mt-3"
                  onClick={nextQuestion}
                >
                  {questionNumber === questions.length - 1
                    ? 'See My Results'
                    : 'Next Question'}
                </button>
              )}
            </div>
          ) : (
            <div className="text-center py-3">
              <div className="display-2">🏆</div>
              <h3 className="fw-bold mt-3">Quiz Completed!</h3>
              <p className="lead">
                You scored {score} out of {questions.length}.
              </p>
              <p className="text-secondary">
                {score === questions.length
                  ? 'Excellent work! You answered every question correctly.'
                  : 'Good effort! Review the page and try again.'}
              </p>
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={restartQuiz}
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="text-center py-4">
        <h2 className="fw-bold text-primary">Why GPS Matters</h2>
        <p className="text-secondary mx-auto" style={{ maxWidth: '750px' }}>
          GPS is used every day for driving directions, aviation, emergency
          response, shipping, farming, and many other activities. It has changed
          the way people travel, work, and communicate.
        </p>
        <div className="display-4 mt-3">🌎 📍 🛰️</div>
      </section>
    </main>
  );
}

export default HowItWorksPage;
