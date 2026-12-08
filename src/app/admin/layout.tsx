'use client';
import { useUser } from '@/lib/session';

import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { Skeleton } from '@/components/ui/skeleton';
import { Menu } from 'lucide-react';
import { AdminHeader } from '@/components/admin/admin-header';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"


export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading: loading } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  useEffect(() => {
    // Nếu chưa hết loading, hoặc đã có user, hoặc đang ở trang login/chuyển hướng thì không làm gì
    if (loading || user || pathname === '/admin/login' || pathname === '/admin') {
      return;
    }
    // Nếu không có user và không ở trang login, chuyển hướng về trang login
    router.push('/admin/login');

  }, [user, loading, router, pathname]);

  // Các trang /admin và /admin/login không cần layout quản trị
  if (pathname === '/admin' || pathname === '/admin/login') {
      return <>{children}</>
  }

  // Hiển thị skeleton loading khi đang xác thực
  if (loading) {
    return (
      <div className="flex min-h-screen bg-secondary/50">
        <div className="w-64 border-r p-4 space-y-4 hidden lg:block bg-card">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
        </div>
        <div className="flex-1 p-8">
            <Skeleton className="h-16 w-full mb-8" />
            <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }
  
  // Nếu không có user, không hiển thị gì cho đến khi useEffect chuyển hướng
  if (!user) {
    return null;
  }
  
  // Nếu đã đăng nhập, hiển thị layout quản trị
  return (
    <div className="flex h-screen w-full overflow-hidden bg-secondary/30">
        <AdminSidebar />
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
                <button type="button" aria-label="Mở menu quản trị" onClick={() => setIsSheetOpen(true)} className="lg:hidden fixed top-4 left-4 z-50 rounded-md p-2 bg-background shadow-sm">
                    <Menu className="h-5 w-5" />
                </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0 bg-card">
                 <AdminSidebar className="flex h-full border-r-0" onNavigate={() => setIsSheetOpen(false)} />
            </SheetContent>
        </Sheet>

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <AdminHeader />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
                {children}
            </div>
        </main>
      </div>
    </div>
  );
}
