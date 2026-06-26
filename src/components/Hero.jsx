import React from 'react'
import { useVideoScrub } from '../hooks/useVideoScrub'
import './Hero.css'

/* ── Social icons ── */
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#fff" />
  </svg>
)

const tagItems = [
  { icon: '○', label: 'Frame Blox' },
  { icon: '◎', label: 'Supa Blox' },
  { icon: '⏸', label: 'Hype Blox' },
  { icon: '⏸', label: 'Hype Blox' },
  { icon: '⬤⬤', label: 'Ultra Blox' },
  { icon: '//', label: 'Ship Blox' },
]

function Hero() {
  // scrollMultiplier = how many screen-heights to scroll through the full video
  const { sectionRef, videoRef, stickyRef } = useVideoScrub(5)

  return (
    /*
      sectionRef  → very tall scroll stage (height set by the hook)
      stickyRef   → position:sticky wrapper that pins at top:0
    */
    <section
      ref={sectionRef}
      className="hero"
      id="hero"
      aria-label="Hero section"
    >
      {/* ── Sticky viewport wrapper ── */}
      <div ref={stickyRef} className="hero__sticky">

        {/* ─── Scroll-scrubbed video (no autoPlay, no loop) ─── */}
        <video
          ref={videoRef}
          className="hero__video"
          src="/mainbg.mp4"
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          // Eagerly decode frames
          style={{ willChange: 'contents' }}
        />

        {/* ─── Side fade panels ─── */}
        <div className="hero__side-fade hero__side-fade--left"  aria-hidden="true" />
        <div className="hero__side-fade hero__side-fade--right" aria-hidden="true" />

        {/* ─── Scroll progress indicator ─── */}
        <div className="hero__progress-track" aria-hidden="true">
          <div className="hero__progress-bar" id="hero-progress-bar" />
        </div>

        {/* ─── 3-column grid ─── */}
        <div className="hero__grid">

          {/* LEFT */}
          <div className="hero__left">
            <h1 className="hero__headline" id="hero-headline">
              BUILDING<br />
              BRANDS THAT<br />
              RESONATE
            </h1>

            <p className="hero__sub" id="hero-sub">
              Thoughtful design that captivates, empowers,<br className="hide-sm" />
              and creates lasting impact.
            </p>

            <a href="#start" className="hero__cta" id="hero-cta">
              Start today
              <span className="hero__cta-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </a>

            <div className="hero__bio" id="hero-bio">
              <p>
                I'm a brand designer partnering with companies<br className="hide-sm" />
                and founders to craft distinct, authentic identities<br className="hide-sm" />
                through sharp visuals and clear narratives.
              </p>
              <div className="hero__socials" id="hero-socials">
                <a href="#facebook" className="hero__social-icon" id="social-fb" aria-label="Facebook"><FacebookIcon /></a>
                <a href="#instagram" className="hero__social-icon" id="social-ig" aria-label="Instagram"><InstagramIcon /></a>
                <a href="#youtube"   className="hero__social-icon" id="social-yt" aria-label="YouTube"><YoutubeIcon /></a>
              </div>
            </div>
          </div>

          {/* CENTER — video shows through */}
          <div className="hero__center" aria-hidden="true" />

          {/* RIGHT */}
          <div className="hero__right">
            <div className="hero__stat" id="hero-stat-1">
              <h2 className="hero__stat-number">50+ BRANDS LAUNCHED</h2>
              <p className="hero__stat-desc">
                From ambitious new ventures to established companies<br />
                seeking powerful refreshes.
              </p>
            </div>

            <div className="hero__stat" id="hero-stat-2">
              <h2 className="hero__stat-number">5+ YEARS IN THE INDUSTRY</h2>
              <p className="hero__stat-desc">
                Merging imagination with purpose to create enduring,<br />
                impactful identities.
              </p>
            </div>
          </div>
        </div>

        {/* ─── Bottom Tag Bar ─── */}
        <div className="hero__tagbar" id="hero-tagbar" aria-label="Services">
          {tagItems.map((tag, i) => (
            <div key={i} className="hero__tag" id={`hero-tag-${i}`}>
              <span className="hero__tag-icon" aria-hidden="true">{tag.icon}</span>
              <span className="hero__tag-label">{tag.label}</span>
            </div>
          ))}
        </div>

      </div>{/* /hero__sticky */}
    </section>
  )
}

export default Hero
