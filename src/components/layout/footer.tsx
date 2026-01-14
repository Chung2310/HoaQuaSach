
import Link from 'next/link';
import Image from 'next/image';
import { SachMartLogo } from '../icons';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Send } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const ZaloIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M16.329 14.24a1.241 1.241 0 0 1-.823.336c-.443 0-.719-.208-.812-.51a4.298 4.298 0 0 0-.204-.643c-.226-.643-.59-1.28-1.077-1.854c-.588-.702-1.24-1.205-2.02-1.558c-.823-.374-1.68-.54-2.58-.505c-.95.035-1.82.27-2.61.701c-.79.432-1.46.99-1.95 1.737c-.49.746-.77 1.636-.81 2.569c-.04 1.117.27 2.148.89 3.091c.62.943 1.45 1.69 2.45 2.219c1.01.53 2.11.83 3.25.839h.09c.81-.03 1.58-.23 2.3-.599c.72-.37 1.34-.86 1.84-1.5c.5-.63.85-1.39 1.04-2.26h-2.16c-.23.49-.52.88-.86 1.18c-.34.3-.74.45-1.18.45a2.632 2.632 0 0 1-2.01-.86c-.55-.57-.86-1.29-.86-2.17c0-.88.3-1.6.87-2.17c.56-.57 1.28-.86 2.16-.86c.41 0 .78.11 1.09.34c.31.22.56.54.71.95c.04.1.08.22.11.35c.03.13.04.25.04.36v.36h-2.57c-1.83 0-3.32.55-4.46 1.64a5.29 5.29 0 0 0-1.63 4.02h-.01c-.12 1.31.2 2.5.91 3.58c.71 1.08 1.73 1.93 3.03 2.53c1.3.6 2.78.89 4.38.89h.09c1.6-.04 3.09-.43 4.45-1.17c1.36-.74 2.46-1.78 3.24-3.13a8.887 8.887 0 0 0 1.17-4.66c.03-1.76-.44-3.37-1.38-4.81c-.94-1.44-2.28-2.53-3.95-3.23c-1.68-.7-3.57-.9-5.49-.65c-1.58.2-3.04.78-4.32 1.71c-1.28.93-2.29 2.14-2.95 3.65a8.865 8.865 0 0 0-.25 4.81a8.38 8.38 0 0 0 3.12 6.02a8.724 8.724 0 0 0 5.61 2.3c.48 0 .95-.07 1.41-.2a4.413 4.413 0 0 0 2.5-1.59c.56-.69.9-1.51 1-2.45h2.17c-.15 1.44-.6 2.76-1.35 3.96c-.75 1.2-1.74 2.17-2.97 2.9c-1.23.73-2.61 1.15-4.04 1.25a10.637 10.637 0 0 1-5.26-1.07c-1.6-.7-2.97-1.76-4.04-3.13c-1.08-1.37-1.79-3-2.07-4.82c-.27-1.81.04-3.6.89-5.32c.85-1.72 2.18-3.16 3.89-4.22c1.7-.106 3.68-1.61 5.8-1.5c1.1.05 2.14.33 3.12.83c1.23.62 2.26 1.48 3.04 2.58c.78 1.1 1.28 2.37 1.44 3.75c.16 1.38-.03 2.7-.56 3.93"
      ></path>
    </svg>
  );

export function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0c1a11] border-t border-border-color dark:border-[#1e3b26] pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 text-text-main dark:text-white">
               <div className="relative size-8">
                  <Image src="/logo.png" alt="Sach Mart Logo" fill className="object-contain"/>
              </div>
              <h2 className="text-lg font-bold">Sạch Mart</h2>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Hệ thống cửa hàng trái cây sạch hàng đầu, mang đến sức khỏe cho mọi nhà.
            </p>
            <div className="flex gap-4 mt-2">
               <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-text-main dark:text-white hover:bg-primary hover:text-white transition-colors cursor-pointer">
                    <Facebook className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem asChild><Link href="https://www.facebook.com/hoaquasachbacninh/" target="_blank">Sạch Mart Bắc Ninh</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link href="https://www.facebook.com/HoaQuaSachTuSon" target="_blank">Hoa Quả Sạch Từ Sơn</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link href="https://www.facebook.com/sachmartbacninh/" target="_blank">Fanpage Sạch Mart</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link href="https://www.facebook.com/HR.Sach.company/" target="_blank">Tuyển dụng</Link></DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          {/* Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-text-main dark:text-white font-bold text-base">Về Chúng Tôi</h3>
            <ul className="flex flex-col gap-2">
              <li><Link className="text-muted-foreground hover:text-primary text-sm transition-colors" href="/about">Giới thiệu chung</Link></li>
              <li><Link className="text-muted-foreground hover:text-primary text-sm transition-colors" href="#">Tuyển dụng</Link></li>
              <li><Link className="text-muted-foreground hover:text-primary text-sm transition-colors" href="/privacy">Chính sách bảo mật</Link></li>
              <li><Link className="text-muted-foreground hover:text-primary text-sm transition-colors" href="#">Điều khoản sử dụng</Link></li>
            </ul>
          </div>
          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-text-main dark:text-white font-bold text-base">Liên Hệ</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="text-primary text-base shrink-0 mt-1" />
                120 Trần Hưng Đạo - Tiền An - Tp Bắc Ninh
              </li>
               <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="text-primary text-base shrink-0 mt-1" />
                110 Đ. Lê Quang Đạo, Đồng Nguyên, Từ Sơn, Bắc Ninh
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="text-primary text-base shrink-0" />
                0917888468
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <ZaloIcon className="text-primary text-base shrink-0 w-4 h-4" />
                0917888468 (Zalo OA)
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="text-primary text-base shrink-0" />
                hoaquasachbacninh@gmail.com
              </li>
            </ul>
          </div>
          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <h3 className="text-text-main dark:text-white font-bold text-base">Đăng Ký Nhận Tin</h3>
            <p className="text-muted-foreground text-sm">Nhận thông tin khuyến mãi và sản phẩm mới nhất.</p>
            <div className="flex gap-2">
              <Input className="flex-1 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary text-text-main dark:text-white" placeholder="Email của bạn" type="email" />
              <Button className="bg-primary hover:bg-green-400 text-[#0d1b12] rounded-lg px-3 font-bold transition-colors">
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
        <div className="pt-10 mt-10 border-t border-border-color dark:border-[#1e3b26] text-center">
          <p className="text-muted-foreground text-sm">© 2024 Sạch Mart. Tất cả các quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
}
