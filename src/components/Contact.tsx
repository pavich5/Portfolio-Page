import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { email, profiles } from '../data/portfolio';

export function Contact() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(resetTimer.current), []);

  async function copyEmail() {
    clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    resetTimer.current = setTimeout(() => setCopyStatus('idle'), 3500);
  }

  return (
    <section id="contact" className="section container contact" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">Get in touch</h2>
        <p>Have a role or project in mind? I’d love to hear about it.</p>
        <div className="email-row">
          <a href={`mailto:${email}`}>{email}</a>
          <button type="button" className="copy-button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
            {copyStatus === 'copied' ? <Check size={17} /> : <Copy size={17} />}
          </button>
        </div>
        <span className="copy-status" role="status">
          {copyStatus === 'copied' ? 'Email copied.' : copyStatus === 'error' ? 'Select the address to copy it manually.' : ''}
        </span>
      </div>
      <div className="contact-links">
        <p>Macedonian is my native language. I’m fluent in English.</p>
        {profiles.map(({ name, url, icon: Icon }) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer"><Icon size={17} aria-hidden="true" />{name}</a>
        ))}
      </div>
    </section>
  );
}
