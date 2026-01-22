'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

// This page is now a fallback redirect. The main login is at /admin.
export default function LoginPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/admin');
  }, [router]);

  return (
     <div className="flex h-screen items-center justify-center bg-secondary/30">
        <div className="flex flex-col items-center gap-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
            </div>
            <p className="mt-4 text-muted-foreground">Đang chuyển hướng...</p>
        </div>
    </div>
  );
}
