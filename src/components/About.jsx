import React from 'react'
import './About.css'

export default function About() {
  return (
    <section className="about-modern" id="about">
      
      <div className="about-modern__header">
        <h2 className="about-modern__title">
          Expert-led. <span className="text-gradient">Deeply Personal.</span>
        </h2>
        <p className="about-modern__subtitle">
          At MedSpa, we combine advanced science with a calm, professional environment to help you achieve results that look natural and feel right.
        </p>
      </div>

      <div className="bento-grid">
        {/* Card 1: Main Focus */}
        <div className="bento-card bento-card--large">
          <div className="bento-card__content">
            <div className="bento-icon">✨</div>
            <div>
              <h3>Advanced Treatments</h3>
              <p>State-of-the-art cosmetic procedures tailored to your unique anatomy and personal aesthetic goals.</p>
            </div>
          </div>
        </div>
        
        {/* Card 2: Expertise */}
        <div className="bento-card">
          <div className="bento-card__content">
            <div className="bento-icon">⚕️</div>
            <div>
              <h3>Trusted Expertise</h3>
              <p>Decades of surgical mastery you can confidently rely on.</p>
            </div>
          </div>
        </div>

        {/* Card 3: Environment */}
        <div className="bento-card">
          <div className="bento-card__content">
            <div className="bento-icon">🌿</div>
            <div>
              <h3>Calm Sanctuary</h3>
              <p>A professional environment designed for your absolute peace of mind.</p>
            </div>
          </div>
        </div>

        {/* Card 4: Results */}
        <div className="bento-card bento-card--wide">
          <div className="bento-card__content bento-card__content--horizontal">
            <div className="bento-icon">💎</div>
            <div>
              <h3>Natural Results</h3>
              <p>Our philosophy is simple: enhance your innate beauty so you look and feel entirely like the best version of yourself.</p>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  )
}
