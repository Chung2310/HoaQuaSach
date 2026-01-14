
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingCart, User, Search, X } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { SachMartLogo } from '@/components/icons';
import { useAuth } from '@/components/auth/use-auth';
import { cn } from '@/lib/utils';
import { Input } from '../ui/input';


const navLinks = [
  { href: '/', label: 'Trang chủ' },
  { href: '/products', label: 'Sản phẩm' },
  { href: '/about', label: 'Giới thiệu' },
  { href: '/news', label: 'Blog' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  const NavContent = () => (
    <>
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            'text-sm font-semibold text-text-main hover:text-primary dark:text-white dark:hover:text-primary transition-colors',
             pathname === link.href && 'text-primary'
          )}
          onClick={() => setIsMenuOpen(false)}
        >
          {link.label}
        </Link>
      ))}
       {user && (
        <Link
          href="/admin/dashboard"
          className={cn(
            'text-sm font-semibold text-text-main hover:text-primary dark:text-white dark:hover:text-primary transition-colors',
             pathname.startsWith('/admin') && 'text-primary'
          )}
          onClick={() => setIsMenuOpen(false)}
        >
          Admin
        </Link>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-color bg-background-light/95 backdrop-blur dark:bg-background-dark/95 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <Link className="flex items-center gap-2 text-text-main dark:text-white shrink-0" href="/">
                        <div className="size-8 text-primary">
                           <SachMartLogo />
                        </div>
                        <span className="text-xl font-extrabold tracking-tight">Sạch Mart</span>
                    </Link>
                </div>

                <div className="hidden md:flex flex-1 max-w-md mx-4">
                    <div className="relative w-full">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-sub">
                            <Search className="h-5 w-5"/>
                        </div>
                        <Input className="block w-full rounded-lg border-0 bg-[#e7f3eb] dark:bg-gray-800 py-2 pl-10 pr-3 text-text-main dark:text-white placeholder:text-text-sub focus:ring-2 focus:ring-primary focus:ring-inset sm:text-sm sm:leading-6" placeholder="Tìm kiếm trái cây, rau củ..." type="text"/>
                    </div>
                </div>

                <div className="flex items-center gap-4 lg:gap-8">
                    <nav className="hidden lg:flex items-center gap-6">
                        <NavContent />
                    </nav>
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="icon" className="relative rounded-full p-2 text-text-main hover:bg-[#e7f3eb] dark:text-white dark:hover:bg-gray-800 transition-colors">
                            <ShoppingCart />
                            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-text-main">3</span>
                        </Button>

                         <Button variant="ghost" size="icon" asChild className="rounded-full p-2 text-text-main hover:bg-[#e7f3eb] dark:text-white dark:hover:bg-gray-800 transition-colors">
                           <Link href={user ? '/admin/dashboard' : '/admin/login'}>
                            <User />
                           </Link>
                        </Button>
                       
                        <Button className="hidden sm:flex bg-primary text-text-main hover:bg-green-400 font-bold py-2 px-4 rounded-lg transition-colors text-sm">
                            Mua Ngay
                        </Button>
                        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X /> : <Menu />}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
        {isMenuOpen && (
            <div className="lg:hidden bg-background-light dark:bg-background-dark pb-4">
                <nav className="container flex flex-col gap-4">
                    <NavContent />
                </nav>
            </div>
        )}
    </header>
  );
}
