// ============================================================
//  SOLARIS ENERGY — layout.tsx
//  Paste this file at: src/app/layout.tsx
// ============================================================

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title:       'SOLARIS ENERGY — Premium Solar Energy Company Pakistan',
  description: 'Solaris Energy Pakistan - Premium solar energy solutions for homes, businesses, and industries. Save up to 90% on electricity bills.',
  keywords:    'solar energy Pakistan, solar panels Lahore, net metering, solar installation, AEDB certified',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* FontAwesome — icons used throughout the site */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        {/* AOS — animate on scroll */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
