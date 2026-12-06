import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_LINKS, PROFILE } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import './ContactFooter.css';

interface ContactFooterProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  onCopyPhone: () => void;
  phoneCopied: boolean;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactFooter({
  onCopyEmail,
  emailCopied,
  onCopyPhone,
  phoneCopied,
}: ContactFooterProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    if (!name || !email || !message) return;

    setSubmitStatus('submitting');
    setErrorMessage('');

    try {
      const accessKey =
        import.meta.env.VITE_WEB3FORMS_KEY?.trim() || '767e31a4-9c35-4f88-a188-bd68da9dbc7e';

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Portfolio Inquiry from ${name} → ${CONTACT_LINKS.email}`,
          from_name: 'osama.dev Portfolio',
          replyto: email,
          to_email: CONTACT_LINKS.email,
          name,
          email,
          message,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success === true) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        const apiError =
          data.message || `Web3Forms error (HTTP ${response.status}). Please copy my email below.`;
        console.error('Web3Forms submission error:', { status: response.status, data });
        setSubmitStatus('error');
        setErrorMessage(apiError);
      }
    } catch (err) {
      console.error('Web3Forms network error:', err);
      setSubmitStatus('error');
      setErrorMessage('Network error while sending. Please copy my email directly below.');
    }
  };

  return (
    <footer id="contact" className="section footer-root">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4 }}
        >
          <span className="section-eyebrow">Footer &amp; Direct Contact</span>
          <h2 className="section-title">Available Immediately Across the UAE</h2>
          <p className="section-subtitle">
            B.S. in Software Engineering (Middle East University) · Valid UAE Residency · Ready for
            Systems Analyst, Business Analyst, Junior Product Owner, and Technical / Software roles.
          </p>
        </motion.div>

        <div className="footer-grid">
          <div className="footer-left-col">
            <div className="edu-loc-grid">
              <SpotlightCard className="cred-box" glowColor="rgba(34, 211, 238, 0.14)">
                <div className="cred-inner">
                  <span className="cred-icon">
                    <GraduationCap size={18} />
                  </span>
                  <div>
                    <span className="cred-label">Education</span>
                    <strong className="cred-main">{PROFILE.education.degree}</strong>
                    <span className="cred-sub">{PROFILE.education.university}</span>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="cred-box" glowColor="rgba(52, 211, 153, 0.14)">
                <div className="cred-inner">
                  <span className="cred-icon cred-icon-emerald">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="cred-label">Location &amp; Status</span>
                    <strong className="cred-main">
                      {PROFILE.location.country} ({PROFILE.location.residency})
                    </strong>
                    <span className="cred-sub">{PROFILE.location.availability}</span>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            <SpotlightCard className="channels-box" glowColor="rgba(129, 140, 248, 0.15)" tilt={false}>
              <div className="channels-inner">
                <h3 className="channels-heading">Direct Contact &amp; Profiles</h3>

                <div className="channel-item">
                  <a href={`mailto:${CONTACT_LINKS.email}`} className="channel-val">
                    <Mail size={16} aria-hidden="true" />
                    <span>{CONTACT_LINKS.email}</span>
                  </a>
                  <button
                    type="button"
                    className="channel-copy"
                    onClick={onCopyEmail}
                    aria-label="Copy email address"
                  >
                    {emailCopied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{emailCopied ? 'Copied' : 'Copy Email'}</span>
                  </button>
                </div>

                <div className="channel-item">
                  <a href={`tel:${CONTACT_LINKS.phone}`} className="channel-val">
                    <Phone size={16} aria-hidden="true" />
                    <span>{CONTACT_LINKS.phone}</span>
                  </a>
                  <button
                    type="button"
                    className="channel-copy"
                    onClick={onCopyPhone}
                    aria-label="Copy UAE phone number"
                  >
                    {phoneCopied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{phoneCopied ? 'Copied' : 'Copy Phone'}</span>
                  </button>
                </div>

                <div className="social-row">
                  <a
                    href={CONTACT_LINKS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="social-btn"
                  >
                    <Linkedin size={16} aria-hidden="true" />
                    <span>linkedin.com/in/osama-alsayed-517312212</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    href={CONTACT_LINKS.github}
                    target="_blank"
                    rel="noreferrer"
                    className="social-btn"
                  >
                    <Github size={16} aria-hidden="true" />
                    <span>github.com/osama1404</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>

          <SpotlightCard className="inquiry-box" glowColor="rgba(34, 211, 238, 0.14)" tilt={false}>
            <form className="inquiry-form" onSubmit={handleSubmit}>
              <div>
                <h3 className="inquiry-title">Send a Direct Message</h3>
                <p className="inquiry-sub">
                  Sends your message directly to {CONTACT_LINKS.email}.
                </p>
              </div>

              <div className="field-group">
                <label htmlFor="inq-name">Your Name</label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  disabled={submitStatus === 'submitting'}
                  placeholder="e.g. Tariq Al Hashimi"
                  value={formData.name}
                  onChange={(e) => {
                    if (submitStatus !== 'idle') setSubmitStatus('idle');
                    setFormData((p) => ({ ...p, name: e.target.value }));
                  }}
                />
              </div>

              <div className="field-group">
                <label htmlFor="inq-email">Email Address</label>
                <input
                  id="inq-email"
                  type="email"
                  required
                  disabled={submitStatus === 'submitting'}
                  placeholder="you@company.ae"
                  value={formData.email}
                  onChange={(e) => {
                    if (submitStatus !== 'idle') setSubmitStatus('idle');
                    setFormData((p) => ({ ...p, email: e.target.value }));
                  }}
                />
              </div>

              <div className="field-group">
                <label htmlFor="inq-msg">Message / Role Details</label>
                <textarea
                  id="inq-msg"
                  rows={4}
                  required
                  disabled={submitStatus === 'submitting'}
                  placeholder="Share details about the Systems Analyst, BA, Junior PO, or Technical role..."
                  value={formData.message}
                  onChange={(e) => {
                    if (submitStatus !== 'idle') setSubmitStatus('idle');
                    setFormData((p) => ({ ...p, message: e.target.value }));
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary inquiry-submit"
                disabled={submitStatus === 'submitting'}
              >
                {submitStatus === 'submitting' ? (
                  <>
                    <Loader2 size={15} className="spin-icon" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} aria-hidden="true" />
                    <span>Send Direct Message</span>
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="inquiry-status" role="status">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Message sent directly to Osama</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="inquiry-error" role="alert">
                  <div className="inquiry-error-msg">
                    <AlertCircle size={16} aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                  <button
                    type="button"
                    className="inquiry-fallback-copy"
                    onClick={onCopyEmail}
                  >
                    {emailCopied ? <Check size={14} /> : <Copy size={14} />}
                    <span>
                      {emailCopied ? 'Copied Email' : `Copy ${CONTACT_LINKS.email}`}
                    </span>
                  </button>
                </div>
              )}
            </form>
          </SpotlightCard>
        </div>

        <div className="footer-bar">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName} ({PROFILE.brandHandle})
          </span>
          <a href="#top" className="footer-top-link">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
