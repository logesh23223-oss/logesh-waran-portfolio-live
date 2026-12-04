import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg('');

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please complete your name, email address, and message before submitting.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmittedData({
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject || 'Portfolio Inquiry',
      message: trimmedMessage,
    });
  };

  const buildMailtoHref = (data: FormState) => {
    const subject = encodeURIComponent(`[Portfolio] ${data.subject}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrorMsg('');
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-[#FAFAFA] no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-blue-600 mb-2">
            05. Get In Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
            Contact Information
          </h2>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">
            Open to backend engineering internships, full-stack collaborations, and AI &amp; database systems projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Clickable Contact Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group bg-white border border-zinc-200 hover:border-blue-600/50 rounded-2xl p-5 flex items-center justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-lg bg-zinc-100 group-hover:bg-blue-50 flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-5 h-5 text-zinc-900 group-hover:text-blue-600 transition-colors" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-500">Email</p>
                  <p className="text-sm font-semibold text-zinc-950 truncate">
                    {PROFILE.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-blue-600 shrink-0 transition-colors" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border border-zinc-200 hover:border-blue-600/50 rounded-2xl p-5 flex items-center justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-lg bg-zinc-100 group-hover:bg-blue-50 flex items-center justify-center shrink-0 transition-colors">
                  <Linkedin className="w-5 h-5 text-zinc-900 group-hover:text-blue-600 transition-colors" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-500">LinkedIn</p>
                  <p className="text-sm font-semibold text-zinc-950 truncate">
                    linkedin.com/in/logesh-waran-76676739a
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-blue-600 shrink-0 transition-colors" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border border-zinc-200 hover:border-blue-600/50 rounded-2xl p-5 flex items-center justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-lg bg-zinc-100 group-hover:bg-blue-50 flex items-center justify-center shrink-0 transition-colors">
                  <Github className="w-5 h-5 text-zinc-900 group-hover:text-blue-600 transition-colors" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-500">GitHub</p>
                  <p className="text-sm font-semibold text-zinc-950 truncate">
                    github.com/logesh23223-oss
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-blue-600 shrink-0 transition-colors" aria-hidden="true" />
            </a>

            <a
              href="https://maps.google.com/?q=Bengaluru,India"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border border-zinc-200 hover:border-blue-600/50 rounded-2xl p-5 flex items-center justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-lg bg-zinc-100 group-hover:bg-blue-50 flex items-center justify-center shrink-0 transition-colors">
                  <MapPin className="w-5 h-5 text-zinc-900 group-hover:text-blue-600 transition-colors" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-500">Location</p>
                  <p className="text-sm font-semibold text-zinc-950 truncate">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-blue-600 shrink-0 transition-colors" aria-hidden="true" />
            </a>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8">
            {submittedData ? (
              <div className="py-6 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-zinc-950">
                      Message Prepared for {PROFILE.name}
                    </h3>
                    <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                      Your inquiry from <span className="font-medium text-zinc-900">{submittedData.email}</span> is ready to send directly via your email client.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-sm space-y-1.5">
                  <p>
                    <span className="font-medium text-zinc-500">Subject: </span>
                    <span className="text-zinc-900 font-medium">{submittedData.subject}</span>
                  </p>
                  <p className="text-zinc-700 whitespace-pre-line">{submittedData.message}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildMailtoHref(submittedData)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-11 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send via Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 min-h-11 rounded-lg border border-zinc-200 hover:border-zinc-950 text-sm font-medium text-zinc-800 transition-colors cursor-pointer"
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-zinc-950">
                    Send a Direct Message
                  </h3>
                  <p className="text-sm text-zinc-600 mt-1">
                    Fill out the details below to compose a message directly to {PROFILE.email}.
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-800 font-medium"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Alex Verma"
                      className="w-full h-11 px-3.5 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="alex@example.com"
                      className="w-full h-11 px-3.5 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-zinc-700 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="Backend internship or project collaboration"
                    className="w-full h-11 px-3.5 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-zinc-700 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share details about your opportunity, team, or technical inquiry..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 resize-y"
                  />
                </div>

                <div className="flex items-center justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-11 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
