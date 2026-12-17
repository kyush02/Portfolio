import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const ACHIEVEMENTS_DATA = [
  {
    id: 'sih-2026',
    icon: '🏆',
    title: 'Smart India Hackathon',
    description: 'Qualified Internal Round',
    date: 'September 2026',
    dateValue: '2026-09',
    role: 'Team Leader',
    workTitle: 'OculaAI (SIH-26038) — Explainable DR Screening',
    summary:
      'Led Team Sweet Syntax to qualify the internal round by building an explainable, quality-aware Diabetic Retinopathy screening prototype for rural telemedicine and human-in-the-loop referral workflows.',
    highlights: [
      'Led team coordination, architecture, and integration between the MATLAB ResNet-50 inference engine and the Flask screening portal',
      'Built retinal suitability & Image Quality Assessment (IQA) safety gates, Platt probability calibration, and Grad-CAM heatmaps',
      'Implemented an independent runtime domain-shift monitor, specialist review queue, and Simulink district-scale Digital Twin simulation',
    ],
    tags: ['MATLAB', 'ResNet-50', 'Python / Flask', 'Grad-CAM', 'Simulink'],
    images: [
      { src: '/projects/ocula-ai/ocula_1.png', caption: 'OculaAI — Retinal Fundus Screening Portal' },
      { src: '/projects/ocula-ai/ocula_2.png', caption: 'Diagnostic Screening Result & Domain-Shift Monitor' },
      { src: '/projects/ocula-ai/ocula_3.png', caption: 'Grad-CAM Explainability Heatmap Comparison' },
      { src: '/projects/ocula-ai/ocula_4.png', caption: 'Specialist Review & Case Queue Portal' },
    ],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/kyush02/SIH-26038_Sweet_Syntax',
        primary: true,
        icon: 'github',
      },
    ],
  },
  {
    id: 'hackxsprint-2026',
    icon: '🚀',
    title: 'Hack-X-Sprint Hackathon',
    description: 'Selected among Top 15 Teams from 400+ participants',
    date: 'January 2026',
    dateValue: '2026-01',
    role: 'Team Member',
    workTitle: 'Sampark — Offline Mesh Networking App',
    summary:
      'Selected among the Top 15 teams out of 400+ participants. Collaborated to build an Android offline communication app that exchanges messages and media without internet or cellular connectivity.',
    highlights: [
      'Implemented peer-to-peer mesh communication using Google Nearby Connections (P2P Cluster), Bluetooth, and Wi-Fi Direct',
      'Built broadcast messaging, private peer-to-peer chat history with unread counters, and offline photo sharing',
      'Designed for disaster relief, remote rural areas, and emergency network-outage scenarios',
    ],
    tags: ['Android', 'Kotlin', 'Nearby Connections', 'Bluetooth', 'Wi-Fi Direct'],
    images: [
      { src: '/achievements/sampark-logo.png', caption: 'Sampark — Connect & Share Offline Mesh App', isContain: true },
    ],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/divyanshudata/Sampark_app',
        primary: true,
        icon: 'github',
      },
      {
        label: 'Android Build',
        href: 'https://appdistribution.firebase.dev/i/e75d0d11558d8c6a',
        primary: false,
        icon: 'external',
      },
    ],
  },
  {
    id: 'gcp-2025',
    icon: '☁️',
    title: 'Google Cloud Study Jams',
    description: 'Successfully Completed',
    date: 'October 2025',
    dateValue: '2025-10',
    role: 'Participant & Completer',
    workTitle: 'Google Cloud Hands-On Labs & Swag Rewards',
    summary:
      'Completed hands-on Google Cloud Skills Boost labs covering cloud infrastructure, networking, compute, and generative AI workflows—earning official Google Cloud Study Jams goodies.',
    highlights: [
      'Completed guided Google Cloud Skills Boost labs and practical cloud engineering challenges',
      'Worked with cloud storage, IAM, virtual machines, and Vertex AI / Generative AI workflows',
      'Unlocked and received official Study Jams swag goodies for completing the track',
    ],
    goodies: [
      { emoji: '🎒', label: 'Google Cloud Bag' },
      { emoji: '🧴', label: 'Water Bottle' },
      { emoji: '👕', label: 'T-Shirt' },
      { emoji: '🏷️', label: 'Stickers' },
    ],
    tags: ['Google Cloud', 'Cloud Skills Boost', 'Hands-on Labs', 'GenAI'],
    images: [],
    links: [],
  },
  {
    id: 'sih-2025',
    icon: '🏆',
    title: 'Smart India Hackathon',
    description: 'Qualified Internal Round',
    date: 'September 2025',
    dateValue: '2025-09',
    role: 'Team Member',
    workTitle: 'MineSafe — Offline-First Mine Safety PWA',
    summary:
      'Qualified the SIH 2025 internal round as a team member building MineSafe, an offline-first Progressive Web App engineered to improve underground mine worker safety and DGMS compliance.',
    highlights: [
      'Developed role-tailored shift safety checklists and statutory DGMS rules across 25+ specialized mine roles',
      'Integrated multi-language accessibility across 11 regional languages and hands-free voice navigation',
      'Added offline Service Worker caching and one-tap emergency SOS with live GPS location alerts',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'PWA / Service Workers', 'Web Speech API'],
    images: [
      { src: '/projects/minesafe/minesafe-dashboard.png', caption: 'MineSafe — Role-Based Safety Dashboard' },
      { src: '/projects/minesafe/minesafe-checklist.png', caption: 'Daily Shift Inspection Checklist' },
      { src: '/projects/minesafe/minesafe-sos.png', caption: 'Emergency SOS & GPS Dispatch Interface' },
    ],
    links: [
      {
        label: 'Live Demo',
        href: 'https://gleeful-khapse-18d858.netlify.app/',
        primary: true,
        icon: 'external',
      },
      {
        label: 'GitHub Repository',
        href: 'https://github.com/kyush02/MineSafe',
        primary: false,
        icon: 'github',
      },
    ],
  },
];

export default function AchievementsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [spineStyle, setSpineStyle] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const firstNodeRef = useRef(null);
  const lastNodeRef = useRef(null);

  // Automatically sort by dateValue descending (newest first)
  const sortedAchievements = [...ACHIEVEMENTS_DATA].sort((a, b) =>
    b.dateValue.localeCompare(a.dateValue)
  );

  const selectedAchievement = sortedAchievements.find((item) => item.id === selectedId) || null;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Lock body scroll and listen for Escape when modal tab is open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedId(null);
      }
    };
    if (selectedAchievement) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedAchievement]);

  // Update vertical spine height so it starts at top circle center and ends at bottom circle center
  useEffect(() => {
    const updateSpine = () => {
      if (firstNodeRef.current && lastNodeRef.current && containerRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const firstNodeRect = firstNodeRef.current.getBoundingClientRect();
        const lastNodeRect = lastNodeRef.current.getBoundingClientRect();

        const top = firstNodeRect.top + firstNodeRect.height / 2 - containerRect.top;
        const bottom = containerRect.bottom - (lastNodeRect.top + lastNodeRect.height / 2);

        setSpineStyle({
          top: `${Math.round(top)}px`,
          bottom: `${Math.round(bottom)}px`,
        });
      }
    };

    updateSpine();

    const resizeObserver = new ResizeObserver(() => {
      updateSpine();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener('resize', updateSpine);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateSpine);
    };
  }, [sortedAchievements]);

  const openAchievement = (id) => {
    setActiveImageIdx(0);
    setSelectedId(id);
  };

  const handleCardKeyDown = (e, id) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openAchievement(id);
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`achievements-section ${isVisible ? 'is-visible' : ''}`}
      id="achievements"
    >
      <div className="achievements-inner">
        <div className="achievements-header-block">
          <h2 className="achievements-section-heading has-dash">ACHIEVEMENTS</h2>
          <p className="achievements-section-subtitle">
            Key milestones, hackathons, and software recognitions. Click any card to view my role and work.
          </p>
        </div>

        <div className="timeline-container" ref={containerRef}>
          {/* Central Vertical Timeline Line spanning precisely from top node center to bottom node center */}
          <div className="timeline-spine" style={spineStyle} aria-hidden="true" />

          {/* Timeline Items */}
          <div className="timeline-items">
            {sortedAchievements.map((item, index) => {
              const isLeft = index % 2 === 0;
              const isFirst = index === 0;
              const isLast = index === sortedAchievements.length - 1;

              return (
                <div
                  key={item.id}
                  className={`timeline-item ${isLeft ? 'is-left' : 'is-right'}`}
                >
                  {/* Central Node Circle */}
                  <div
                    className="timeline-node"
                    ref={isFirst ? firstNodeRef : isLast ? lastNodeRef : null}
                    aria-hidden="true"
                  >
                    <span className="node-dot" />
                  </div>

                  {/* SVG Connector Line */}
                  <div className="timeline-connector" aria-hidden="true">
                    <svg viewBox="0 0 120 40" preserveAspectRatio="none" className="connector-svg">
                      <path
                        d={isLeft ? 'M 0 20 Q 60 20 120 20' : 'M 120 20 Q 60 20 0 20'}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeDasharray="4 4"
                      />
                    </svg>
                  </div>

                  {/* Interactive Achievement Card */}
                  <div
                    className="achievement-card achievement-card-interactive"
                    role="button"
                    tabIndex={0}
                    onClick={() => openAchievement(item.id)}
                    onKeyDown={(e) => handleCardKeyDown(e, item.id)}
                    aria-label={`${item.title} (${item.date}) — ${item.role}. Click to view project details`}
                  >
                    <div className="achievement-card-header">
                      <div className="achievement-icon-wrapper" aria-hidden="true">
                        <span className="achievement-icon">{item.icon}</span>
                      </div>
                      <div className="achievement-title-meta">
                        <h3 className="achievement-title">{item.title}</h3>
                        <div className="achievement-badges-row">
                          <span className="achievement-date">{item.date}</span>
                          <span className="achievement-role-chip">{item.role}</span>
                        </div>
                      </div>
                    </div>
                    <p className="achievement-description">{item.description}</p>
                    <span className="achievement-card-cta">
                      View details
                      <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor" aria-hidden="true">
                        <path
                          fillRule="evenodd"
                          d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Achievement Detail Tab / Modal (portaled to body so transform ancestors don't affect fixed centering) */}
      {selectedAchievement &&
        createPortal(
          <div
            className="achievement-modal-overlay"
            onClick={() => setSelectedId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedAchievement.title} Details`}
          >
            <div className="achievement-modal-card" onClick={(e) => e.stopPropagation()}>
              {/* Modal Header */}
              <div className="achievement-modal-header">
                <div className="achievement-modal-title-group">
                  <div className="achievement-icon-wrapper" aria-hidden="true">
                    <span className="achievement-icon">{selectedAchievement.icon}</span>
                  </div>
                  <div>
                    <div className="achievement-modal-badges">
                      <span className="achievement-date">{selectedAchievement.date}</span>
                      <span className="achievement-role-chip">{selectedAchievement.role}</span>
                    </div>
                    <h3 className="achievement-modal-title">{selectedAchievement.title}</h3>
                  </div>
                </div>

                <button
                  type="button"
                  className="achievement-modal-close"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close achievement details"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Modal Body */}
              <div className="achievement-modal-body">
                <div className="achievement-work-header">
                  <span className="achievement-work-eyebrow">WORK &amp; CONTRIBUTION</span>
                  <h4 className="achievement-work-title">{selectedAchievement.workTitle}</h4>
                </div>

                <p className="achievement-modal-summary">{selectedAchievement.summary}</p>

                {/* Images Preview (if available) */}
                {selectedAchievement.images && selectedAchievement.images.length > 0 && (
                  <div className="achievement-media-block">
                    <div className="achievement-media-frame">
                      <img
                        src={selectedAchievement.images[activeImageIdx]?.src}
                        alt={selectedAchievement.images[activeImageIdx]?.caption}
                        className={`achievement-media-img ${
                          selectedAchievement.images[activeImageIdx]?.isContain ? 'is-contain' : ''
                        }`}
                      />
                    </div>
                    <div className="achievement-media-footer">
                      <span className="achievement-media-caption">
                        {selectedAchievement.images[activeImageIdx]?.caption}
                      </span>
                      {selectedAchievement.images.length > 1 && (
                        <div className="achievement-media-thumbs">
                          {selectedAchievement.images.map((img, idx) => (
                            <button
                              key={img.src}
                              type="button"
                              onClick={() => setActiveImageIdx(idx)}
                              className={`achievement-thumb-dot ${idx === activeImageIdx ? 'active' : ''}`}
                              aria-label={`View image ${idx + 1}: ${img.caption}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Google Cloud Study Jams Goodies Grid */}
                {selectedAchievement.goodies && selectedAchievement.goodies.length > 0 && (
                  <div className="achievement-goodies-block">
                    <span className="achievement-work-eyebrow">SWAGS &amp; GOODIES EARNED</span>
                    <div className="achievement-goodies-grid">
                      {selectedAchievement.goodies.map((g) => (
                        <div key={g.label} className="achievement-goodie-chip">
                          <span className="goodie-emoji" aria-hidden="true">{g.emoji}</span>
                          <span className="goodie-label">{g.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Highlights */}
                <ul className="achievement-highlights-list">
                  {selectedAchievement.highlights.map((point, idx) => (
                    <li key={idx} className="achievement-highlight-item">
                      <span className="feature-icon" aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                          <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.25" />
                          <path
                            d="M5 8.2l2 2 4-4.2"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech / Skill Tags */}
                <div className="achievement-modal-tags">
                  {selectedAchievement.tags.map((tag) => (
                    <span key={tag} className="project-tech-badge">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                {selectedAchievement.links && selectedAchievement.links.length > 0 && (
                  <div className="achievement-modal-actions">
                    {selectedAchievement.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`project-btn ${link.primary ? 'project-btn-primary' : 'project-btn-secondary'}`}
                      >
                        {link.icon === 'github' && (
                          <svg className="btn-icon" viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                          </svg>
                        )}
                        <span>{link.label}</span>
                        {link.icon === 'external' && (
                          <svg className="btn-icon" viewBox="0 0 20 20" width="15" height="15" fill="currentColor" aria-hidden="true">
                            <path
                              fillRule="evenodd"
                              d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
