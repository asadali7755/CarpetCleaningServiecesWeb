import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

// Emails the lead inbox when a visitor clicks WhatsApp or Call on the site,
// like servedubai.ae does ("WhatsApp click on servedubai.ae — /page"). Those
// leads never pass through a form, so without this nobody would know.
const LEADS_FROM = process.env.ENQUIRY_FROM || 'Carpet Cleaning Dubai Website <leads@mail.marblepro.ae>';
const LEADS_TO = process.env.ENQUIRY_TO || 'marbleprodxb@gmail.com';
const ALLOWED_HOSTS = ['carpetcleaningdubai.com', 'www.carpetcleaningdubai.com', 'localhost', '127.0.0.1'];
const BOT = /bot|crawl|spider|lighthouse|headless|slurp|preview|pagespeed|gtmetrix/i;

const hourly = new Map<string, number[]>();
const recent = new Map<string, number>();

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  try {
    const host = new URL(origin).hostname;
    return ALLOWED_HOSTS.includes(host) || host.endsWith('.hostingersite.com');
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false }, { status: 403 });
  const ua = req.headers.get('user-agent') || '';
  if (BOT.test(ua)) return NextResponse.json({ ok: true, skipped: 'bot' });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const type = body.type === 'phone' ? 'phone' : body.type === 'whatsapp' ? 'whatsapp' : '';
  if (!type) return NextResponse.json({ ok: false }, { status: 400 });
  const page = clean(body.page, 200) || '/';
  const where = clean(body.where, 60) || '—';
  const from = clean(body.from, 200) || '—';

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  // Same visitor, same button, same page within 10 minutes = one email.
  const key = `${ip}|${type}|${page}`;
  if (now - (recent.get(key) || 0) < 10 * 60 * 1000) return NextResponse.json({ ok: true, skipped: 'dup' });
  recent.set(key, now);
  // At most 12 click emails per visitor per hour.
  const list = (hourly.get(ip) || []).filter((t) => now - t < 3600 * 1000);
  list.push(now);
  hourly.set(ip, list);
  if (list.length > 12) return NextResponse.json({ ok: true, skipped: 'limit' });

  const label = type === 'whatsapp' ? 'WhatsApp click' : 'Call click';
  const device = /mobile|android|iphone/i.test(ua) ? 'Phone' : 'Desktop';
  const time = new Date().toLocaleString('en-AE', { timeZone: 'Asia/Dubai' });
  try {
    const resend = new Resend(process.env.RESEND_API_KEY!);
    const { error } = await resend.emails.send({
      from: LEADS_FROM,
      to: LEADS_TO,
      subject: `${label} on carpetcleaningdubai.com — ${page}`.replace(/[\r\n]/g, ' '),
      html: `<div style="font-family:sans-serif;max-width:480px;padding:20px;border-top:4px solid #C9A227;background:#fffbf3">
        <h3 style="margin:0 0 12px">${label} on carpetcleaningdubai.com</h3>
        <p style="margin:4px 0"><b>Page:</b> ${esc(page)}</p>
        <p style="margin:4px 0"><b>Button on page:</b> ${esc(where)}</p>
        <p style="margin:4px 0"><b>Came from:</b> ${esc(from)}</p>
        <p style="margin:4px 0"><b>Device:</b> ${device}</p>
        <p style="margin:4px 0"><b>Time (Dubai):</b> ${esc(time)}</p>
        <p style="margin:12px 0 0;font-size:12px;color:#666">A visitor tapped the button. Check WhatsApp / missed calls on 055 127 5545.</p></div>`,
    });
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('click email error:', err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
