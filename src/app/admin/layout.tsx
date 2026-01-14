'use client';

import { useAuth } from '@/components/auth/use-auth';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
  }, [user, loading, router, pathname]);

  if (loading && pathname !== '/admin/login') {
    return (
      <div className="flex min-h-screen">
        <div className="w-64 border-r p-4 space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
        </div>
        <div className="flex-1 p-8">
            <Skeleton className="h-12 w-1/2 mb-8" />
            <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }
  
  if (pathname === '/admin/login') {
      return <>{children}</>
  }

  if (!user) {
    return null; // or a redirect component
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <AdminSidebar />
      <main className="flex-1 p-8 bg-secondary/30">{children}</main>
    </div>
  );
}
