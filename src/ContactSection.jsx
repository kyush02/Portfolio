import { useState, useEffect, useRef } from 'react';

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState(''); // 'success' | 'error'
  const [showMailtoFallback, setShowMailtoFallback] = useState(false);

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (!cleanEmail || !cleanSubject || !cleanMessage) {
      setStatusType('error');
      setStatusMessage('Please fill out all required fields (Email, Subject, and Message).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setStatusType('error');
      setStatusMessage('Please enter a valid email address.');
      return;
    }

    if (cleanMessage.length < 5) {
      setStatusType('error');
      setStatusMessage('Message should be at least 5 characters long.');
      return;
    }

    setIsSubmitting(true);
    setStatusMessage('');
    setShowMailtoFallback(false);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setStatusType('success');
        setStatusMessage("Message sent successfully! I'll get back to you soon.");
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setShowMailtoFallback(false);
      } else {
        setStatusType('error');
        const isTechnicalDomainError = typeof data.error === 'string' && data.error.includes('resend.com/domains');
        const errText = isTechnicalDomainError
          ? 'Automatic delivery issue. Please use the direct email button below to send your message.'
          : (data.error || 'Delivery failed. You can send your message directly via email below.');
        setStatusMessage(errText);
        setShowMailtoFallback(true);
      }
    } catch (err) {
      console.error('Contact submit error:', err);
      setStatusType('error');
      setStatusMessage('Network issue. You can send your message directly via email below.');
      setShowMailtoFallback(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const directMailtoHref = `mailto:kyushkumar212@gmail.com?subject=${encodeURIComponent(
    subject ? `[Portfolio] ${subject}` : 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Kyush,\n\n${message || ''}\n\n---\nFrom: ${name || 'Visitor'}\nReply to: ${email || ''}`
  )}`;

  return (
    <section
      ref={sectionRef}
      className={`contact-section ${isVisible ? 'is-visible' : ''}`}
      id="contact"
    >
      <div className="contact-inner">
        <div className="contact-header-block">
          <h2 className="contact-section-heading has-dash">CONTACT</h2>
          <p className="contact-section-subtitle">
            Let's connect, collaborate, or discuss software engineering opportunities.
          </p>
        </div>

        {/* 3 Quick Contact Cards: Direct Email, GitHub & LinkedIn */}
        <div className="contact-cards-grid three-columns">
          <a
            href="mailto:kyushkumar212@gmail.com"
            className="contact-card"
            aria-label="Send direct email to kyushkumar212@gmail.com"
          >
            <div className="contact-icon-wrapper">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <div className="contact-card-info">
              <span className="contact-label">Email Directly</span>
              <span className="contact-value">kyushkumar212@gmail.com</span>
            </div>
          </a>

          <a
            href="https://github.com/kyush02"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            aria-label="View GitHub profile (opens in new tab)"
          >
            <div className="contact-icon-wrapper">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </div>
            <div className="contact-card-info">
              <span className="contact-label">GitHub</span>
              <span className="contact-value">github.com/kyush02</span>
            </div>
          </a>

          <a
            href="https://linkedin.com/in/kyush-kumar"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            aria-label="View LinkedIn profile (opens in new tab)"
          >
            <div className="contact-icon-wrapper">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </div>
            <div className="contact-card-info">
              <span className="contact-label">LinkedIn</span>
              <span className="contact-value">linkedin.com/in/kyush-kumar</span>
            </div>
          </a>
        </div>

        {/* Professional Contact Form */}
        <div className="contact-form-container">
          <div className="form-header-block">
            <h3 className="form-title">Let's Connect</h3>
            <p className="form-subtitle">
              Have a suggestion, opportunity, or question? Send a message directly and I will reply to your email.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  Your Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="form-input"
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  Your Email <span className="label-required">*</span>
                </label>
                <input
                  type="email"
                  id="contact-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. john@example.com"
                  className="form-input"
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject" className="form-label">
                Subject <span className="label-required">*</span>
              </label>
              <input
                type="text"
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="What is this regarding?"
                className="form-input"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Message <span className="label-required">*</span>
              </label>
              <textarea
                id="contact-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here (min. 5 characters)..."
                className="form-textarea"
                rows={5}
                required
                disabled={isSubmitting}
              />
            </div>

            {statusMessage && (
              <div className={`form-status-alert status-${statusType}`} role="alert">
                {statusType === 'success' ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                )}
                <span>{statusMessage}</span>
              </div>
            )}

            {showMailtoFallback && (
              <div className="mailto-fallback-box">
                <p className="mailto-fallback-text">
                  Direct option: You can send this exact message directly using your email client:
                </p>
                <a
                  href={directMailtoHref}
                  className="mailto-fallback-btn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>Open in Mail / Gmail Client</span>
                </a>
              </div>
            )}

            <div className="form-action-row">
              <button
                type="submit"
                disabled={isSubmitting || !email.trim() || !subject.trim() || !message.trim()}
                className="contact-submit-btn"
              >
                {isSubmitting ? (
                  <>
                    <span className="submit-spinner" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
