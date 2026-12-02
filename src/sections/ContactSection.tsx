import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PROFILE } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { MagneticButton } from '../components/MagneticButton';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    | { type: 'idle' }
    | { type: 'submitting' }
    | { type: 'sent'; message: string }
    | { type: 'unconfigured'; message: string }
    | { type: 'error'; message: string }
  >({ type: 'idle' });
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

    if (!endpoint) {
      setStatus({
        type: 'unconfigured',
        message:
          'No backend mail service is configured yet on this static deployment. To enable direct form submission, set VITE_CONTACT_ENDPOINT (for example, a Formspree or EmailJS webhook URL) in your .env or Vercel Environment Variables. Meanwhile, you can send your validated message directly using your email client or copy it below.',
      });
      return;
    }

    setStatus({ type: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus({
        type: 'sent',
        message: 'Thank you! Your message has been delivered successfully.',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to reach the configured form endpoint right now. Please use the direct Email Me button or copy your message below.',
      });
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Ashwithaa,\n\n${form.message}\n\nBest regards,\n${form.name}\n${form.email}`
  )}`;

  const handleCopyMessage = async () => {
    const text = `To: ${PROFILE.email}\nSubject: ${form.subject}\nFrom: ${form.name} (${form.email})\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* LEFT: Info & Direct Action Buttons */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get In Touch"
              title="Let's Build Something Meaningful."
              subtitle="I'm always interested in connecting with people, exploring opportunities, learning new technologies, and contributing to meaningful projects."
            />

            <div className="mt-8 space-y-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="glass-panel flex items-center gap-3.5 rounded-2xl p-4 transition hover:border-[#35D5FF]/45"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#35D5FF]/12 text-[#35D5FF]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#6B7A99]">
                    Email
                  </div>
                  <div className="text-sm font-medium text-[#F8FAFF]">
                    {PROFILE.email}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="glass-panel flex items-center gap-3.5 rounded-2xl p-4 transition hover:border-[#9B6CFF]/45"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9B6CFF]/15 text-[#C8B2FF]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#6B7A99]">
                    Phone
                  </div>
                  <div className="text-sm font-medium text-[#F8FAFF]">
                    {PROFILE.phone}
                  </div>
                </div>
              </a>

              <div className="glass-panel flex items-center gap-3.5 rounded-2xl p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#8AE8FF]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#6B7A99]">
                    Location
                  </div>
                  <div className="text-sm font-medium text-[#F8FAFF]">
                    {PROFILE.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9B6CFF] to-[#35D5FF] px-4 py-2.5 text-xs font-semibold text-[#080B16] shadow-[0_8px_24px_rgba(155,108,255,0.28)]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email Me</span>
              </MagneticButton>

              <MagneticButton
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#35D5FF]/35 bg-[#101626] px-4 py-2.5 text-xs font-semibold text-[#F8FAFF] transition hover:border-[#35D5FF]/70"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-[#35D5FF]" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 text-[#6B7A99]" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#9B6CFF]/35 bg-[#101626] px-4 py-2.5 text-xs font-semibold text-[#F8FAFF] transition hover:border-[#9B6CFF]/70"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-[#C8B2FF]" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 text-[#6B7A99]" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumePath}
                download={PROFILE.resumeDownloadName}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-[#F8FAFF] transition hover:border-[#35D5FF]/50"
              >
                <Download className="h-3.5 w-3.5 text-[#35D5FF]" />
                <span>Download Resume</span>
              </MagneticButton>
            </div>
          </div>

          {/* RIGHT: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel-elevated rounded-3xl p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-[#F8FAFF]">
                Send a Message
              </h3>
              <p className="mt-1 text-xs text-[#9BA8C4]">
                Fill out the form below to prepare or send an inquiry.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#E0D4FF]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080B16]/80 px-4 py-3 text-sm text-[#F8FAFF] placeholder-[#6B7A99] transition focus:border-[#35D5FF]/60 focus:outline-none focus:ring-2 focus:ring-[#35D5FF]/25"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#E0D4FF]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080B16]/80 px-4 py-3 text-sm text-[#F8FAFF] placeholder-[#6B7A99] transition focus:border-[#35D5FF]/60 focus:outline-none focus:ring-2 focus:ring-[#35D5FF]/25"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#E0D4FF]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Internship Opportunity / Project Collaboration"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080B16]/80 px-4 py-3 text-sm text-[#F8FAFF] placeholder-[#6B7A99] transition focus:border-[#35D5FF]/60 focus:outline-none focus:ring-2 focus:ring-[#35D5FF]/25"
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#E0D4FF]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-white/10 bg-[#080B16]/80 px-4 py-3 text-sm text-[#F8FAFF] placeholder-[#6B7A99] transition focus:border-[#35D5FF]/60 focus:outline-none focus:ring-2 focus:ring-[#35D5FF]/25"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banners */}
              {status.type === 'sent' && (
                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-emerald-400/35 bg-emerald-400/10 p-4 text-xs leading-relaxed text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div className="mt-4 rounded-2xl border border-[#35D5FF]/35 bg-[#35D5FF]/10 p-4 text-xs leading-relaxed text-[#E0D4FF]">
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#35D5FF]" />
                    <div>
                      <p className="font-semibold text-[#F8FAFF]">
                        Form Endpoint Not Configured
                      </p>
                      <p className="mt-1 text-[#9BA8C4]">{status.message}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#35D5FF] px-3 py-1.5 text-xs font-semibold text-[#080B16] transition hover:opacity-90"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open Pre-filled Email</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#080B16]/70 px-3 py-1.5 text-xs font-medium text-[#F8FAFF] transition hover:border-[#9B6CFF]/50"
                        >
                          <Copy className="h-3.5 w-3.5 text-[#C8B2FF]" />
                          <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {status.type === 'error' && (
                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-400/35 bg-rose-400/10 p-4 text-xs leading-relaxed text-rose-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9B6CFF] to-[#35D5FF] px-6 py-3 text-sm font-semibold text-[#080B16] shadow-[0_10px_28px_rgba(155,108,255,0.3)] transition hover:opacity-95 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF]"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
