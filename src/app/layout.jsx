import "./globals.css";

const SITE_URL = "https://www.tinashebasil.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tinashe Dzikiti — Software Engineer, AI Engineer & Web Developer",
  description:
    "Official portfolio of Tinashe Dzikiti (Tinashe Basil Dzikiti) — Software Engineer, AI Engineer, and Full-Stack Web Developer specializing in React, Next.js, Python, Django, and Machine Learning.",
  keywords: [
    "Tinashe Dzikiti",
    "Tinashe Basil Dzikiti",
    "Software Engineer",
    "AI Engineer",
    "Full-Stack Web Developer",
    "React Developer",
    "Python Developer",
    "Django",
    "Harare Zimbabwe",
  ],
  authors: [{ name: "Tinashe Basil Dzikiti", url: SITE_URL }],
  creator: "Tinashe Basil Dzikiti",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Tinashe Dzikiti — Software Engineer, AI Engineer & Web Developer",
    description:
      "Official portfolio of Tinashe Dzikiti (Tinashe Basil Dzikiti) — Software Engineer, AI Engineer & Full-Stack Web Developer.",
    siteName: "Tinashe Dzikiti",
    locale: "en_US",
    images: [
      {
        url: "/Smeeks_Logo.png",
        width: 512,
        height: 512,
        alt: "Tinashe Dzikiti Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@_T_Basil",
    title: "Tinashe Dzikiti — Software Engineer, AI Engineer & Web Developer",
    description:
      "Official portfolio of Tinashe Dzikiti (Tinashe Basil Dzikiti) — Software Engineer, AI Engineer & Full-Stack Web Developer.",
    images: ["/Smeeks_Logo.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Tinashe Dzikiti",
      alternateName: "Tinashe Basil Dzikiti",
      url: SITE_URL,
      email: "mailto:sirbasil.1000@gmail.com",
      jobTitle: "Software Engineer, AI Engineer & Web Developer",
      description:
        "Software Engineer, AI Engineer, and Full-Stack Web Developer based in Harare, Zimbabwe.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Harare",
        addressCountry: "ZW",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Zimbabwe",
      },
      sameAs: [
        "https://github.com/Smeeks01only",
        "https://www.linkedin.com/in/tinashe-dzikiti-a660092a2",
        "https://x.com/_T_Basil",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Tinashe Dzikiti",
      description: "Personal portfolio website of Tinashe Basil Dzikiti",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

const themeScript = `
  (function() {
    try {
      var storedTheme = localStorage.getItem('theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/Smeeks_Logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
