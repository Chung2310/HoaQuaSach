
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, Menu, ShoppingCart, UserCircle, X } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { FruitIcon } from '@/components/icons';
import { useAuth } from '@/components/auth/use-auth';
import { cn } from '@/lib/utils';
import { auth } from '@/lib/firebase/config';

const navLinks = [
  { href: '/', label: 'Trang chủ' },
  { href: '/products', label: 'Sản phẩm' },
  { href: '/news', label: 'Tin tức' },
  { href: '/about', label: 'Giới thiệu' },
  { href: '/contact', label: 'Liên hệ' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await auth.signOut();
    router.push('/');
  };

  const NavContent = () => (
    <>
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            'transition-colors hover:text-primary',
            pathname === link.href ? 'text-primary font-semibold' : 'text-foreground/80',
            'text-lg md:text-sm'
          )}
          onClick={() => setIsMenuOpen(false)}
        >
          {link.label}
        </Link>
      ))}
      {!loading && user && (
        <Link
          href="/admin/dashboard"
          className={cn(
            'transition-colors hover:text-primary',
            pathname.startsWith('/admin') ? 'text-primary font-semibold' : 'text-foreground/80',
             'text-lg md:text-sm'
          )}
          onClick={() => setIsMenuOpen(false)}
        >
          Bảng điều khiển
        </Link>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <FruitIcon className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline">Vườn Trái Cây Việt</span>
        </Link>

        <nav className="hidden md:flex flex-1 items-center gap-6 text-sm">
            <NavContent />
        </nav>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-5 w-5" />
            <span className="sr-only">Giỏ hàng</span>
          </Button>
          {!loading && user ? (
            <div className="flex items-center gap-2">
              <UserCircle className="h-6 w-6 hidden md:block" />
              <Button onClick={handleLogout} variant="ghost" size="sm">
                <LogOut className="h-5 w-5 mr-2" />
                <span className="hidden md:inline">Đăng xuất</span>
              </Button>
            </div>
          ) : (
            <Button asChild size="sm" variant="outline">
              <Link href="/admin/login">
                <UserCircle className="h-5 w-5 mr-2" />
                Admin
              </Link>
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">Mở menu</span>
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
            <div className="container pb-4 flex flex-col gap-4">
                <NavContent />
            </div>
        </div>
      )}
    </header>
  );
}
