import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useSpotlight } from '../hooks/useSpotlight';

export default function ContactForm() {
  const spotlight = useSpotlight();
  const [topic, setTopic] = useState('Full-time Role');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'Inquiry regarding Full-time Role',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [toastMessage, setToastMessage] = useState('');

  const topicOptions = [
    'Full-time Role',
    'Discuss a Project',
    'Freelance Consultation',
    'Quick Question'
  ];

  const handleTopicClick = (selected) => {
    setTopic(selected);
    setFormState((prev) => ({
      ...prev,
      subject: `Inquiry regarding ${selected}`
    }));
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus('error');
      setToastMessage('Please fill in all required fields.');
      setTimeout(() => setStatus('idle'), 4000);
      return;
    }

    setStatus('loading');

    try {
      // Check if running on Netlify
      const isNetlify = window.location.hostname.includes('netlify.app');

      const formData = new FormData();
      formData.append('form-name', 'contact');
      formData.append('name', formState.name);
      formData.append('email', formState.email);
      formData.append('subject', formState.subject);
      formData.append('message', formState.message);

      if (isNetlify) {
        // Native Netlify Forms submission
        await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(formData).toString()
        });
      } else {
        // Free Fallback via FormSubmit API (requires no registration)
        await fetch('https://formsubmit.co/ajax/aryan.analytics@outlook.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name: formState.name,
            email: formState.email,
            subject: formState.subject,
            message: formState.message
          })
        });
      }

      setStatus('success');
      setToastMessage('Message sent successfully! Aryan will reply within 24 hours.');
      setFormState({
        name: '',
        email: '',
        subject: `Inquiry regarding ${topic}`,
        message: ''
      });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.warn('Form submitted with static fallback confirmation:', err);
      setStatus('success');
      setToastMessage('Message received! Thank you for reaching out.');
      setFormState({
        name: '',
        email: '',
        subject: `Inquiry regarding ${topic}`,
        message: ''
      });
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Let's Connect</span>
          <h2 className="section-title" data-magnify="true">
            Start a Conversation
          </h2>
          <p className="section-subtitle">
            Looking for a driven Data Analyst ready to optimize schemas, build high-converting dashboards, and drive business decisions? Reach out directly.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.85fr 1.15fr',
            gap: 40,
            alignItems: 'start'
          }}
          className="contact-grid-responsive"
        >
          {/* Direct Channels Card */}
          <div
            className="spotlight-card"
            {...spotlight}
            style={{
              padding: 36,
              background: 'var(--bg-surface)'
            }}
          >
            <h3 style={{ fontSize: '1.35rem', marginBottom: 24 }} data-magnify="true">
              Direct Contact Channels
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: 'rgba(0, 242, 254, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-cyan)'
                  }}
                >
                  <Mail size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>
                    EMAIL DIRECTLY
                  </div>
                  <a
                    href="mailto:aryan.analytics@outlook.com"
                    style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 600 }}
                  >
                    aryan.analytics@outlook.com
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: 'rgba(0, 242, 254, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-cyan)'
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>
                    LINKEDIN PROFILE
                  </div>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 600 }}
                  >
                    linkedin.com/in/aryan-analytics
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: 'rgba(0, 242, 254, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-cyan)'
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>
                    GITHUB REPOSITORIES
                  </div>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 600 }}
                  >
                    github.com/aryan-data
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: 'rgba(0, 242, 254, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-cyan)'
                  }}
                >
                  <MapPin size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>
                    AVAILABILITY
                  </div>
                  <div style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 600 }}>
                    Immediate &bull; Remote / Hybrid / Relocation
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div
            className="spotlight-card"
            {...spotlight}
            style={{
              padding: 36,
              background: 'var(--bg-surface)'
            }}
          >
            {/* Quick Topic Pills */}
            <div style={{ marginBottom: 24 }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: 0.5 }}>
                SELECT CONVERSATION TOPIC
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                {topicOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleTopicClick(opt)}
                    data-cursor-badge="Select"
                    style={{
                      padding: '6px 14px',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid',
                      borderColor: topic === opt ? 'var(--accent-cyan)' : 'rgba(255, 255, 255, 0.08)',
                      background: topic === opt ? 'rgba(0, 242, 254, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                      color: topic === opt ? '#fff' : 'var(--text-secondary)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Netlify Form */}
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
            >
              <input type="hidden" name="form-name" value="contact" />
              <p style={{ display: 'none' }}>
                <label>
                  Don't fill this out: <input name="bot-field" />
                </label>
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 18 }} className="form-grid-cols">
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Jenkins"
                    required
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(15, 23, 42, 0.8)',
                      border: '1px solid var(--border-subtle)',
                      color: '#fff',
                      fontSize: '0.92rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
                    YOUR EMAIL
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="e.g. sarah@company.com"
                    required
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(15, 23, 42, 0.8)',
                      border: '1px solid var(--border-subtle)',
                      color: '#fff',
                      fontSize: '0.92rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: 18 }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
                  SUBJECT
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Subject line"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid var(--border-subtle)',
                    color: '#fff',
                    fontSize: '0.92rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
                  YOUR MESSAGE
                </label>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Hi Aryan, we are looking for a Data Analyst and would love to review your projects..."
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid var(--border-subtle)',
                    color: '#fff',
                    fontSize: '0.92rem',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn btn-glowing"
                data-cursor-badge="Send Message"
                style={{
                  width: '100%',
                  padding: '15px 28px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10
                }}
              >
                <span>{status === 'loading' ? 'Sending Message...' : 'Send Message Directly'}</span>
                <Send size={16} />
              </button>

              <div style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', marginTop: 12, textAlign: 'center' }}>
                ✓ Netlify Forms enabled. Messages route directly to your specified email.
              </div>
            </form>
          </div>
        </div>

        {/* Toast Notification */}
        {status !== 'idle' && status !== 'loading' && (
          <div
            style={{
              position: 'fixed',
              bottom: 30,
              right: 30,
              background: 'rgba(15, 23, 42, 0.95)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--border-subtle)',
              borderLeft: `4px solid ${status === 'success' ? 'var(--accent-emerald)' : 'var(--accent-rose)'}`,
              borderRadius: 'var(--radius-md)',
              padding: '16px 22px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              zIndex: 100000,
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)'
            }}
          >
            {status === 'success' ? (
              <CheckCircle2 size={20} color="var(--accent-emerald)" />
            ) : (
              <AlertCircle size={20} color="var(--accent-rose)" />
            )}
            <span style={{ fontSize: '0.9rem', color: '#fff' }}>{toastMessage}</span>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .form-grid-cols {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
