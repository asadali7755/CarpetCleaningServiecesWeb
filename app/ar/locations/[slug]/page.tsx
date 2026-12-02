import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import CarpetBackdrop from "@/components/CarpetBackdrop";
import RevealInit from "@/components/RevealInit";
import PageHero from "@/components/PageHero";
import AutoVideo from "@/components/AutoVideo";
import { Icon } from "@/components/Icons";
import { ArNav, ArFooter, ArFab, ArProcess, ArCta } from "@/components/ar/ArParts";
import { AR_LOCATIONS, AR_WHY, getArLocation } from "@/lib/arData";
import { CLIPS } from "@/lib/media";
import { SITE_URL, PHONE_DISPLAY, PHONE_TEL, EMAIL, waHref } from "@/components/constants";

export const dynamicParams = false;

export function generateStaticParams() {
  return AR_LOCATIONS.map((l) => ({ slug: l.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const l = getArLocation(slug);
  if (!l) return {};
  const url = `${SITE_URL}/ar/locations/${l.slug}`;
  const en = `${SITE_URL}/locations/${l.slug}`;
  return {
    title: l.title,
    description: l.metaDesc,
    alternates: { canonical: url, languages: { ar: url, en, "x-default": en } },
    openGraph: { title: l.title, description: l.metaDesc, url, locale: "ar_AE", images: [{ url: CLIPS[l.clip].poster, alt: l.name }] },
  };
}

export default async function ArLocationPage({ params }: { params: Params }) {
  const { slug } = await params;
  const l = getArLocation(slug);
  if (!l) notFound();
  const url = `${SITE_URL}/ar/locations/${l.slug}`;
  const clip = CLIPS[l.clip];
  const msg = `مرحباً، أحتاج إلى تنظيف سجاد في ${l.name}.`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `تنظيف سجاد في ${l.name}`,
    serviceType: "تنظيف السجاد",
    inLanguage: "ar",
    description: l.intro,
    url,
    provider: { "@type": "LocalBusiness", "@id": `${SITE_URL}/#business`, name: "الحياة لتنظيف السجاد", telephone: PHONE_TEL, email: EMAIL, url: SITE_URL },
    areaServed: { "@type": "Place", name: l.name, addressCountry: "AE" },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "ar",
    mainEntity: l.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/ar` },
      { "@type": "ListItem", position: 2, name: l.name, item: url },
    ],
  };

  return (
    <div className="page rp rp-carpet">
      <CarpetBackdrop variant="mashrabiya" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ArNav />

      <main>
        <PageHero
          variant="split"
          crumbs={[{ label: "الرئيسية", href: "/ar" }, { label: l.name }]}
          eyebrow={`تنظيف سجاد · ${l.name}`}
          title={l.h1}
          lead={l.intro}
          actions={
            <>
              <a className="rb-gold" href={waHref(msg)} target="_blank" rel="noopener"><Icon name="whatsapp" /> عرض سعر مجاني</a>
              <a className="rb-line" href={`tel:${PHONE_TEL}`} dir="ltr"><Icon name="phone" /> {PHONE_DISPLAY}</a>
            </>
          }
          chips={l.chips}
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

        <section className="rh-sec ch">
          <div className="rh-wrap">
            {l.sections.map((s, i) => (
              <article className="ch-row" key={s.h2}>
                <header className="ch-head" data-reveal="right">
                  <span className="ch-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h2>{s.h2}</h2>
                </header>
                <div className="ch-body ch-wide">
                  <div>{s.paras.map((p, j) => <p key={j} data-reveal="blur">{p}</p>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rh-sec">
          <div className="rh-wrap">
            <div className="rh-head" data-reveal>
              <p className="rh-eyebrow">المناطق</p>
              <h2 className="rh-h2">مناطق {l.name} التي نخدمها</h2>
            </div>
            <ul className="nb-grid" data-stagger>
              {l.areas.map((a) => <li key={a}><Icon name="pin" /> {a}</li>)}
            </ul>
          </div>
        </section>

        <ArProcess title={`كيف تحجز تنظيف السجاد في ${l.name}؟`} />

        <section className="rh-sec fq">
          <div className="rh-wrap fq-grid">
            <div className="fq-head" data-reveal="right">
              <p className="rh-eyebrow">أسئلة شائعة</p>
              <h2 className="rh-h2">أسئلة عن تنظيف السجاد في {l.name}</h2>
              <p className="rh-sub">لم تجد جوابك؟ راسلنا على واتساب.</p>
            </div>
            <div className="fq-list" data-stagger>
              {l.faqs.map((f, i) => (
                <details className="rh-qa fq-item" key={f.q} open={i === 0}>
                  <summary><span className="fq-n">{String(i + 1).padStart(2, "0")}</span>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="rh-sec">
          <div className="rh-wrap">
            <div className="rh-head" data-reveal>
              <p className="rh-eyebrow">مدن أخرى</p>
              <h2 className="rh-h2">نخدم أيضاً</h2>
            </div>
            <ul className="nb-grid" data-stagger>
              {AR_LOCATIONS.filter((x) => x.slug !== l.slug).map((x) => (
                <li key={x.slug}><Link href={`/ar/locations/${x.slug}`}><Icon name="pin" /> تنظيف سجاد في {x.name}</Link></li>
              ))}
              <li><a href={`/locations/${l.slug}`} hrefLang="en" lang="en"><Icon name="pin" /> English page</a></li>
            </ul>
          </div>
        </section>

        <ArCta title={`تنظيف سجاد في ${l.name}؟`} text={`أرسل صورة السجادة وموقعك في ${l.name} على واتساب، ونرد عليك بعرض سعر مجاني وموعد يصل فيه الفريق إليك.`} msg={msg} />
      </main>

      <ArFooter />
      <ArFab />
      <RevealInit />
    </div>
  );
}
