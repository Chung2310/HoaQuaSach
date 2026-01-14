
'use client';

import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { FirebaseClientProvider } from '@/firebase';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { usePathname } from 'next/navigation';

// Metadata needs to be exported from a server component or a layout file.
// Since we are converting this to a client component, we'll handle metadata differently.
// However, for this change, we are keeping it simple.
// export const metadata: Metadata = {
//   title: 'Sạch Mart',
//   description: 'Cửa hàng trái cây tươi ngon, an toàn.',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/admin');

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Sạch Mart",
    "url": "https://sachmart.com", // Replace with your actual domain
    "logo": "https://sachmart.com/logo.png" // Replace with your actual domain
  };

  return (
    <html lang="vi" className="light">
      <head>
        <title>Sạch Mart</title>
        <meta name="description" content="Cửa hàng trái cây tươi ngon, an toàn." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700;900&family=Noto+Sans:wght@400;500;700;900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background text-text-main font-body antialiased overflow-x-hidden'
        )}
      >
        <FirebaseClientProvider>
          {!isAdminPage && <Header />}
          <main className={cn(!isAdminPage && "flex-grow")}>{children}</main>
          {!isAdminPage && <Footer />}
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
