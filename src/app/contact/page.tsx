'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { placeholderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';


const ZaloIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M16.329 14.24a1.241 1.241 0 0 1-.823.336c-.443 0-.719-.208-.812-.51a4.298 4.298 0 0 0-.204-.643c-.226-.643-.59-1.28-1.077-1.854c-.588-.702-1.24-1.205-2.02-1.558c-.823-.374-1.68-.54-2.58-.505c-.95.035-1.82.27-2.61.701c-.79.432-1.46.99-1.95 1.737c-.49.746-.77 1.636-.81 2.569c-.04 1.117.27 2.148.89 3.091c.62.943 1.45 1.69 2.45 2.219c1.01.53 2.11.83 3.25.839h.09c.81-.03 1.58-.23 2.3-.599c.72-.37 1.34-.86 1.84-1.5c.5-.63.85-1.39 1.04-2.26h-2.16c-.23.49-.52.88-.86 1.18c-.34.3-.74.45-1.18.45a2.632 2.632 0 0 1-2.01-.86c-.55-.57-.86-1.29-.86-2.17c0-.88.3-1.6.87-2.17c.56-.57 1.28-.86 2.16-.86c.41 0 .78.11 1.09.34c.31.22.56.54.71.95c.04.1.08.22.11.35c.03.13.04.25.04.36v.36h-2.57c-1.83 0-3.32.55-4.46 1.64a5.29 5.29 0 0 0-1.63 4.02h-.01c-.12 1.31.2 2.5.91 3.58c.71 1.08 1.73 1.93 3.03 2.53c1.3.6 2.78.89 4.38.89h.09c1.6-.04 3.09-.43 4.45-1.17c1.36-.74 2.46-1.78 3.24-3.13a8.887 8.887 0 0 0 1.17-4.66c.03-1.76-.44-3.37-1.38-4.81c-.94-1.44-2.28-2.53-3.95-3.23c-1.68-.7-3.57-.9-5.49-.65c-1.58.2-3.04.78-4.32 1.71c-1.28.93-2.29 2.14-2.95 3.65a8.865 8.865 0 0 0-.25 4.81a8.38 8.38 0 0 0 3.12 6.02a8.724 8.724 0 0 0 5.61 2.3c.48 0 .95-.07 1.41-.2a4.413 4.413 0 0 0 2.5-1.59c.56-.69.9-1.51 1-2.45h2.17c-.15 1.44-.6 2.76-1.35 3.96c-.75 1.2-1.74 2.17-2.97 2.9c-1.23.73-2.61 1.15-4.04 1.25a10.637 10.637 0 0 1-5.26-1.07c-1.6-.7-2.97-1.76-4.04-3.13c-1.08-1.37-1.79-3-2.07-4.82c-.27-1.81.04-3.6.89-5.32c.85-1.72 2.18-3.16 3.89-4.22c1.7-.106 3.68-1.61 5.8-1.5c1.1.05 2.14.33 3.12.83c1.23.62 2.26 1.48 3.04 2.58c.78 1.1 1.28 2.37 1.44 3.75c.16 1.38-.03 2.7-.56 3.93"
      ></path>
    </svg>
  );

export default function ContactPage() {
  const contactHeroImage = placeholderImages.find(p => p.id === 'contact_hero');
  const mapUrls = {
    bacNinh: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3722.951592654635!2d106.07333457593256!3d21.18204788325946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135a7702a0a2ced%3A0x6b627ddf3a35e465!2zMTIwIMSQLiBUcuG6p24gSMawbmcgxJDhuqFvLCBUaeG7gW4gQW4sIFRow6BuaCBwaOG7kSBC4bqvYyBOaW5oLCBC4bqvYyBOaW5o!5e0!3m2!1svi!2s!4v1719910515151!5m2!1svi!2s",
    tuSon: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.061031388046!2d105.95956297593128!3d21.11867628330107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135a687352550b7%3A0x3519b5971a17b07!2zMTEwIEzDqiBRdWFuZyDEkOG6oW8sIMSQ4buTbmcgTmd1ecOqbiwgVOG7qyBTxqFuLCBC4bqvYyBOaW5o!5e0!3m2!1svi!2s!4v1719910574175!5m2!1svi!2s"
  };
  const [activeMap, setActiveMap] = useState(mapUrls.bacNinh);

  return (
    <>
      <div className="w-full">
        <div className="relative h-[250px] w-full overflow-hidden md:h-[350px]">
          {contactHeroImage && <Image
            src={contactHeroImage.imageUrl}
            alt={contactHeroImage.description}
            data-ai-hint={contactHeroImage.imageHint}
            fill
            className="object-cover"
          />}
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark/70 via-background-dark/20 to-transparent" />

          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 lg:px-20 max-w-7xl mx-auto">
            <span className="mb-2 text-primary font-bold text-sm uppercase tracking-wider">Hỗ trợ 24/7</span>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">Liên Hệ Với Chúng Tôi</h1>
            <p className="mt-2 text-gray-200 max-w-xl text-lg">Chúng tôi luôn sẵn sàng lắng nghe ý kiến đóng góp của bạn để nâng cao chất lượng dịch vụ trái cây sạch.</p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold mb-4 text-text-main dark:text-white">Thông tin liên hệ</h2>
            <p className="text-lg text-muted-foreground dark:text-gray-400">Kết nối trực tiếp với Sạch Mart qua các kênh chính thức dưới đây.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group flex flex-col items-center text-center p-8 rounded-2xl bg-card border border-border dark:border-white/10 shadow-sm hover:shadow-lg transition-all hover:border-primary/50">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-xl text-card-foreground mb-2">Địa chỉ cửa hàng</h3>
              <p className="text-muted-foreground leading-relaxed">
                120 Trần Hưng Đạo, Tiền An, TP. Bắc Ninh<br />
                110 Lê Quang Đạo, Đồng Nguyên, Từ Sơn, Bắc Ninh
                </p>
            </div>
            <div className="group flex flex-col items-center text-center p-8 rounded-2xl bg-card border border-border dark:border-white/10 shadow-sm hover:shadow-lg transition-all hover:border-primary/50">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Phone className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-xl text-card-foreground mb-2">Hotline hỗ trợ</h3>
              <p className="text-muted-foreground mb-3">0917888468 (8:00 - 21:00)</p>
              <Button asChild>
                <a href="tel:0917888468">
                  <Phone className="mr-2 h-4 w-4" />
                  Gọi ngay
                </a>
              </Button>
            </div>
             <div className="group flex flex-col items-center text-center p-8 rounded-2xl bg-card border border-border dark:border-white/10 shadow-sm hover:shadow-lg transition-all hover:border-primary/50">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <ZaloIcon className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-xl text-card-foreground mb-2">Zalo OA</h3>
              <p className="text-muted-foreground mb-3">0917888468</p>
               <Button asChild variant="outline">
                <a href="https://zalo.me/0917888468" target="_blank" rel="noopener noreferrer">
                  Nhắn tin Zalo
                </a>
              </Button>
            </div>
            <div className="group flex flex-col items-center text-center p-8 rounded-2xl bg-card border border-border dark:border-white/10 shadow-sm hover:shadow-lg transition-all hover:border-primary/50">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Mail className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-xl text-card-foreground mb-2">Email</h3>
              <p className="text-muted-foreground mb-1">hoaquasachbacninh@gmail.com</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Column: Map */}
            <div>
                <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-text-main dark:text-white">Bản đồ hệ thống cửa hàng</h2>
                        <p className="text-muted-foreground text-sm mt-1">Chọn một địa chỉ để xem trên bản đồ.</p>
                    </div>
                </div>
                <div className="relative w-full h-[450px] rounded-2xl overflow-hidden border border-border dark:border-white/10 shadow-lg group">
                    <iframe
                        src={activeMap}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Bản đồ hệ thống cửa hàng Sạch Mart"
                    ></iframe>
                </div>
            </div>
            {/* Right Column: Addresses */}
            <div>
                <div className="text-center md:text-left mb-8">
                    <h2 className="text-3xl font-bold font-headline">Hệ thống cửa hàng</h2>
                    <p className="text-lg text-muted-foreground mt-2">
                        Ghé thăm chúng tôi tại một trong các địa chỉ sau.
                    </p>
                </div>
                <div className="space-y-4">
                    <div 
                        className={cn(
                            "flex gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all",
                            activeMap === mapUrls.bacNinh ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-accent/50"
                        )}
                        onClick={() => setActiveMap(mapUrls.bacNinh)}
                    >
                        <div className={cn(
                            "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg mt-1",
                            activeMap === mapUrls.bacNinh ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                        )}>
                            <MapPin className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-text-main dark:text-white">Cửa hàng chính (TP. Bắc Ninh)</h3>
                            <p className="text-muted-foreground">120 Trần Hưng Đạo, Tiền An, TP. Bắc Ninh</p>
                            <Button variant="link" asChild className="p-0 h-auto font-semibold text-sm">
                                <a href="https://www.google.com/maps/search/?api=1&query=120+Trần+Hưng+Đạo,+Tiền+An,+TP.+Bắc+Ninh" target="_blank" rel="noopener noreferrer">
                                    Chỉ đường <ExternalLink className="ml-1 h-3 w-3" />
                                </a>
                            </Button>
                        </div>
                    </div>
                    <div 
                        className={cn(
                            "flex gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all",
                            activeMap === mapUrls.tuSon ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-accent/50"
                        )}
                        onClick={() => setActiveMap(mapUrls.tuSon)}
                    >
                        <div className={cn(
                           "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg mt-1",
                           activeMap === mapUrls.tuSon ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                        )}>
                            <MapPin className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-text-main dark:text-white">Chi nhánh Từ Sơn</h3>
                            <p className="text-muted-foreground">110 Lê Quang Đạo, Đồng Nguyên, Từ Sơn, Bắc Ninh</p>
                            <Button variant="link" asChild className="p-0 h-auto font-semibold text-sm">
                                <a href="https://www.google.com/maps/search/?api=1&query=110+Lê+Quang+Đạo,+Đồng+Nguyên,+Từ+Sơn,+Bắc+Ninh" target="_blank" rel="noopener noreferrer">
                                    Chỉ đường <ExternalLink className="ml-1 h-3 w-3" />
                                </a>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

      </div>
       <div className="border-t border-border pt-16 pb-12 text-center bg-card dark:bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold mb-4">Câu hỏi thường gặp</h3>
          <p className="text-muted-foreground mb-10 max-w-2xl mx-auto">Bạn có thắc mắc về chính sách giao hàng, đổi trả hoặc nguồn gốc sản phẩm? Hãy xem qua danh sách câu hỏi thường gặp của chúng tôi.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
            <Link href="#" className="group block p-6 rounded-xl bg-background border border-border hover:border-primary hover:shadow-md transition-all">
              <span className="material-symbols-outlined text-primary mb-3 text-3xl">local_shipping</span>
              <h4 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">Chính sách giao hàng</h4>
              <p className="text-sm text-muted-foreground">Phí ship và thời gian giao hàng dự kiến.</p>
            </Link>
            <Link href="#" className="group block p-6 rounded-xl bg-background border border-border hover:border-primary hover:shadow-md transition-all">
              <span className="material-symbols-outlined text-primary mb-3 text-3xl">verified</span>
              <h4 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">Nguồn gốc sản phẩm</h4>
              <p className="text-sm text-muted-foreground">Chứng nhận VietGAP và quy trình kiểm định.</p>
            </Link>
            <Link href="#" className="group block p-6 rounded-xl bg-background border border-border hover:border-primary hover:shadow-md transition-all">
              <span className="material-symbols-outlined text-primary mb-3 text-3xl">published_with_changes</span>
              <h4 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">Đổi trả hàng hóa</h4>
              <p className="text-sm text-muted-foreground">Quy định đổi trả trong vòng 24h.</p>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
