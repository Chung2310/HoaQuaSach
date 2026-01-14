'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  Package,
  FileText,
  MessageSquare,
  LogOut,
  Users,
  ShoppingCart,
  Settings,
  Leaf,
} from 'lucide-react';
import { FruitIcon } from '../icons';
import { useAuth } from '../auth/use-auth';

const navItems = [
  { href: '/admin/dashboard', label: 'Tổng quan', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Sản phẩm', icon: Package },
  { href: '/admin/news', label: 'Bài viết', icon: FileText },
  { href: '/admin/orders', label: 'Đơn hàng', icon: ShoppingCart, badge: '3' },
  { href: '/admin/customers', label: 'Khách hàng', icon: Users },
  { href: '/admin/contacts', label: 'Liên hệ', icon: MessageSquare },
];

const settingsNav = [
    { href: '/admin/settings', label: 'Cài đặt', icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/admin/login');
  };

  return (
    <aside className="w-64 flex-shrink-0 border-r bg-background flex flex-col hidden lg:flex">
      <div className="h-16 flex items-center px-6 border-b">
         <Link href="/" className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                <Leaf />
            </div>
            <h1 className="text-lg font-bold tracking-tight">Sạch Mart</h1>
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
             <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Menu chính</p>
            {navItems.map((item) => (
                <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer text-text-main hover:bg-secondary/50',
                  pathname === item.href
                    ? 'bg-secondary font-medium'
                    : 'text-text-main'
                )}
              >
                <item.icon className="h-6 w-6" />
                <span>{item.label}</span>
                {item.badge && <span className="ml-auto bg-primary/20 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">{item.badge}</span>}
              </Link>
            ))}
        </div>
         <div className="flex flex-col gap-1 mt-auto">
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Hệ thống</p>
            {settingsNav.map((item) => (
                 <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer text-text-main hover:bg-secondary/50',
                    pathname === item.href
                        ? 'bg-secondary font-medium'
                        : 'text-text-main'
                    )}
                >
                    <item.icon className="h-6 w-6" />
                    <span>{item.label}</span>
                </Link>
            ))}
            <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer text-text-main hover:bg-red-50 hover:text-red-600 mt-2" onClick={handleLogout}>
                <LogOut className="h-6 w-6" />
                <span>Đăng xuất</span>
            </button>
        </div>
      </div>
       <div className="p-4 border-t">
         {user && (
          <div className="flex items-center gap-3">
             <div className="size-10 rounded-full bg-cover bg-center" style={{backgroundImage: `url(${user.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'})`}}></div>
            <div className='truncate'>
              <p className="text-sm font-bold truncate">{user.displayName || "Admin"}</p>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}