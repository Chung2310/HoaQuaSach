
'use client';

import { Suspense } from 'react';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { cn } from '@/lib/utils';

export function LayoutBody({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/admin');

  return (
    <>
      {!isAdminPage && <Suspense><Header /></Suspense>}
      <main className={cn(!isAdminPage && "flex-grow")}>{children}</main>
      {!isAdminPage && <Footer />}
    </>
  );
}
