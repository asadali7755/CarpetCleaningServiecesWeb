'use client';
import { useEffect } from 'react';
import { trackContactClick } from '@/lib/gtag';

export const WHATSAPP_HREF = /^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i;

/** A mouse/trackpad device (laptop, desktop), where WhatsApp is often not logged in. */
export function isDesktopPointer(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

/** Where on the page a link sits (footer, navbar, hero, ...). */
export function linkLocation(link: HTMLElement): string {
  const tagged = link.closest<HTMLElement>('[data-cta]');
  if (tagged?.dataset.cta) return tagged.dataset.cta;
  if (link.closest('footer')) return 'footer';
  if (link.closest('header, nav')) return 'navbar';
  if (link.closest('.fab')) return 'floating button';
  if (link.closest('.mbar')) return 'mobile bar';
  const section = link.closest<HTMLElement>('section');
  if (section) {
    if (section.id) return section.id;
    const cls = Array.from(section.classList)[0];
    if (cls) return cls;
  }
  return 'content';
}

function report(type: 'whatsapp' | 'phone', where: string) {
  const payload = JSON.stringify({ type, page: window.location.pathname, where, from: document.referrer || '' });
  try {
    if (navigator.sendBeacon && navigator.sendBeacon('/api/click', new Blob([payload], { type: 'application/json' }))) return;
  } catch {}
  fetch('/api/click', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(() => {});
}

/**
 * One delegated listener for every WhatsApp and tel: link: emails the lead
 * inbox (/api/click) and fires a GA4 event when GA4 is set up. On desktop a
 * WhatsApp click first opens WhatsAppLeadGate, so only its "Open WhatsApp"
 * link (data-wa-direct) is counted there.
 */
export default function ContactClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (href.startsWith('tel:')) {
        const where = linkLocation(link);
        trackContactClick('phone', where);
        report('phone', where);
      } else if (WHATSAPP_HREF.test(href)) {
        if (isDesktopPointer() && !link.closest('[data-wa-direct]')) return;
        const where = linkLocation(link);
        trackContactClick('whatsapp', where);
        report('whatsapp', where);
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
