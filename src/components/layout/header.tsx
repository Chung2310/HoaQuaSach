'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { useState, KeyboardEvent, useEffect } from 'react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Input } from '../ui/input';
import { CartSheet } from '@/lib/cart';


const navLinks = [
  { href: '/', label: 'Trang chủ' },
  { href: '/products', label: 'Sản phẩm' },
  { href: '/about', label: 'Giới thiệu' },
  { href: '/news', label: 'Tin tức' },
  { href: '/contact', label: 'Liên hệ' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');

  // Sync header search input with URL query param 'q'
  useEffect(() => {
    const currentQuery = searchParams.get('q');
    if (pathname.startsWith('/products') && currentQuery) {
        setSearchQuery(currentQuery);
    } else {
        // Clear the search box if we're not on the products page
        // or if there's no search query in the URL.
        setSearchQuery('');
    }
  }, [searchParams, pathname]);


  const handleSearch = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const query = e.currentTarget.value.trim();
      // Always navigate to the products page with the new query
      if (query) {
        router.push(`/products?q=${query}`);
      } else {
        router.push('/products');
      }
    }
  };
  
  const NavContent = () => (
    <>
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            'text-sm font-semibold text-text-main hover:text-primary dark:text-white dark:hover:text-primary transition-colors',
             pathname === link.href && 'text-primary font-bold'
          )}
          onClick={() => setIsMenuOpen(false)}
        >
          {link.label}
        </Link>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-color bg-background/95 backdrop-blur dark:bg-background-dark/95 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <Link className="flex items-center gap-2 text-text-main dark:text-white shrink-0" href="/">
                        <Image src="https://res.cloudinary.com/dxukxjf6w/image/upload/v1769160312/LOGO-SACH.COMPANY-FINAL-1_1_dazst9.png" alt="Sạch Mart Logo" width={100} height={25} />
                    </Link>
                </div>

                <div className="hidden md:flex flex-1 max-w-md mx-4">
                    <div className="relative w-full">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-sub">
                            <Search className="h-5 w-5"/>
                        </div>
                        <Input 
                          className="block w-full rounded-lg border-0 bg-[#e7f3eb] dark:bg-gray-800 py-2 pl-10 pr-3 text-text-main dark:text-white placeholder:text-text-sub focus:ring-2 focus:ring-primary focus:ring-inset sm:text-sm sm:leading-6" 
                          placeholder="Tìm kiếm trái cây, rau củ..." 
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          onKeyDown={handleSearch}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4 lg:gap-8">
                    <nav className="hidden lg:flex items-center gap-6">
                        <NavContent />
                    </nav>
                    <div className="flex items-center gap-3">
                         <CartSheet />
                       
                        <Button asChild className="flex bg-primary text-text-main hover:bg-green-400 font-bold py-2 px-4 rounded-lg transition-colors text-sm">
                            <Link href="/contact">
                                Liên hệ mua hàng
                            </Link>
                        </Button>
                        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X /> : <Menu />}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
        {isMenuOpen && (
            <div className="lg:hidden bg-background pb-4">
                <nav className="container flex flex-col gap-4">
                    <NavContent />
                </nav>
            </div>
        )}
    </header>
  );
}
