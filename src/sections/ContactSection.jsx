import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, Check, CheckCircle2, Copy, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

const EMAILJS_SERVICE_ID = 'service_wjx788s';
const EMAILJS_DETOUR_SERVICE_ID = 'service_b8d24jy';
const EMAILJS_TEMPLATE_ID = 'template_p3ajcmj';
const EMAILJS_PUBLIC_KEY = 'INfWhLrofE5R-fLTy';

const MAX_MESSAGE = 1000;
const COOLDOWN_SECONDS = 30;

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '', website: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === 'message' && value.length > MAX_MESSAGE) return;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (status === 'error') {
      setStatus('idle');
      setErrorMsg('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending' || cooldown > 0) return;

    // Honeypot check: silently ignore automated spam submissions
    if (formState.website.trim().length > 0) {
      setStatus('success');
      return;
    }

    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (name.length < 2) {
      setErrorMsg('Please enter your name.');
      setStatus('error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    if (message.length < 10) {
      setErrorMsg('Please enter a message of at least 10 characters.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    const templateParams = {
      name,
      email,
      message,
      title: 'Portfolio Contact Message',
      time: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    try {
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          templateParams,
          { publicKey: EMAILJS_PUBLIC_KEY }
        );
      } catch (primaryErr) {
        console.error('Primary EmailJS error, trying detour service:', primaryErr);
        await emailjs.send(
          EMAILJS_DETOUR_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          templateParams,
          { publicKey: EMAILJS_PUBLIC_KEY }
        );
      }
      setStatus('success');
      setCooldown(COOLDOWN_SECONDS);
      setFormState({ name: '', email: '', message: '', website: '' });
    } catch (emailJsError) {
      console.error('EmailJS error, trying FormSubmit fallback:', emailJsError);
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Portfolio message from ${name}`,
            _template: 'table',
            _captcha: 'false',
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || (data.success !== true && data.success !== 'true')) {
          throw new Error('FormSubmit relay unavailable', { cause: emailJsError });
        }
        setStatus('success');
        setCooldown(COOLDOWN_SECONDS);
        setFormState({ name: '', email: '', message: '', website: '' });
      } catch (fallbackError) {
        console.error('Fallback relay error:', fallbackError);
        setErrorMsg(`Message couldn't be sent right now—please email me directly at ${PROFILE.email}.`);
        setStatus('error');
      }
    }
  };

  const isSending = status === 'sending';
  const isDisabled = isSending || cooldown > 0;

  return (
    <section id="contact" className="section-block">
      <div className="container-page">
        <div className="mb-10 max-w-2xl">
          <p
            className="font-mono-code text-xs font-medium uppercase tracking-wider"
            style={{ color: 'var(--accent-text)' }}
          >
            Contact
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Get in Touch
          </h2>
          <p className="mt-2.5 text-base" style={{ color: 'var(--text-secondary)' }}>
            Open to internship opportunities, collaborations, and engineering discussions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="surface-card flex items-center justify-between gap-3 p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent-text)',
                  }}
                >
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="btn-secondary min-h-11 min-w-11 !py-1.5 !px-3 !text-xs md:min-h-0 md:min-w-0"
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card surface-card-interactive flex items-center justify-between gap-3.5 p-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <LinkedinIcon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    LinkedIn
                  </p>
                  <p className="truncate text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    linkedin.com/in/k-inish-kumar
                  </p>
                </div>
              </div>
              <ArrowUpRight size={16} className="shrink-0" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card surface-card-interactive flex items-center justify-between gap-3.5 p-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <GithubIcon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    GitHub
                  </p>
                  <p className="truncate text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    github.com/inish2007
                  </p>
                </div>
              </div>
              <ArrowUpRight size={16} className="shrink-0" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
            </a>

            <div className="surface-card flex items-center gap-3.5 p-5">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border"
                style={{
                  backgroundColor: 'var(--status-green-bg)',
                  borderColor: 'var(--status-green-border)',
                  color: 'var(--status-green)',
                }}
              >
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  Location &amp; Availability
                </p>
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Chennai, India &middot; Open to remote &amp; relocation
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="surface-card p-6 sm:p-8">
              {status === 'success' ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    size={36}
                    className="mx-auto"
                    style={{ color: 'var(--status-green)' }}
                  />
                  <h3
                    className="mt-4 text-lg font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Message sent
                  </h3>
                  <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    Thank you for reaching out. I will respond as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    disabled={cooldown > 0}
                    className="btn-secondary mt-6 min-h-11 md:min-h-0"
                  >
                    {cooldown > 0 ? `Send another (${cooldown}s)` : 'Send another message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-4" noValidate>
                  {/* Off-screen honeypot field */}
                  <div className="hp-field" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formState.website}
                      onChange={handleChange}
                    />
                  </div>

                  {status === 'error' && errorMsg && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <p>{errorMsg}</p>
                      {formState.message.trim().length >= 10 && (
                        <a
                          href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                            `Portfolio message from ${formState.name.trim() || 'Visitor'}`
                          )}&body=${encodeURIComponent(formState.message.trim())}`}
                          className="mt-2 inline-flex min-h-11 items-center gap-1 text-xs font-medium underline md:min-h-0"
                          style={{ color: 'var(--accent-text)' }}
                        >
                          Open in Email App
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      className="field-input"
                      placeholder="Your name"
                      value={formState.name}
                      onChange={handleChange}
                      disabled={isSending}
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      className="field-input"
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={handleChange}
                      disabled={isSending}
                      required
                    />
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        Message
                      </label>
                      <span
                        className="font-mono-code text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {formState.message.length}/{MAX_MESSAGE}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      className="field-input resize-y"
                      placeholder="Tell me about the internship, project, or question..."
                      value={formState.message}
                      onChange={handleChange}
                      disabled={isSending}
                      required
                    />
                  </div>

                  <button type="submit" className="btn-primary min-h-11 w-full sm:w-auto md:min-h-0" disabled={isDisabled}>
                    {isSending ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : cooldown > 0 ? (
                      `Wait ${cooldown}s`
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
