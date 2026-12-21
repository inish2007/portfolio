import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle2, Download, Mail, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

const EMAILJS_SERVICE_ID = 'service_vw9ui3s';
const EMAILJS_TEMPLATE_ID = 'template_p3ajcmj';
const EMAILJS_PUBLIC_KEY = 'INfWhLrofE5R-fLTy';

const DIRECT_LINKS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'inishk3@gmail.com',
    href: 'mailto:inishk3@gmail.com',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'linkedin.com/in/k-inish-kumar',
    href: 'https://www.linkedin.com/in/k-inish-kumar/',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/inish2007',
    href: 'https://github.com/inish2007',
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'message' && value.length > 1000) return;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      setStatus('error');
      setFeedback('Please fill in your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    if (message.length < 10) {
      setStatus('error');
      setFeedback('Please include at least 10 characters in your message.');
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          message,
          to_name: 'K Inish Kumar',
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setFeedback('Message sent successfully. I will get back to you soon.');
      setFormState({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
      setFeedback('Could not send right now. Please email me directly at inishk3@gmail.com.');
    }
  };

  return (
    <section id="contact" ref={ref} className="section-shell" aria-labelledby="contact-heading">
      <div className="section-inner">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          <p className="section-label mb-2">Contact</p>
          <h2 id="contact-heading" className="section-header">
            Get in Touch
          </h2>
          <p className="mt-3 max-w-2xl text-base text-slate-400">
            Open to internships, collaborations, and engineering conversations. Direct email is
            always the fastest way to reach me.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Links */}
          <motion.div
            className="flex flex-col gap-4 lg:col-span-5"
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            {DIRECT_LINKS.map((item) => {
              const Icon = item.icon;
              const isExternal = item.href.startsWith('http');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="surface-card flex items-center gap-4 p-4 transition-colors hover:border-sky-400/40"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-400 ring-1 ring-sky-400/20">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">{item.label}</p>
                    <p className="truncate text-sm font-medium text-slate-100">{item.value}</p>
                  </div>
                </a>
              );
            })}

            <a
              href="/resume.pdf"
              download="K_Inish_Kumar_Resume.pdf"
              className="btn-secondary mt-2 w-full"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume (PDF)
            </a>
          </motion.div>

          {/* Optional Message Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="surface-card space-y-4 p-6 lg:col-span-7"
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.1 }}
            noValidate
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="contact-message" className="text-xs font-medium text-slate-300">
                  Message
                </label>
                <span className="font-mono text-[11px] text-slate-500">
                  {formState.message.length}/1000
                </span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell me about the role, project, or idea..."
                className="w-full resize-none rounded-lg border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            {feedback && (
              <p
                className={`flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs ${
                  status === 'success'
                    ? 'border border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
                    : 'border border-rose-400/30 bg-rose-400/10 text-rose-200'
                }`}
                role="status"
              >
                {status === 'success' && <CheckCircle2 size={14} aria-hidden="true" />}
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <Send size={15} aria-hidden="true" />
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}