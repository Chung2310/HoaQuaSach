import Link from 'next/link';
import { SachMartLogo } from '../icons';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-background-dark border-t border-border-color dark:border-white/10 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-1">
                    <Link href="/" className="flex items-center gap-2 mb-4 text-text-main dark:text-white">
                      <div className="size-6 text-primary">
                          <SachMartLogo />
                      </div>
                      <h2 className="text-lg font-bold">Sạch Mart</h2>
                    </Link>
                    <p className="text-text-sub text-sm">Cung cấp hoa quả sạch, nhập khẩu và nội địa chất lượng cao đến mọi gia đình.</p>
                </div>
                <div>
                    <h4 className="font-bold text-text-main dark:text-white mb-4">Về chúng tôi</h4>
                    <ul className="space-y-2 text-sm text-text-sub">
                        <li><a className="hover:text-primary transition-colors" href="/about">Câu chuyện thương hiệu</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Tuyển dụng</a></li>
                        <li><a className="hover:text-primary transition-colors" href="/news">Blog Sống Sạch</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-text-main dark:text-white mb-4">Hỗ trợ khách hàng</h4>
                    <ul className="space-y-2 text-sm text-text-sub">
                        <li><a className="hover:text-primary transition-colors" href="#">Chính sách đổi trả</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Chính sách giao hàng</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Hướng dẫn mua hàng</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-text-main dark:text-white mb-4">Đăng ký nhận tin</h4>
                    <div className="flex gap-2">
                        <Input className="flex-1 rounded-lg border-none bg-[#e7f3eb] dark:bg-white/10 px-3 py-2 text-sm text-text-main dark:text-white placeholder-text-sub focus:ring-1 focus:ring-primary" placeholder="Email của bạn" type="email"/>
                        <Button className="bg-primary text-text-main px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary-dark transition-colors">Gửi</Button>
                    </div>
                </div>
            </div>
            <div className="mt-12 pt-8 border-t border-border-color dark:border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-text-sub">
                <p>© 2024 Sạch Mart. All rights reserved.</p>
                <div className="flex gap-4">
                    <Link className="hover:text-primary transition-colors" href="/privacy">Điều khoản</Link>
                    <Link className="hover:text-primary transition-colors" href="/privacy">Bảo mật</Link>
                </div>
            </div>
        </div>
    </footer>
  );
}
