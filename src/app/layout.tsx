
import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { FirebaseClientProvider } from '@/firebase';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { LayoutBody } from '@/components/layout/layout-body';
import { CartProviderWrapper } from '@/lib/cart';


export const metadata: Metadata = {
  title: 'Sạch Mart',
  description: 'Cửa hàng trái cây tươi ngon, an toàn.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Sạch Mart",
    "url": "https://sachmart.com/logo.png", // Replace with your actual domain
    "logo": "https://sachmart.com/logo.png" // Replace with your actual domain
  };

  return (
    <html lang="vi" className="light">
      <head>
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
          <CartProviderWrapper>
            <LayoutBody>
              {children}
            </LayoutBody>
            <Toaster />
          </CartProviderWrapper>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
