import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Loader2, Mail, BarChart3, Send } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { useToast } from '../ui/Toast';

function MagneticIcon({ href, label, children }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.35;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.35;
    setOffset({ x, y });
  };

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 18 }}
      style={{
        width: 44,
        height: 44,
        borderRadius: '50%',
        border: '1px solid var(--border-subtle)',
        background: 'var(--bg-surface)',
        color: 'var(--text-primary)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </motion.a>
  );
}

export default function ContactSection() {
  const { profile, socials, contact } = portfolio;
  const { showToast } = useToast();

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success
  const [shakeField, setShakeField] = useState('');

  const words = contact.headline.split(' ');

  const errors = {
    name: form.name.trim().length < 2 ? 'Please enter your name' : '',
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? 'Please enter a valid email' : '',
    message: form.message.trim().length < 10 ? 'Please write at least 10 characters' : '',
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      showToast('Copied ✓');
    } catch {
      showToast('Copy failed', 'error');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });

    const firstInvalid = Object.keys(errors).find((k) => errors[k]);
    if (firstInvalid) {
      setShakeField(firstInvalid);
      setTimeout(() => setShakeField(''), 450);
      return;
    }

    setStatus('loading');
    try {
      if (contact.formEndpoint) {
        await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
      } else {
        await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ 'form-name': 'contact', ...form }).toString(),
        });
      }
      setStatus('success');
      showToast('Message sent');
      setForm({ name: '', email: '', message: '' });
      setTouched({});
      setTimeout(() => setStatus('idle'), 3200);
    } catch {
      setStatus('idle');
      showToast('Failed to send message', 'error');
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-grid">
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <span className="section-tag">// contact</span>

            <h2 className="section-title" style={{ marginBottom: 4 }}>
              {words.map((word, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  style={{ display: 'inline-block', marginRight: '0.28em' }}
                >
                  {word}
                </motion.span>
              ))}
            </h2>

            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: 460 }}>
              {contact.subtext}
            </p>

            {/* Copyable Email */}
            <button
              type="button"
              onClick={copyEmail}
              style={{
                alignSelf: 'flex-start',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 16px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.84rem',
                wordBreak: 'break-all',
                maxWidth: '100%',
                cursor: 'pointer',
              }}
            >
              <Mail size={15} color="var(--accent)" />
              <span>{socials.email}</span>
              <Copy size={14} color="var(--text-muted)" />
            </button>

            {/* Magnetic Socials */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <MagneticIcon href={socials.linkedin} label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </MagneticIcon>
              <MagneticIcon href={socials.github} label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </MagneticIcon>
              {socials.kaggle && (
                <MagneticIcon href={socials.kaggle} label="Kaggle">
                  <BarChart3 size={18} />
                </MagneticIcon>
              )}
            </div>

            {/* Open to work + Location */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 6 }}>
              {profile.openToWork && (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', fontWeight: 600 }}>
                  <span
                    className="pulse-dot"
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      background: 'var(--accent-emerald)',
                      boxShadow: '0 0 8px var(--accent-emerald)',
                    }}
                  />
                  <span>Open to work</span>
                </div>
              )}
              <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                {profile.location} · {profile.availability}
              </span>
            </div>
          </div>

          {/* Right Column: Form */}
          <form
            name="contact"
            data-netlify="true"
            onSubmit={handleSubmit}
            noValidate
            className="contact-form-card"
            style={{
              padding: 28,
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <input type="hidden" name="form-name" value="contact" />

            {[
              { name: 'name', label: 'Your Name', type: 'text' },
              { name: 'email', label: 'Email Address', type: 'email' },
            ].map((field, idx) => {
              const invalid = touched[field.name] && errors[field.name];
              const valid = touched[field.name] && !errors[field.name];
              return (
                <motion.div
                  key={field.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className={`floating-field ${shakeField === field.name ? 'shake' : ''}`}
                >
                  <input
                    id={`contact-${field.name}`}
                    name={field.name}
                    type={field.type}
                    placeholder=" "
                    value={form[field.name]}
                    onChange={(e) => setForm((f) => ({ ...f, [field.name]: e.target.value }))}
                    onBlur={() => setTouched((t) => ({ ...t, [field.name]: true }))}
                    aria-invalid={!!invalid}
                  />
                  <label htmlFor={`contact-${field.name}`}>{field.label}</label>
                  {valid && <Check size={16} color="var(--accent-emerald)" className="field-valid-icon" />}
                  {invalid && <span className="field-error">{errors[field.name]}</span>}
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className={`floating-field ${shakeField === 'message' ? 'shake' : ''}`}
            >
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder=" "
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                aria-invalid={!!(touched.message && errors.message)}
              />
              <label htmlFor="contact-message">Message</label>
              {touched.message && !errors.message && (
                <Check size={16} color="var(--accent-emerald)" className="field-valid-icon" />
              )}
              {touched.message && errors.message && <span className="field-error">{errors.message}</span>}
            </motion.div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn btn-glowing"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {status === 'loading' ? (
                <>
                  <Loader2 size={16} className="spin" /> Sending...
                </>
              ) : status === 'success' ? (
                <>
                  <Check size={16} /> Message Sent
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          gap: 44px;
          align-items: start;
        }
        .floating-field {
          position: relative;
        }
        .floating-field input,
        .floating-field textarea {
          width: 100%;
          padding: 20px 38px 10px 14px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-subtle);
          background: var(--bg-main);
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 0.94rem;
          outline: none;
          transition: border-color 0.2s ease;
          resize: vertical;
        }
        .floating-field input:focus,
        .floating-field textarea:focus {
          border-color: var(--accent);
        }
        .floating-field label {
          position: absolute;
          left: 14px;
          top: 15px;
          color: var(--text-muted);
          font-size: 0.9rem;
          pointer-events: none;
          transition: all 0.18s ease;
        }
        .floating-field input:focus + label,
        .floating-field input:not(:placeholder-shown) + label,
        .floating-field textarea:focus + label,
        .floating-field textarea:not(:placeholder-shown) + label {
          top: 6px;
          font-size: 0.7rem;
          color: var(--accent);
          font-family: var(--font-mono);
        }
        .field-valid-icon {
          position: absolute;
          right: 12px;
          top: 16px;
        }
        .field-error {
          display: block;
          margin-top: 5px;
          font-size: 0.78rem;
          color: var(--accent-rose);
        }
        .shake {
          animation: fieldShake 0.35s ease;
        }
        @keyframes fieldShake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          75% { transform: translateX(6px); }
        }
        .spin {
          animation: spinIcon 1s linear infinite;
        }
        @keyframes spinIcon {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 540px) {
          .contact-form-card {
            padding: 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
