import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Send, Terminal } from 'lucide-react';
import GlowButton from '../components/ui/GlowButton';
import PageMeta from '../components/ui/PageMeta';
import SectionHeader from '../components/ui/SectionHeader';
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons';
import SurfaceCard from '../components/ui/SurfaceCard';
import { PROFILE } from '../data/profile';

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [submittedDraft, setSubmittedDraft] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedSubject = formState.subject.trim() || 'Portfolio Inquiry';
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete name, email, and message before dispatching.');
      return;
    }

    const body = `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`;
    const mailtoHref = `mailto:${PROFILE.links.email}?subject=${encodeURIComponent(
      trimmedSubject,
    )}&body=${encodeURIComponent(body)}`;

    setSubmittedDraft({
      name: trimmedName,
      subject: trimmedSubject,
      mailtoHref,
    });
  };

  return (
    <section className="space-y-10">
      <PageMeta
        title="Contact"
        description="Contact Kartikey Saxena via email, GitHub, LinkedIn, or the terminal-inspired message interface."
      />

      <SectionHeader
        code="05"
        path="/contact"
        title="Contact"
        description="Direct communication endpoints and terminal-inspired message dispatch."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:items-start">
        {/* Left: Direct Channels */}
        <div className="space-y-6">
          <SurfaceCard className="space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[#00e676]">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>DIRECT_ENDPOINTS</span>
            </div>

            {/* Email Card */}
            <div className="rounded-lg border border-[rgba(0,230,118,0.14)] bg-[#080b0a]/85 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#788b80]">email</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded border border-[rgba(0,230,118,0.18)] bg-[#0d1210] px-2.5 py-1 font-mono text-[11px] text-[#80cbc4] transition-colors hover:border-[rgba(0,230,118,0.4)] hover:text-[#00e676] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#00e676]" aria-hidden="true" />
                      <span className="text-[#00e676]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="mt-2 inline-flex items-center gap-2 font-mono text-sm text-[#e8f0eb] transition-colors hover:text-[#00e676]"
              >
                <Mail className="h-4 w-4 text-[#00e676]" aria-hidden="true" />
                <span className="break-all">{PROFILE.links.email}</span>
              </a>
            </div>

            {/* GitHub & LinkedIn */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-lg border border-[rgba(0,230,118,0.14)] bg-[#080b0a]/85 px-4 py-3.5 transition-all duration-200 hover:border-[rgba(0,230,118,0.38)] hover:bg-[#101714] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="h-4 w-4 text-[#00e676]" />
                  <div>
                    <p className="font-mono text-xs font-medium text-[#e8f0eb]">
                      GitHub
                    </p>
                    <p className="font-mono text-[11px] text-[#84948a]">
                      Source repositories & code
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="h-3.5 w-3.5 text-[#788b80] transition-colors group-hover:text-[#00e676]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-lg border border-[rgba(0,230,118,0.14)] bg-[#080b0a]/85 px-4 py-3.5 transition-all duration-200 hover:border-[rgba(0,230,118,0.38)] hover:bg-[#101714] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="h-4 w-4 text-[#00e676]" />
                  <div>
                    <p className="font-mono text-xs font-medium text-[#e8f0eb]">
                      LinkedIn
                    </p>
                    <p className="font-mono text-[11px] text-[#84948a]">
                      Professional profile & network
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="h-3.5 w-3.5 text-[#788b80] transition-colors group-hover:text-[#00e676]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </SurfaceCard>
        </div>

        {/* Right: Terminal-Inspired Message Interface */}
        <div className="overflow-hidden rounded-xl border border-[rgba(0,230,118,0.2)] bg-[#0b100e]">
          <div className="flex items-center justify-between border-b border-[rgba(0,230,118,0.14)] bg-[#0f1613] px-4 py-3">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#36423b]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#4b5c52]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#00e676]/75" />
            </div>
            <span className="font-mono text-xs text-[#84948a]">
              compose --message
            </span>
            <span className="font-mono text-[11px] text-[#00e676]">READY</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="flex items-center gap-1.5 font-mono text-xs text-[#80cbc4]"
                >
                  <span className="text-[#00e676]">$</span>
                  <span>name</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full rounded-md border border-[rgba(0,230,118,0.16)] bg-[#080b0a] px-3 py-2.5 font-mono text-xs text-[#e8f0eb] placeholder:text-[#788b80] focus:border-[#00e676] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="flex items-center gap-1.5 font-mono text-xs text-[#80cbc4]"
                >
                  <span className="text-[#00e676]">$</span>
                  <span>email</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@domain.com"
                  required
                  className="w-full rounded-md border border-[rgba(0,230,118,0.16)] bg-[#080b0a] px-3 py-2.5 font-mono text-xs text-[#e8f0eb] placeholder:text-[#788b80] focus:border-[#00e676] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="flex items-center gap-1.5 font-mono text-xs text-[#80cbc4]"
              >
                <span className="text-[#00e676]">$</span>
                <span>subject</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formState.subject}
                onChange={handleChange}
                placeholder="Backend collaboration / role / inquiry"
                className="w-full rounded-md border border-[rgba(0,230,118,0.16)] bg-[#080b0a] px-3 py-2.5 font-mono text-xs text-[#e8f0eb] placeholder:text-[#788b80] focus:border-[#00e676] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="flex items-center gap-1.5 font-mono text-xs text-[#80cbc4]"
              >
                <span className="text-[#00e676]">$</span>
                <span>message</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formState.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
                className="w-full resize-y rounded-md border border-[rgba(0,230,118,0.16)] bg-[#080b0a] px-3 py-2.5 font-mono text-xs leading-relaxed text-[#e8f0eb] placeholder:text-[#788b80] focus:border-[#00e676] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="font-mono text-xs text-[#f2a399]">
                error: {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#00e676] bg-[#00e676] px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.04em] text-[#080b0a] transition-all duration-200 hover:bg-[#1ef08a] hover:shadow-[0_0_24px_-6px_rgba(0,230,118,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Prepare Message</span>
              </button>

              <span className="font-mono text-[11px] text-[#788b80]">
                opens default mail client draft
              </span>
            </div>

            {submittedDraft && (
              <div
                role="status"
                className="space-y-3 rounded-lg border border-[rgba(0,230,118,0.28)] bg-[rgba(0,230,118,0.06)] p-4"
              >
                <p className="font-mono text-xs text-[#00e676]">
                  draft_ready: message prepared for {submittedDraft.name} (
                  {submittedDraft.subject})
                </p>
                <GlowButton href={submittedDraft.mailtoHref} variant="secondary">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open in Email Client</span>
                </GlowButton>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
