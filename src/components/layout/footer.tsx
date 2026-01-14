
import Link from 'next/link';
import { SachMartLogo } from '../icons';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Send } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0c1a11] border-t border-border-color dark:border-[#1e3b26] pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 text-text-main dark:text-white">
              <div className="size-8 text-primary">
                <SachMartLogo />
              </div>
              <h2 className="text-lg font-bold">Sạch Mart</h2>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Hệ thống cửa hàng trái cây sạch hàng đầu, mang đến sức khỏe cho mọi nhà.
            </p>
            <div className="flex gap-4 mt-2">
              <Link href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-text-main dark:text-white hover:bg-primary hover:text-white transition-colors cursor-pointer">
                <Facebook className="w-4 h-4" />
              </Link>
              <Link href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-text-main dark:text-white hover:bg-primary hover:text-white transition-colors cursor-pointer">
                <Instagram className="w-4 h-4" />
              </Link>
               <Link href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-text-main dark:text-white hover:bg-primary hover:text-white transition-colors cursor-pointer">
                <Youtube className="w-4 h-4" />
              </Link>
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
