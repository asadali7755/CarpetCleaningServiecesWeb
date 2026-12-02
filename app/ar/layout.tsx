import { Cairo } from "next/font/google";

// Arabic pages share the site's root layout (lang="en"), so the language and
// direction are set on a wrapper; each page also names its language in its
// metadata and in hreflang links.
const cairo = Cairo({ subsets: ["arabic", "latin"], weight: ["400", "700"], display: "swap", variable: "--font-ar" });

export default function ArLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="ar" dir="rtl" className={`ar-rtl ${cairo.variable}`}>
      {children}
    </div>
  );
}
