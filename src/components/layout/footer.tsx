import Link from 'next/link';
import { SachMartLogo } from '../icons';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { Button } from '../ui/button';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-background-dark border-t border-border-color dark:border-gray-800 pt-16 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
                <div className="col-span-2 lg:col-span-2">
                    <Link href="/" className="flex items-center gap-2 mb-6">
                      <div className="size-8 text-primary">
                          <SachMartLogo />
                      </div>
                      <span className="text-xl font-extrabold tracking-tight text-text-main dark:text-white">Sạch Mart</span>
                    </Link>
                    <p className="text-text-sub dark:text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
                        Hệ thống cung cấp trái cây sạch uy tín hàng đầu. Sứ mệnh của chúng tôi là mang lại sức khỏe cho cộng đồng thông qua những sản phẩm nông nghiệp chất lượng cao.
                    </p>
                    <div className="flex gap-4">
                        <Button variant="ghost" size="icon" asChild>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook /></a>
                        </Button>
                         <Button variant="ghost" size="icon" asChild>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram /></a>
                        </Button>
                         <Button variant="ghost" size="icon" asChild>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Youtube /></a>
                        </Button>
                    </div>
                </div>
                <div>
                    <h3 className="font-bold text-text-main dark:text-white mb-4">Về Sạch Mart</h3>
                    <ul className="space-y-3 text-sm text-text-sub dark:text-gray-400">
                        <li><a className="hover:text-primary transition-colors" href="/about">Câu chuyện thương hiệu</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Tuyển dụng</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Hệ thống cửa hàng</a></li>
                        <li><a className="hover:text-primary transition-colors" href="/contact">Liên hệ</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-text-main dark:text-white mb-4">Hỗ Trợ</h3>
                    <ul className="space-y-3 text-sm text-text-sub dark:text-gray-400">
                        <li><a className="hover:text-primary transition-colors" href="#">Chính sách đổi trả</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Phương thức thanh toán</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Chính sách vận chuyển</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Câu hỏi thường gặp</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-text-main dark:text-white mb-4">Liên Hệ</h3>
                    <ul className="space-y-3 text-sm text-text-sub dark:text-gray-400">
                        <li className="flex items-start gap-2">
                            <MapPin className="text-primary text-base shrink-0 mt-0.5" />
                            123 Đường Lê Lợi, Q.1, TP.HCM
                        </li>
                        <li className="flex items-center gap-2">
                           <Phone className="text-primary text-base shrink-0" />
                            1900 1234
                        </li>
                        <li className="flex items-center gap-2">
                            <Mail className="text-primary text-base shrink-0" />
                            cskh@sachmart.vn
                        </li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-border-color dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-xs text-gray-400">© 2024 Sạch Mart. All rights reserved.</p>
                <div className="flex gap-4">
                    <div className="h-6 w-10 bg-gray-200 rounded" title="Visa card icon"></div>
                    <div className="h-6 w-10 bg-gray-200 rounded" title="Mastercard icon"></div>
                    <div className="h-6 w-10 bg-gray-200 rounded" title="Momo icon"></div>
                </div>
            </div>
        </div>
    </footer>
  );
}
