import "@fontsource-variable/unbounded";
import "@fontsource-variable/manrope";
import "./globals.css";

import Link from "next/link";
import Script from "next/script";
import { Menu } from "lucide-react";
import { EMAIL } from "../lib/data";
import Analytics from "../components/analytics";

export const metadata = {
  title: "TecnoTwoStudio | Web Design & Video Editing",
  description: "Studio creativo di due persone: siti web e montaggio video per aziende e creator.",
};

const GA_ID = "G-PKT6WVQFXE";
const nav = [
  ["/web-design/", "Web Design"],
  ["/video-editing/", "Video Editing"],
  ["/portfolio/", "Portfolio"],
  ["/chi-siamo/", "Chi siamo"],
  ["/contatti/", "Contatti"],
] as const;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <a className="skip-link" href="#main-content">Salta al contenuto principale</a>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());gtag('config','${GA_ID}',{send_page_view:false});`}
        </Script>
        <Analytics gaId={GA_ID} />

        <header className="flex justify-between items-center p-5">
          <Link href="/" className="logo flex gap-2 items-center" aria-label="TecnoTwoStudio, homepage">
            <img src="/icon.svg" alt="" width={28} height={28} />
            <span>TecnoTwo</span>
          </Link>

          <nav className="hidden md:flex gap-6" aria-label="Navigazione principale">
            {nav.map(([href, label]) => <Link key={href} href={href} className="py-2">{label}</Link>)}
          </nav>

          <details className="md:hidden relative">
            <summary aria-label="Apri o chiudi il menu di navigazione" className="list-none cursor-pointer p-2 rounded focus-visible:outline">
              <Menu aria-hidden="true" />
            </summary>
            <nav aria-label="Navigazione mobile" className="absolute right-0 z-10 flex flex-col bg-black border border-neutral-700 p-4 w-48">
              {nav.map(([href, label]) => <Link key={href} href={href} className="py-3">{label}</Link>)}
            </nav>
          </details>
        </header>

        <main id="main-content" tabIndex={-1}>{children}</main>

        <footer className="wrap flex flex-wrap gap-6 text-sm text-neutral-400">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <Link href="/privacy/">Privacy</Link>
        </footer>
      </body>
    </html>
  );
}
