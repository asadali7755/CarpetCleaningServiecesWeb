import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CarpetBackdrop from "@/components/CarpetBackdrop";
import RevealInit from "@/components/RevealInit";
import PageHero from "@/components/PageHero";
import AutoVideo from "@/components/AutoVideo";
import { Icon } from "@/components/Icons";
import { ArNav, ArFooter, ArFab, ArProcess, ArCta } from "@/components/ar/ArParts";
import { AR_LOCATIONS, AR_SERVICES, AR_WHY, AR_HOME_FAQS } from "@/lib/arData";
import { LOCATIONS } from "@/lib/locationsData";
import { CLIPS } from "@/lib/media";
import { SITE_URL, PHONE_DISPLAY, PHONE_TEL, EMAIL, waHref } from "@/components/constants";

const TITLE = "شركة تنظيف سجاد في الإمارات | غسيل سجاد وموكيت في المنزل";
const DESC = "شركة تنظيف سجاد في الشارقة وعجمان ودبي وأبوظبي: غسيل السجاد والموكيت والسجاد العجمي في منزلك أو مكتبك، بمنتجات آمنة للأطفال. عرض سعر مجاني على واتساب.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE_URL}/ar`, languages: { ar: `${SITE_URL}/ar`, en: SITE_URL, "x-default": SITE_URL } },
  openGraph: { title: TITLE, description: DESC, url: `${SITE_URL}/ar`, locale: "ar_AE" },
};

export default function ArHome() {
  const clip = CLIPS.rug;
  const img = (slug: string) => LOCATIONS.find((x) => x.slug === slug)?.image ?? "/emirates/dubai.webp";
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: "الحياة لتنظيف السجاد",
    inLanguage: "ar",
    url: `${SITE_URL}/ar`,
    telephone: PHONE_TEL,
    email: EMAIL,
    description: DESC,
    areaServed: AR_LOCATIONS.map((l) => ({ "@type": "City", name: l.name })),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "ar",
    mainEntity: AR_HOME_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const msg = "مرحباً، أحتاج إلى خدمة تنظيف سجاد.";

  return (
    <div className="page rp rp-carpet">
      <CarpetBackdrop variant="royal" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ArNav />
      <main>
        <PageHero
          variant="split"
          crumbs={[{ label: "الرئيسية" }]}
          eyebrow="الشارقة · عجمان · دبي · أبوظبي"
          title="شركة تنظيف سجاد في الإمارات — غسيل السجاد والموكيت في منزلك"
          lead="نغسل السجاد والموكيت والسجاد العجمي في منزلك أو مكتبك دون أن تنقله إلى أي مكان. يصل إليك فريق مدرَّب وتم التحقق من خلفيته، ويعمل بمنتجات صديقة للبيئة وآمنة للأطفال والحيوانات الأليفة. تتوفر غالباً مواعيد في نفس اليوم، وعرض السعر مجاني على واتساب."
          actions={
            <>
              <a className="rb-gold" href={waHref(msg)} target="_blank" rel="noopener"><Icon name="whatsapp" /> عرض سعر مجاني</a>
              <a className="rb-line" href={`tel:${PHONE_TEL}`} dir="ltr"><Icon name="phone" /> {PHONE_DISPLAY}</a>
            </>
          }
          chips={["غسيل سجاد", "موكيت", "سجاد عجمي", "إزالة البقع والروائح"]}
          media={
            <div className="ph-frame ph-frame-video">
              <AutoVideo src={clip.src} poster={clip.poster} label="فيديو حقيقي من عملنا" eager />
              <span className="rh-live"><i /> فيديو حقيقي من عملنا</span>
              <span className="ph-float-card"><Icon name="leaf" /> منتجات آمنة للأطفال والحيوانات الأليفة</span>
            </div>
          }
        />

        <section className="hl">
          <div className="rh-wrap">
            <ul className="hl-grid" data-stagger>
              {AR_WHY.map((h) => (
                <li key={h.t} className="hl-card">
                  <span className="rh-ic"><Icon name="check" /></span>
                  <b>{h.t}</b>
                  <p>{h.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rh-sec">
          <div className="rh-wrap">
            <div className="rh-head" data-reveal>
              <p className="rh-eyebrow">خدماتنا</p>
              <h2 className="rh-h2">خدمات تنظيف السجاد والموكيت</h2>
            </div>
            <ul className="hl-grid" data-stagger>
              {AR_SERVICES.map((s) => (
                <li key={s.t} className="hl-card">
                  <span className="rh-ic"><Icon name={s.icon} /></span>
                  <b>{s.t}</b>
                  <p>{s.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rh-sec rh-areas">
          <div className="rh-wrap">
            <div className="rh-head" data-reveal>
              <p className="rh-eyebrow">المدن</p>
              <h2 className="rh-h2">شركة تنظيف سجاد في مدينتك</h2>
            </div>
            <div className="rh-area-grid">
              {AR_LOCATIONS.map((l) => (
                <Link key={l.slug} href={`/ar/locations/${l.slug}`} className="rh-area" data-reveal="zoom">
                  <Image src={img(l.slug)} alt={`تنظيف سجاد في ${l.name}`} fill sizes="(max-width:600px) 50vw,(max-width:1000px) 33vw,25vw" />
                  <span className="rh-area-body">
                    <b>تنظيف سجاد في {l.name}</b>
                    <small><Icon name="pin" /> {l.areas.slice(0, 3).join("، ")}</small>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ArProcess />

        <section className="rh-sec fq">
          <div className="rh-wrap fq-grid">
            <div className="fq-head" data-reveal="right">
              <p className="rh-eyebrow">أسئلة شائعة</p>
              <h2 className="rh-h2">أسئلة عن تنظيف السجاد</h2>
              <p className="rh-sub">لم تجد جوابك؟ راسلنا على واتساب.</p>
            </div>
            <div className="fq-list" data-stagger>
              {AR_HOME_FAQS.map((f, i) => (
                <details className="rh-qa fq-item" key={f.q} open={i === 0}>
                  <summary><span className="fq-n">{String(i + 1).padStart(2, "0")}</span>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <ArCta title="هل سجادتك بحاجة إلى غسيل؟" text="أرسل صورة السجادة وقياسها التقريبي على واتساب، ونرد عليك بعرض سعر مجاني وموعد يصل فيه الفريق إليك." />
      </main>
      <ArFooter />
      <ArFab />
      <RevealInit />
    </div>
  );
}
