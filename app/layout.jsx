// app/layout.jsx
// ─────────────────────────────────────────────────────
// The root layout — wraps every page in the app.
//
// THIS IS WHERE THE MAGIC HAPPENS:
// This file reads the business config and injects
// the business's colours as CSS variables and their
// fonts as Google Fonts links into the <head>.
//
// This means every component on the page automatically
// gets the right colours and fonts for the business
// without any component needing to know which business
// it's rendering for.
//
// HOW THEMING WORKS:
// 1. getBusinessConfig() reads NEXT_PUBLIC_BUSINESS_ID
// 2. We build a style string from business.colors
// 3. That style string sets CSS variables on :root
// 4. Every component uses var(--clr-primary) etc.
// 5. Change the business config colors → whole site recolours
// ─────────────────────────────────────────────────────

import './globals.css';
import './themes/grill.css';
import { getBusinessConfig } from '@/data/businesses';

// Next.js reads this and puts the right <meta> tags
// in the <head> automatically.
// The actual values come from the business config's seo object.
export async function generateMetadata() {
  // Get the business config for this deployment
  const business = getBusinessConfig();

  // Address used to make image links absolute. Falls back to
  // the Vercel address until the business has its own domain.
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl = business.seo.url || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000');

  return {
    metadataBase: new URL(siteUrl),
    title:       business.seo.title,
    description: business.seo.description,
    keywords:    business.seo.keywords,
    robots:      'index, follow',
    openGraph: {
      title:       business.seo.title,
      description: business.seo.description,
      url:         siteUrl,
      siteName:    business.name,
      images: [{ url: business.seo.ogImage, width: 1200, height: 630 }],
      type: 'website',
    },
    twitter: {
      card:        'summary_large_image',
      title:       business.name,
      description: business.seo.description,
      images:      [business.seo.ogImage],
    },
  };
}

// The viewport export is separate from metadata in Next.js 14.
// This sets the browser theme colour (the colour of the
// browser chrome on mobile devices).
export async function generateViewport() {
  const business = getBusinessConfig();
  return {
    themeColor: business.seo.themeColor,
  };
}

// RootLayout wraps every page.
// `children` = the content from app/page.jsx.
export default function RootLayout({ children }) {
  // Get the business config for this Vercel deployment.
  // On The Kunafe Connoisseur's Vercel project:
  //   NEXT_PUBLIC_BUSINESS_ID = 'kunafeconnoisseur'
  // On Sugar & Spice's Vercel project:
  //   NEXT_PUBLIC_BUSINESS_ID = 'sugarnspice'
  const business = getBusinessConfig();

  // ── Build the Google Fonts URL ─────────────────────
  // We load two fonts per business:
  //   1. Display font (headings) — e.g. Cormorant Garamond
  //   2. Body font (paragraphs, UI) — e.g. Jost
  // The font names come from the business config.
  const fontsUrl = `https://fonts.googleapis.com/css2?family=${business.fonts.display}&family=${business.fonts.body}&display=swap`;

  // ── Build the CSS variables string ─────────────────
  // This string gets injected as a <style> tag into <head>.
  // It overrides the default CSS variables in globals.css
  // with the actual business colours and fonts.
  //
  // Example output for Kunafe Connoisseur:
  //   :root {
  //     --clr-primary: #8B7340;
  //     --clr-bg: #F5F0E4;
  //     --font-display: 'Cormorant Garamond', Georgia, serif;
  //     ...
  //   }
  const cssVariables = `
    :root {
      --clr-primary:       ${business.colors.primary};
      --clr-primary-light: ${business.colors.primaryLight};
      --clr-primary-pale:  ${business.colors.primaryPale};
      --clr-bg:            ${business.colors.background};
      --clr-bg-alt:        ${business.colors.backgroundAlt};
      --clr-dark:          ${business.colors.dark};
      --clr-dark-alt:      ${business.colors.darkAlt};
      --clr-text:          ${business.colors.text};
      --clr-text-muted:    ${business.colors.textMuted};
      --clr-accent:        ${business.colors.accent};
      --clr-accent-light:  ${business.colors.accentLight};
      --clr-white:         ${business.colors.white};
      --font-display:      ${business.fonts.displayName};
      --font-body:         ${business.fonts.bodyName};
    }
  `;

  return (
    <html lang="en">
      <head>
        {/* Load Google Fonts for this business */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href={fontsUrl} rel="stylesheet" />

        {/*
          Inject business CSS variables.
          dangerouslySetInnerHTML is needed here because we're
          injecting a raw CSS string. This is safe because the
          values come from our own config files, not user input.
        */}
        <style dangerouslySetInnerHTML={{ __html: cssVariables }} />

        {/* Favicon: the business's own icon file, or an emoji */}
        <link
          rel="icon"
          href={business.icon || `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>${business.favicon || '🍽️'}</text></svg>`}
        />
      </head>
      {/* A theme is an optional stylesheet in app/themes */}
      <body data-theme={business.theme}>
        {/*
          children = everything in app/page.jsx.
          The CSS variables injected above apply to all
          children automatically via CSS inheritance.
        */}
        {children}
      </body>
    </html>
  );
}