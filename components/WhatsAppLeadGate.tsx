'use client';
import { useEffect, useRef, useState } from 'react';
import { sendEnquiry } from '@/lib/sendEmail';
import { trackEvent, trackLead, trackEnquiryFailed } from '@/lib/gtag';
import { WHATSAPP_HREF, isDesktopPointer, linkLocation } from '@/components/ContactClickTracker';

const SERVICES = ['Carpet Cleaning', 'Rug Cleaning', 'Persian Carpet Cleaning', 'Carpet Stain / Odour Removal', 'Office Carpet Cleaning'];
const CITIES = ['Dubai', 'Sharjah', 'Ajman', 'Abu Dhabi', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah', 'Al Ain'];

interface Pending { href: string; location: string }

const titleCase = (s: string) => s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

// "/locations/sharjah/al-nahda" -> "Al Nahda, Sharjah"; "/locations/ajman" -> "Ajman"
function cityFromPath(path: string): string {
  const m = path.match(/^\/locations\/([a-z-]+)(?:\/([a-z-]+))?\/?$/);
  if (!m) return '';
  const emirate = titleCase(m[1]);
  return m[2] ? `${titleCase(m[2])}, ${emirate}` : emirate;
}

/**
 * Desktop only. Many desktop visitors are not logged in to WhatsApp Web, so a
 * WhatsApp click opens a choice: open WhatsApp anyway, or leave a name and
 * number and we message them (emailed through /api/enquiry). On phones the
 * link opens WhatsApp directly, untouched. Links marked data-wa-direct skip it.
 */
export default function WhatsAppLeadGate() {
  const [pending, setPending] = useState<Pending | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!isDesktopPointer()) return;
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link || link.closest('[data-wa-direct]')) return;
      const href = link.getAttribute('href') || '';
      if (!WHATSAPP_HREF.test(href)) return;
      e.preventDefault();
      const location = linkLocation(link);
      trackEvent('whatsapp_choice_open', { link_location: location });
      setPending({ href, location });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  if (!pending) return null;
  return <Choice pending={pending} onClose={() => setPending(null)} />;
}

function Choice({ pending, onClose }: { pending: Pending; onClose: () => void }) {
  const [name, setName] = useState('');
  const [service, setService] = useState('');
  const [city, setCity] = useState(() => cityFromPath(window.location.pathname));
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const openRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    openRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim() || !service || !city.trim()) { setErr('Please fill in all fields.'); return; }
    if (digits.length < 7 || digits.length > 15) { setErr('Please enter a valid mobile number.'); return; }
    setErr('');
    setStatus('sending');
    const ok = await sendEnquiry({
      type: 'WhatsApp Callback (desktop)',
      name: name.trim(),
      phone: phone.trim(),
      work: `Service: ${service} | City/Area: ${city.trim()} | Clicked: ${pending.location}`,
    });
    if (ok) { trackLead('whatsapp_desktop_form', service); setStatus('sent'); }
    else { trackEnquiryFailed('whatsapp_desktop_form'); setStatus('failed'); }
  };

  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="wa-choice-title" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </button>
        <span className="modal-label">WhatsApp us</span>
        {status === 'sent' ? (
          <>
            <h3 id="wa-choice-title">Thank you, {name.trim().split(' ')[0]}!</h3>
            <p>We will message you on WhatsApp at <strong>{phone.trim()}</strong> shortly with your free quote.</p>
            <button type="button" className="modal-submit" onClick={onClose}>Done</button>
          </>
        ) : (
          <>
            <h3 id="wa-choice-title">Chat on WhatsApp</h3>
            <p>Using a computer? Open WhatsApp now, or leave your number and we message you.</p>
            <a ref={openRef} className="modal-submit" style={{ textAlign: 'center', textDecoration: 'none', display: 'block' }} href={pending.href} target="_blank" rel="noopener" data-wa-direct onClick={onClose}>
              Open WhatsApp
            </a>
            <div className="modal-or">Or we message you</div>
            <form onSubmit={submit}>
              <input type="text" placeholder="Your name *" value={name} onChange={(e) => setName(e.target.value)} />
              <input type="tel" inputMode="tel" placeholder="Mobile (+971 5X XXX XXXX) *" value={phone} onChange={(e) => { setPhone(e.target.value); setErr(''); }} />
              <select value={service} onChange={(e) => setService(e.target.value)} style={{ width: '100%', padding: '12px 14px', border: '1.5px solid rgba(12,17,14,0.12)', borderRadius: 10, fontSize: 15 }}>
                <option value="">Service *</option>
                {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <input list="wa-cities" type="text" placeholder="City / area *" value={city} onChange={(e) => setCity(e.target.value)} />
              <datalist id="wa-cities">{CITIES.map((c) => <option key={c} value={c} />)}</datalist>
              {err && <span style={{ color: '#e53e3e', fontSize: 12, display: 'block' }}>{err}</span>}
              {status === 'failed' && <span style={{ color: '#e53e3e', fontSize: 12, display: 'block' }}>Sorry, it could not be sent. Please use Open WhatsApp above.</span>}
              <button type="submit" className="modal-submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Message me'}</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
