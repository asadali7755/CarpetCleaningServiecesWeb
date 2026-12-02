// Small Arabic-only building blocks for /ar pages (server components).
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icons";
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, HOURS, waHref } from "@/components/constants";
import { AR_LOCATIONS, AR_STEPS } from "@/lib/arData";

const MSG = "مرحباً، أحتاج إلى خدمة تنظيف سجاد.";

export function ArNav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/ar" className="nav-brand" aria-label="الحياة لتنظيف السجاد">
          <Image src="/images/alhaya-carpet-cleaning-services-dubai-logo.webp" alt="شعار الحياة لتنظيف السجاد" width={44} height={44} priority style={{ borderRadius: 10 }} />
          <span>
            <span className="brand-name">الحياة</span>
            <span className="brand-sub">لتنظيف السجاد</span>
          </span>
        </Link>
        <nav className="nav-menu">
          {AR_LOCATIONS.map((l) => (
            <Link key={l.slug} className="nav-link" href={`/ar/locations/${l.slug}`}>{l.name}</Link>
          ))}
          <a className="nav-link" href="/" hrefLang="en" lang="en">English</a>
          <a className="nav-phone-pill" href={`tel:${PHONE_TEL}`} dir="ltr"><Icon name="phone" /> {PHONE_DISPLAY}</a>
          <a className="btn-green" href={waHref(MSG)} target="_blank" rel="noopener">عرض سعر مجاني</a>
        </nav>
      </div>
    </header>
  );
}

export function ArFooter() {
  return (
    <footer className="ft">
      <div className="ft-in">
        <div className="ft-grid">
          <div className="ft-col ft-about">
            <p className="ft-h">الحياة لتنظيف السجاد</p>
            <p>غسيل السجاد والموكيت والسجاد العجمي في منزلك أو مكتبك في الشارقة وعجمان ودبي وأبوظبي وباقي الإمارات. فريق مدرَّب وتم التحقق من خلفيته، ومنتجات صديقة للبيئة وآمنة للأطفال والحيوانات الأليفة.</p>
          </div>
          <div className="ft-col">
            <p className="ft-h">المدن</p>
            <ul>
              {AR_LOCATIONS.map((l) => <li key={l.slug}><Link href={`/ar/locations/${l.slug}`}>تنظيف سجاد في {l.name}</Link></li>)}
              <li><a href="/" hrefLang="en" lang="en">English site</a></li>
            </ul>
          </div>
          <div className="ft-col">
            <p className="ft-h">تواصل معنا</p>
            <ul className="ft-contact">
              <li><a href={`tel:${PHONE_TEL}`} dir="ltr">{PHONE_DISPLAY}</a></li>
              <li><a href={waHref(MSG)} target="_blank" rel="noopener">واتساب</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li>يومياً من 8 صباحاً حتى 10 مساءً</li>
            </ul>
          </div>
        </div>
        <div className="ft-bottom">
          <span>© {new Date().getFullYear()} الحياة لتنظيف السجاد — خدمة تنظيف السجاد من <a href="https://servedubai.ae" target="_blank" rel="noopener">مدينة الحياة لخدمات تنظيف المباني</a>.</span>
          <span dir="ltr">carpetcleaningdubai.com</span>
        </div>
      </div>
    </footer>
  );
}

export function ArFab() {
  return (
    <>
      <div className="fab">
        <a className="fab-wa" href={waHref(MSG)} target="_blank" rel="noopener" aria-label="راسلنا على واتساب"><Icon name="whatsapp" /></a>
      </div>
      <div className="mbar">
        <a className="mbar-call" href={`tel:${PHONE_TEL}`}><Icon name="phone" /> اتصل الآن</a>
        <a className="mbar-wa" href={waHref(MSG)} target="_blank" rel="noopener"><Icon name="whatsapp" /> واتساب</a>
      </div>
    </>
  );
}

export function ArProcess({ title = "كيف تحجز؟" }: { title?: string }) {
  const icons = ["whatsapp", "clipboard", "shield", "sparkle"];
  return (
    <section className="rh-sec ps">
      <div className="rh-wrap">
        <div className="rh-head" data-reveal>
          <p className="rh-eyebrow">حجز بسيط</p>
          <h2 className="rh-h2">{title}</h2>
        </div>
        <ol className="ps-list" data-stagger>
          {AR_STEPS.map((s, i) => (
            <li key={s.t} className="ps-step">
              <span className="ps-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="ps-ic"><Icon name={icons[i]} /></span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ArCta({ title, text, msg = MSG }: { title: string; text: string; msg?: string }) {
  return (
    <section className="rh-sec rh-cta-sec">
      <div className="rh-wrap">
        <div className="rh-cta-card" data-reveal="zoom">
          <div className="rh-cta-media" aria-hidden="true">
            <Image src="/media/ba-extraction-after.jpg" alt="" fill sizes="(max-width:900px) 100vw, 40vw" />
          </div>
          <div className="rh-cta-copy">
            <h2>{title}</h2>
            <p>{text}</p>
            <div className="rh-cta">
              <a className="rb-gold" href={waHref(msg)} target="_blank" rel="noopener"><Icon name="whatsapp" /> عرض سعر مجاني</a>
              <a className="rb-ghost" href={`tel:${PHONE_TEL}`} dir="ltr">{PHONE_DISPLAY}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
