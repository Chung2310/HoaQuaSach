'use client';

import { useAuth } from '@/components/auth/use-auth';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Menu, Search, Bell, HelpCircle } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"


export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
  }, [user, loading, router, pathname]);

  if (loading && pathname !== '/admin/login') {
    return (
      <div className="flex min-h-screen">
        <div className="w-64 border-r p-4 space-y-4 hidden lg:block">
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
    return null;
  }
  
  const getPageTitle = () => {
    switch (pathname) {
      case '/admin/dashboard':
        return 'Tổng quan';
      case '/admin/products':
        return 'Quản lý Sản phẩm';
      case '/admin/news':
        return 'Quản lý Tin tức';
      case '/admin/contacts':
        return 'Hòm thư liên hệ';
      default:
        return 'Admin';
    }
  }

  return (
    <div className="flex h-screen w-full overflow-hidden">
        <AdminSidebar />
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
                <button className="lg:hidden fixed top-4 left-4 z-50">
                    <Menu/>
                </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
                 <AdminSidebar />
            </SheetContent>
        </Sheet>

      <main className="flex-1 flex flex-col h-full relative overflow-hidden">
          <header className="h-16 border-b bg-background/80 backdrop-blur-sm px-6 flex items-center justify-between shrink-0 z-10 sticky top-0">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="lg:hidden -ml-2" onClick={() => setIsSheetOpen(true)}>
                    <Menu />
                </Button>
                <h2 className="font-bold text-xl tracking-tight">{getPageTitle()}</h2>
            </div>
            <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center bg-secondary rounded-lg h-10 px-3 w-64 focus-within:ring-2 ring-primary/50 transition-shadow">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <input className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-muted-foreground/70" placeholder="Tìm kiếm..." type="text"/>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="relative">
                        <Bell className="h-5 w-5"/>
                        <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border border-white"></span>
                    </Button>
                    <Button variant="ghost" size="icon">
                        <HelpCircle className="h-5 w-5"/>
                    </Button>
                </div>
            </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-20">
            <div className="max-w-7xl mx-auto">
                {children}
            </div>
        </div>
      </main>
    </div>
  );
}