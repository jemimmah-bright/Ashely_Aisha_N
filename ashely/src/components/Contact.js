import React, { useEffect, useRef, useState } from 'react';
import { EMAIL_CONFIG, INQUIRY_OPTIONS, PROFILE } from '../data/portfolioData';
import { Icon, WhatsAppIcon } from './Icons';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  organization: '',
  service: INQUIRY_OPTIONS[0],
  subject: '',
  message: '',
  _honey: '', // anti-spam honeypot
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MESSAGE_LENGTH = 2000;

function validateForm(values) {
  const errors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address so Ashley can reply.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g., name@company.com).';
  }

  if (values.phone.trim() && !/^[+\d\s\-()]{7,20}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number or leave this field blank.';
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject line for your inquiry.';
  }

  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please share a brief message (at least 15 characters).';
  } else if (values.message.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Please keep your message under ${MAX_MESSAGE_LENGTH} characters.`;
  }

  return errors;
}

export default function Contact({ preselectedService, onClearPreselected }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [errorTitle, setErrorTitle] = useState('Message Was Not Sent');
  const [receipt, setReceipt] = useState(null);
  const alertRef = useRef(null);

  useEffect(() => {
    if (preselectedService) {
      const matched =
        INQUIRY_OPTIONS.find((opt) =>
          opt.toLowerCase().includes(preselectedService.toLowerCase().slice(0, 18))
        ) || preselectedService;
      setForm((prev) => ({
        ...prev,
        service: matched,
        subject: prev.subject || `Inquiry: ${preselectedService}`,
      }));
      setStatus('idle');
      setErrorMessage('');
      if (onClearPreselected) onClearPreselected();
    }
  }, [preselectedService, onClearPreselected]);

  useEffect(() => {
    if (status === 'error' && alertRef.current) {
      alertRef.current.focus();
    }
  }, [status]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const buildMailtoHref = () => {
    const subj = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry: ${form.service}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.fullName || '(not provided)'}`,
        `Email: ${form.email || '(not provided)'}`,
        `Phone: ${form.phone || '(not provided)'}`,
        `Organization: ${form.organization || '(not provided)'}`,
        `Area of Interest: ${form.service}`,
        '',
        form.message || '',
      ].join('\n')
    );
    return `mailto:${EMAIL_CONFIG.recipientEmail}?subject=${subj}&body=${body}`;
  };

  const buildWhatsAppFallbackHref = () => {
    const text = encodeURIComponent(
      [
        `Hello Ashley, I tried sending an inquiry through your portfolio website:`,
        `Name: ${form.fullName || 'Client'}`,
        `Email: ${form.email || 'Not provided'}`,
        `Topic: ${form.service}`,
        `Subject: ${form.subject || 'Consultation'}`,
        `Message: ${form.message || ''}`,
      ].join('\n')
    );
    return `https://wa.me/${PROFILE.phoneRaw}?text=${text}`;
  };

  const sendInquiry = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (status === 'submitting') return;

    // Anti-spam check: silently ignore automated bot fills
    if (form._honey) {
      return;
    }

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setErrorTitle('Your Message Was Not Sent — Please Review Highlighted Fields');
      setErrorMessage(
        'One or more required fields are missing or formatted incorrectly. Nothing has been delivered yet — please correct the fields marked below and submit again.'
      );
      return;
    }

    // Immediate offline check
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setStatus('error');
      setErrorTitle('Your Message Was Not Sent — No Internet Connection');
      setErrorMessage(
        'Your device appears to be offline, so we could not deliver your information to Ashley’s email. Your text is saved safely below — reconnect and click "Try Again", or use the Email / WhatsApp buttons.'
      );
      return;
    }

    setErrors({});
    setStatus('submitting');
    setErrorMessage('');

    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      EMAIL_CONFIG.requestTimeoutMs
    );

    try {
      let endpoint = EMAIL_CONFIG.formsubmitEndpoint;
      let payload = {
        name: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || 'Not provided',
        organization: form.organization.trim() || 'Not provided',
        service: form.service,
        subject: form.subject.trim(),
        message: form.message.trim(),
        _replyto: form.email.trim(),
        _subject: `[Portfolio Inquiry] ${form.subject.trim()} — ${form.fullName.trim()}`,
        _template: 'table',
        _captcha: 'false',
        _honey: '',
      };

      if (
        EMAIL_CONFIG.provider === 'web3forms' &&
        EMAIL_CONFIG.web3formsAccessKey
      ) {
        endpoint = EMAIL_CONFIG.web3formsEndpoint;
        payload = {
          access_key: EMAIL_CONFIG.web3formsAccessKey,
          from_name: form.fullName.trim(),
          subject: `[Portfolio Inquiry] ${form.subject.trim()}`,
          replyto: form.email.trim(),
          name: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || 'Not provided',
          organization: form.organization.trim() || 'Not provided',
          service: form.service,
          message: form.message.trim(),
        };
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      let data = null;
      const rawText = await response.text();
      try {
        data = rawText ? JSON.parse(rawText) : null;
      } catch {
        data = null;
      }

      if (!response.ok) {
        const serverDetail =
          (data && (data.message || data.error)) ||
          `The email server responded with status ${response.status}.`;
        throw new Error(serverDetail);
      }

      const explicitlyFailed =
        !data ||
        data.success === false ||
        data.success === 'false' ||
        (data.success !== true && data.success !== 'true');

      if (explicitlyFailed) {
        const detail =
          (data && data.message) ||
          'The email delivery service did not confirm delivery.';
        throw new Error(detail);
      }

      const referenceId = `AAN-${Date.now().toString(36).toUpperCase().slice(-6)}`;
      setReceipt({
        id: referenceId,
        sentAt: new Date().toLocaleString(undefined, {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
        senderName: form.fullName.trim(),
        senderEmail: form.email.trim(),
        subject: form.subject.trim(),
      });
      setStatus('success');
      setForm(INITIAL_FORM);
    } catch (err) {
      clearTimeout(timeoutId);
      setStatus('error');

      if (err && err.name === 'AbortError') {
        setErrorTitle('Your Message Was Not Sent — Connection Timed Out');
        setErrorMessage(
          'The email server took too long to respond, so your inquiry could not be confirmed as sent. Nothing was lost — please click "Try Again" or reach Ashley directly via Email or WhatsApp.'
        );
      } else {
        const detail =
          err && err.message && err.message !== 'Failed to fetch'
            ? err.message
            : 'We could not connect to the email delivery service (network interruption or service temporarily unavailable).';
        setErrorTitle('Alert: Your Information Was NOT Sent');
        setErrorMessage(
          `${detail} Please note that Ashley has NOT received this message yet. Your text is preserved below — click "Try Again", or send it directly via Email or WhatsApp.`
        );
      }
    }
  };

  const serviceOptions = INQUIRY_OPTIONS.includes(form.service)
    ? INQUIRY_OPTIONS
    : [form.service, ...INQUIRY_OPTIONS];

  return (
    <section id="contact" className="section section--wine">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <div className="eyebrow eyebrow--light">Private Consultation Studio</div>
          <h2 className="section-title section-title--light">
            Let’s Create <em>Lasting Success Together</em>
          </h2>
          <p className="section-lead section-lead--light">
            Ready to elevate your operations, empower your commercial team, or discuss an
            executive leadership mandate? Reach out directly below.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <a
              href={`mailto:${PROFILE.email}`}
              className="contact-channel"
              aria-label={`Send email to ${PROFILE.email}`}
            >
              <span className="contact-channel__icon">
                <Icon name="mail" size={20} />
              </span>
              <div>
                <span>Direct Email</span>
                <strong>{PROFILE.email}</strong>
              </div>
            </a>

            <a
              href={`tel:+${PROFILE.phoneRaw}`}
              className="contact-channel"
              aria-label={`Call ${PROFILE.phoneDisplay}`}
            >
              <span className="contact-channel__icon">
                <Icon name="phone" size={20} />
              </span>
              <div>
                <span>Mobile / Direct Line</span>
                <strong>{PROFILE.phoneDisplay}</strong>
              </div>
            </a>

            <a
              href={`https://wa.me/${PROFILE.phoneRaw}?text=${encodeURIComponent(
                PROFILE.whatsappPrefill
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel"
              aria-label="Message Ashley on WhatsApp"
            >
              <span className="contact-channel__icon contact-channel__icon--wa">
                <WhatsAppIcon size={22} />
              </span>
              <div>
                <span>WhatsApp Business Line</span>
                <strong>{PROFILE.phoneDisplay} — Chat Directly</strong>
              </div>
            </a>

            <div className="contact-channel">
              <span className="contact-channel__icon">
                <Icon name="map-pin" size={20} />
              </span>
              <div>
                <span>Base of Operations</span>
                <strong>{PROFILE.location} (Available Regionally &amp; Remotely)</strong>
              </div>
            </div>

            <div className="contact-promise">
              <h4>Executive Discretion Guaranteed</h4>
              <p>
                Every message submitted through this form is routed securely to{' '}
                <strong>{EMAIL_CONFIG.recipientEmail}</strong>. You will receive a
                verified confirmation once delivered — or a clear alert if delivery fails
                for any reason.
              </p>
            </div>
          </div>

          <div className="contact-form-card reveal">
            {status === 'success' && receipt ? (
              <div className="success-card" role="status" aria-live="polite">
                <div className="success-card__badge">
                  <Icon name="check" size={32} />
                </div>
                <h3>Inquiry Sent Successfully</h3>
                <p>
                  Thank you, <strong>{receipt.senderName}</strong>. Your message regarding{' '}
                  <strong>“{receipt.subject}”</strong> has been delivered directly to{' '}
                  <strong>{EMAIL_CONFIG.recipientEmail}</strong>. Ashley will respond to{' '}
                  <strong>{receipt.senderEmail}</strong> shortly.
                </p>
                <p
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--ink-500)',
                    marginTop: '-12px',
                  }}
                >
                  Reference: <strong>{receipt.id}</strong> · Sent {receipt.sentAt}
                </p>
                <button
                  type="button"
                  className="btn btn--wine"
                  onClick={() => {
                    setStatus('idle');
                    setReceipt(null);
                  }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <>
                <div className="contact-form-card__head">
                  <h3>Send a Direct Inquiry</h3>
                  <p>
                    Fields marked with <span className="req-star">*</span> are required.
                    Delivered straight to <strong>{EMAIL_CONFIG.recipientEmail}</strong>.
                  </p>
                </div>

                {status === 'error' && (
                  <div
                    ref={alertRef}
                    tabIndex={-1}
                    className="form-alert form-alert--error"
                    role="alert"
                    aria-live="assertive"
                  >
                    <span className="form-alert__icon">
                      <Icon name="alert" size={22} />
                    </span>
                    <div>
                      <h4>{errorTitle}</h4>
                      <p>{errorMessage}</p>
                      <div className="form-alert__actions">
                        <button
                          type="button"
                          className="alert-action"
                          onClick={sendInquiry}
                        >
                          <Icon name="refresh" size={14} />
                          Try Again
                        </button>
                        <a href={buildMailtoHref()} className="alert-action">
                          <Icon name="mail" size={14} />
                          Open Email App
                        </a>
                        <a
                          href={buildWhatsAppFallbackHref()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="alert-action alert-action--wa"
                        >
                          <WhatsAppIcon size={14} />
                          Send via WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <form onSubmit={sendInquiry} noValidate>
                  {/* Anti-spam honeypot field — hidden from human visitors */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="_honey">Leave this field empty</label>
                    <input
                      id="_honey"
                      name="_honey"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form._honey}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="fullName">
                        Full Name <span className="req-star">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Sarah Nakato"
                        value={form.fullName}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                        className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                      />
                      {errors.fullName && (
                        <span id="err-fullName" className="field-error">
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="email">
                        Email Address <span className="req-star">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="e.g. sarah@company.com"
                        value={form.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      />
                      {errors.email && (
                        <span id="err-email" className="field-error">
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="phone">Phone / WhatsApp</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="e.g. +256 772 000 000"
                        value={form.phone}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-phone' : undefined}
                        className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                      />
                      {errors.phone && (
                        <span id="err-phone" className="field-error">
                          {errors.phone}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="organization">Company / Organization</label>
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        placeholder="Optional"
                        value={form.organization}
                        onChange={handleChange}
                        className="form-control"
                      />
                    </div>

                    <div className="form-field form-field--full">
                      <label htmlFor="service">Service or Topic of Interest</label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="form-control"
                      >
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field form-field--full">
                      <label htmlFor="subject">
                        Subject <span className="req-star">*</span>
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="Brief summary of your inquiry"
                        value={form.subject}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'err-subject' : undefined}
                        className={`form-control ${errors.subject ? 'is-invalid' : ''}`}
                      />
                      {errors.subject && (
                        <span id="err-subject" className="field-error">
                          {errors.subject}
                        </span>
                      )}
                    </div>

                    <div className="form-field form-field--full">
                      <label htmlFor="message">
                        Message <span className="req-star">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        placeholder="Please share details about your goals, team size, timeline, or leadership mandate..."
                        value={form.message}
                        onChange={handleChange}
                        maxLength={MAX_MESSAGE_LENGTH}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'err-message' : undefined}
                        className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                      />
                      <div className="char-hint">
                        {errors.message ? (
                          <span id="err-message" className="field-error">
                            {errors.message}
                          </span>
                        ) : (
                          <span>Minimum 15 characters</span>
                        )}
                        <span>
                          {form.message.length} / {MAX_MESSAGE_LENGTH}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="form-submit-row">
                    <p className="form-note">
                      Strictly confidential · Zero spam
                    </p>
                    <button
                      type="submit"
                      className="btn btn--gold"
                      disabled={status === 'submitting'}
                    >
                      {status === 'submitting' ? (
                        <>
                          <span className="spinner" aria-hidden="true" />
                          Sending Securely...
                        </>
                      ) : (
                        <>
                          Send Inquiry
                          <Icon name="send" size={16} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
