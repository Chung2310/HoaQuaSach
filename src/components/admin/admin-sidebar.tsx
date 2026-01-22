'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { useAuth, useUser } from '@/firebase';
import { cn } from '@/lib/utils';
import {
  LayoutGrid,
  Package,
  FileText,
  LogOut,
  Users,
  ShoppingCart,
  Settings,
  Leaf,
} from 'lucide-react';
import Image from 'next/image';

const navItems = [
  { href: '/admin/dashboard', label: 'Tổng quan', icon: LayoutGrid },
  { href: '/admin/products', label: 'Sản phẩm', icon: Package },
  { href: '/admin/news', label: 'Bài viết', icon: FileText },
  { href: '/admin/orders', label: '#', label: 'Đơn hàng', icon: ShoppingCart, badge: '3' },
  { href: '/admin/customers', label: '#', label: 'Khách hàng', icon: Users },
];

const settingsNav = [
    { href: '#', label: 'Cài đặt', icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const { user } = useUser();

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    router.push('/admin/login');
  };

  return (
    <aside className="w-64 flex-shrink-0 border-r bg-card flex-col hidden lg:flex">
      <div className="h-16 flex items-center px-6 border-b">
         <Link href="/" className="flex items-center gap-2 text-foreground">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
                <Leaf className="text-primary-foreground" />
            </div>
            <h1 className="text-lg font-bold tracking-tight">Sạch Mart</h1>
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto p-4 flex flex-col justify-between">
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
                <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Menu chính</p>
                {navItems.map((item) => (
                    <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm',
                    pathname.startsWith(item.href) && item.href !== '#'
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                    {item.badge && <span className="ml-auto bg-primary/20 text-primary text-xs font-bold px-2 py-0.5 rounded-full">{item.badge}</span>}
                </Link>
                ))}
            </div>
            <div className="flex flex-col gap-1">
                <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Hệ thống</p>
                {settingsNav.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                        'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm',
                        pathname === item.href
                            ? 'bg-primary/10 text-primary font-medium'
                            : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        <item.icon className="h-5 w-5" />
                        <span>{item.label}</span>
                    </Link>
                ))}
                 <button className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm text-muted-foreground hover:text-foreground" onClick={handleLogout}>
                    <LogOut className="h-5 w-5" />
                    <span>Đăng xuất</span>
                </button>
            </div>
        </div>
       
         {user && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
             <Image 
                src={user.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1780&auto=format&fit=crop'}
                alt={user.displayName || 'Admin'}
                width={40}
                height={40}
                className="rounded-full object-cover"
             />
            <div className='truncate'>
              <p className="text-sm font-bold truncate text-foreground">{user.displayName || "Minh Hoàng"}</p>
              <p className="text-xs text-muted-foreground truncate">Quản trị viên</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
