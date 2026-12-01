import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { HOME_DESCRIPTION, SITE_NAME, SITE_URL } from "./seo";

const raleway = localFont({
  src: "./fonts/raleway-latin.woff2",
  variable: "--font-raleway",
  weight: "300 700",
  display: "swap",
});

// Site-wide defaults. Each page sets its own title, description, and canonical URL
// with pageMetadata() from ./seo, so no page inherits the homepage's canonical.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: HOME_DESCRIPTION,
  openGraph: {
    title: SITE_NAME,
    description: HOME_DESCRIPTION,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: SITE_NAME,
    creator: "@jamesfoote",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function () {
              if (window.location.hostname !== "jameswfoote.github.io") return;
              var path = window.location.pathname.replace(/^\\/personalsite(?=\\/|$)/, "");
              var targetPath = path || "/";
              var target = "https://jamesfoote.org" + targetPath + window.location.search + window.location.hash;
              window.location.replace(target);
            })();`,
          }}
        />
        {/* iOS Safari can show a blank page when a PDF is the first thing a new tab
            loads. On iPhone and iPad, links to the site's own PDFs open
            /papers/open/ in the new tab instead, and that page then loads the PDF
            in the same tab. Other browsers and crawlers follow the links as written. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function () {
              var ua = navigator.userAgent;
              var isIOS = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
              if (!isIOS) return;
              document.addEventListener("click", function (event) {
                if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                var link = event.target && event.target.closest ? event.target.closest('a[target="_blank"][href^="/papers/"][href$=".pdf"]') : null;
                if (!link) return;
                var name = link.getAttribute("href").slice(8);
                if (!/^[A-Za-z0-9][A-Za-z0-9._-]*[.]pdf$/.test(name)) return;
                event.preventDefault();
                window.open("/papers/open/?f=" + encodeURIComponent(name), "_blank", "noopener");
              });
            })();`,
          }}
        />
      </head>
      <body
        className={`${raleway.variable} antialiased`}
        style={{ fontFamily: 'var(--font-raleway), Arial, sans-serif' }}
      >
        {children}
      </body>
    </html>
  );
}
