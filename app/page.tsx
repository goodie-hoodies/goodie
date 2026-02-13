'use client';

import { useState, useEffect } from 'react';
import '../styles/valentine.css';

export default function ValentinePage() {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [validated, setValidated] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [orderInput, setOrderInput] = useState('');

  const CORRECT_ORDER_ID = '130307';

  useEffect(() => {
    const saved = localStorage.getItem('valentine-screen');
    const savedValidation = localStorage.getItem('valentine-validated');
    if (saved && savedValidation === 'true') {
      setCurrentScreen(parseInt(saved));
      setValidated(true);
    }
  }, []);

  const handleValidation = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderInput.trim() === CORRECT_ORDER_ID) {
      setValidated(true);
      setErrorMessage('');
      localStorage.setItem('valentine-validated', 'true');
      localStorage.setItem('valentine-screen', '2');
      setCurrentScreen(2);
    } else {
      setErrorMessage('Invalid order ID. Please check your email and try again.');
    }
  };

  const nextScreen = () => {
    if (currentScreen < 6) {
      const newScreen = currentScreen + 1;
      setCurrentScreen(newScreen);
      localStorage.setItem('valentine-screen', newScreen.toString());
    }
  };

  const previousScreen = () => {
    if (currentScreen > 2) {
      const newScreen = currentScreen - 1;
      setCurrentScreen(newScreen);
      localStorage.setItem('valentine-screen', newScreen.toString());
    }
  };

  const resetExperience = () => {
    setCurrentScreen(1);
    setValidated(false);
    setOrderInput('');
    localStorage.removeItem('valentine-validated');
    localStorage.removeItem('valentine-screen');
  };

  if (!validated) {
    return (
      <div className="valentine-container">
        <section className="screen screen-1 active">
          <div className="screen-content">
            <h1 className="main-title">A Special Message</h1>
            <p className="subtitle">Enter your order ID to begin</p>

            <form onSubmit={handleValidation} className="validation-form">
              <div className="form-group">
                <input
                  type="text"
                  value={orderInput}
                  onChange={(e) => setOrderInput(e.target.value)}
                  className="order-input"
                  placeholder="Enter order ID"
                  autoComplete="off"
                />
                <button type="submit" className="btn btn-primary">
                  Unlock
                </button>
              </div>
              {errorMessage && (
                <div className="validation-message error">{errorMessage}</div>
              )}
            </form>

            <p className="hint-text">Check your order confirmation email for the ID</p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="valentine-container">
      {/* Screen 2: Welcome */}
      {currentScreen === 2 && (
        <section className="screen screen-2 active">
          <div className="screen-content">
            <h2 className="screen-title">Happy Valentine's Day</h2>
            <p className="screen-text">
              I have something special prepared just for you...
            </p>

            <div className="media-container">
              <img
                src="/assets/pink-roses-bouquet.gif"
                alt="Pink roses bouquet"
                className="media-image"
              />
            </div>

            <div className="button-group">
              <button className="btn btn-secondary" onClick={previousScreen}>
                Back
              </button>
              <button className="btn btn-primary" onClick={nextScreen}>
                Continue
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Screen 3: Love Message */}
      {currentScreen === 3 && (
        <section className="screen screen-3 active">
          <div className="screen-content">
            <h2 className="screen-title">A Message for You</h2>
            <p className="screen-text">
              Every moment with you is a treasure. Your smile brightens my
              darkest days, and your love has transformed my life in ways I
              never imagined possible.
            </p>
            <p className="screen-text">
              You are my greatest blessing, my favorite adventure, and my
              forever home.
            </p>

            <div className="button-group">
              <button className="btn btn-secondary" onClick={previousScreen}>
                Back
              </button>
              <button className="btn btn-primary" onClick={nextScreen}>
                Next
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Screen 4: Promise */}
      {currentScreen === 4 && (
        <section className="screen screen-4 active">
          <div className="screen-content">
            <h2 className="screen-title">My Promise to You</h2>
            <p className="screen-text">
              I promise to love you with all my heart, to support your dreams,
              and to build a beautiful life together. Through every season,
              you'll always be my first choice.
            </p>

            <div className="promise-list">
              <div className="promise-item">
                <span className="promise-icon">💝</span>
                <p>To cherish every moment</p>
              </div>
              <div className="promise-item">
                <span className="promise-icon">🌹</span>
                <p>To stand by your side</p>
              </div>
              <div className="promise-item">
                <span className="promise-icon">💕</span>
                <p>To love you endlessly</p>
              </div>
            </div>

            <div className="button-group">
              <button className="btn btn-secondary" onClick={previousScreen}>
                Back
              </button>
              <button className="btn btn-primary" onClick={nextScreen}>
                Continue
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Screen 5: Curtain Opening */}
      {currentScreen === 5 && (
        <section className="screen screen-5 active">
          <div className="screen-content">
            <h2 className="screen-title">The Grand Reveal</h2>
            <p className="screen-text">Get ready for something special...</p>

            <div className="curtain-container">
              <div className="curtain curtain-left"></div>
              <div className="curtain curtain-right"></div>
              <img
                src="/assets/curtain-opening.gif"
                alt="Curtains opening"
                className="curtain-gif"
              />
            </div>

            <div className="button-group">
              <button className="btn btn-secondary" onClick={previousScreen}>
                Back
              </button>
              <button className="btn btn-primary" onClick={nextScreen}>
                Reveal
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Screen 6: Video Reveal */}
      {currentScreen === 6 && (
        <section className="screen screen-6 active">
          <div className="screen-content">
            <h2 className="screen-title">Just for You</h2>

            <div className="video-container">
              <video id="surprise-video" controls>
                <source src="/assets/Nishchay.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <p className="video-note">A special message just for you</p>
            </div>

            <div className="button-group">
              <button className="btn btn-secondary" onClick={previousScreen}>
                Back
              </button>
              <button className="btn btn-primary" onClick={resetExperience}>
                Start Over
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Progress Indicator */}
      <div className="progress-indicator">
        <span
          className={`progress-dot ${validated && currentScreen >= 1 ? 'active' : ''}`}
        ></span>
        <span
          className={`progress-dot ${currentScreen >= 2 ? 'active' : ''}`}
        ></span>
        <span
          className={`progress-dot ${currentScreen >= 3 ? 'active' : ''}`}
        ></span>
        <span
          className={`progress-dot ${currentScreen >= 4 ? 'active' : ''}`}
        ></span>
        <span
          className={`progress-dot ${currentScreen >= 5 ? 'active' : ''}`}
        ></span>
        <span
          className={`progress-dot ${currentScreen >= 6 ? 'active' : ''}`}
        ></span>
      </div>
    </div>
  );
}
