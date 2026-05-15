import React, { useState } from 'react';
import { Send, Mail, User, MessageSquare, Sparkles, MapPin, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import '../styles/Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email required';
    if (!form.message.trim() || form.message.length < 10) errs.message = 'Message must be at least 10 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '88725334-896f-4873-9839-37e3765f04c4',
          name: form.name,
          email: form.email,
          subject: form.subject || 'New message from Glow Fit Contact Form',
          message: form.message
        })
      });

      const result = await response.json();
      
      if (result.success) {
        setSent(true);
        toast.success('Message sent! We\'ll get back to you within 24 hours. ✨');
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSent(false), 5000);
      } else {
        toast.error(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      toast.error('Failed to send message. Please check your internet connection.');
    } finally {
      setSending(false);
    }
  };

  const update = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  return (
    <div className="contact-page">
      <div className="container" style={{ paddingTop: 100, paddingBottom: 60 }}>
        <div className="section-header reveal">
          <span className="eyebrow">Get In Touch</span>
          <h1>Let's <span className="gradient-text">Connect</span></h1>
          <p>Have a question, feedback, or partnership idea? We'd love to hear from you.</p>
        </div>

        <div className="contact-layout">
          {/* Info Panel */}
          <div className="contact-info reveal">
            <div className="contact-info-card glass">
              <Sparkles size={28} className="info-logo-icon" />
              <h2>Glow Fit AI</h2>
              <p>Your personalized fashion and skincare AI assistant, available 24/7.</p>

            </div>

            {/* FAQ */}
            <div className="faq-card glass">
              <h3>Quick FAQ</h3>
              <div className="faq-items">
                <div className="faq-item">
                  <div className="faq-q">Is Glow Fit free to use?</div>
                  <div className="faq-a">Yes! Core features are completely free. Premium AI features coming soon.</div>
                </div>
                <div className="faq-item">
                  <div className="faq-q">How accurate are the recommendations?</div>
                  <div className="faq-a">Our AI achieves 94%+ satisfaction based on user feedback and skin science.</div>
                </div>
                <div className="faq-item">
                  <div className="faq-q">Is my photo data private?</div>
                  <div className="faq-a">All photo analysis is done locally in your browser. Nothing is uploaded.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-section reveal">
            {sent ? (
              <div className="sent-success glass">
                <div className="success-icon"></div>
                <h2>Message Sent!</h2>
                <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                <div className="success-badge badge badge-green">✓ Delivered Successfully</div>
              </div>
            ) : (
              <div className="contact-form-card glass">
                <h2>Send a Message</h2>
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row-contact">
                    <div className="form-group">
                      <label className="input-label">Full Name</label>
                      <div className="input-wrapper">
                        <User size={16} className="input-icon" />
                        <input
                          className={`input input-with-icon ${errors.name ? 'input-error' : ''}`}
                          placeholder="Your name"
                          value={form.name}
                          onChange={(e) => update('name', e.target.value)}
                        />
                      </div>
                      {errors.name && <span className="field-error">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label className="input-label">Email Address</label>
                      <div className="input-wrapper">
                        <Mail size={16} className="input-icon" />
                        <input
                          type="email"
                          className={`input input-with-icon ${errors.email ? 'input-error' : ''}`}
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                        />
                      </div>
                      {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="input-label">Subject</label>
                    <input
                      className="input"
                      placeholder="What's this about?"
                      value={form.subject}
                      onChange={(e) => update('subject', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="input-label">Message</label>
                    <div className="textarea-wrapper">
                      <MessageSquare size={16} className="textarea-icon" />
                      <textarea
                        className={`input textarea-input ${errors.message ? 'input-error' : ''}`}
                        placeholder="Tell us what's on your mind..."
                        rows={5}
                        value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                      />
                    </div>
                    {errors.message && <span className="field-error">{errors.message}</span>}
                    <div className="char-count">{form.message.length} / 500</div>
                  </div>

                  <button
                    type="submit"
                    className={`btn btn-primary w-full btn-lg ${sending ? 'loading' : ''}`}
                    disabled={sending}
                  >
                    {sending ? (
                      <><span className="spinner"></span> Sending...</>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
