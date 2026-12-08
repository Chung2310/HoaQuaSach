'use client';
import { useUser } from '@/lib/session';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutGrid,
  Package,
  FileText,
  LogOut,
  Users,
  ShoppingCart,
} from 'lucide-react';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';

const navItems = [
  { href: '/admin/dashboard', label: 'Tổng quan', icon: LayoutGrid },
  { href: '/admin/products', label: 'Sản phẩm', icon: Package },
  { href: '/admin/news', label: 'Bài viết', icon: FileText },
  { href: '/admin/orders', label: 'Đơn hàng', icon: ShoppingCart },
  { href: '/admin/contacts', label: 'Liên hệ', icon: Users },
];

export function AdminSidebar({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useUser();
  const fallbackAvatar = placeholderImages.find(p => p.id === 'admin_fallback_avatar');

  const handleLogout = async () => {
    await logout();
    router.push('/admin/login');
  };

  return (
    <aside className={cn('w-64 flex-shrink-0 border-r bg-card flex-col', className ?? 'hidden lg:flex')}>
      <div className="h-16 flex items-center px-6 border-b">
         <Link href="/" onClick={onNavigate} className="flex items-center gap-2 text-text-main dark:text-white">
            <Image src="https://res.cloudinary.com/dxukxjf6w/image/upload/v1769160312/LOGO-SACH.COMPANY-FINAL-1_1_dazst9.png" alt="Sạch Mart Logo" width={80} height={20} />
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
                    onClick={onNavigate}
                    className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm',
                    pathname.startsWith(item.href) && item.href !== '#'
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                </Link>
                ))}
            </div>
            <div className="flex flex-col gap-1">
                <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Hệ thống</p>
                 <button className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm text-muted-foreground hover:text-foreground" onClick={async () => { onNavigate?.(); await handleLogout(); }}>
                    <LogOut className="h-5 w-5" />
                    <span>Đăng xuất</span>
                </button>
            </div>
        </div>
       
         {user && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
             <Image 
                src={user.photoURL || fallbackAvatar?.imageUrl || ''}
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
