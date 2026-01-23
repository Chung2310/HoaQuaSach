'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { placeholderImages } from '@/lib/placeholder-images';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Tên phải có ít nhất 2 ký tự.' }),
  email: z.string().email({ message: 'Email không hợp lệ.' }),
  message: z.string().min(10, { message: 'Nội dung phải có ít nhất 10 ký tự.' }),
});

const ZaloIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M16.329 14.24a1.241 1.241 0 0 1-.823.336c-.443 0-.719-.208-.812-.51a4.298 4.298 0 0 0-.204-.643c-.226-.643-.59-1.28-1.077-1.854c-.588-.702-1.24-1.205-2.02-1.558c-.823-.374-1.68-.54-2.58-.505c-.95.035-1.82.27-2.61.701c-.79.432-1.46.99-1.95 1.737c-.49.746-.77 1.636-.81 2.569c-.04 1.117.27 2.148.89 3.091c.62.943 1.45 1.69 2.45 2.219c1.01.53 2.11.83 3.25.839h.09c.81-.03 1.58-.23 2.3-.599c.72-.37 1.34-.86 1.84-1.5c.5-.63.85-1.39 1.04-2.26h-2.16c-.23.49-.52.88-.86 1.18c-.34.3-.74.45-1.18.45a2.632 2.632 0 0 1-2.01-.86c-.55-.57-.86-1.29-.86-2.17c0-.88.3-1.6.87-2.17c.56-.57 1.28-.86 2.16-.86c.41 0 .78.11 1.09.34c.31.22.56.54.71.95c.04.1.08.22.11.35c.03.13.04.25.04.36v.36h-2.57c-1.83 0-3.32.55-4.46 1.64a5.29 5.29 0 0 0-1.63 4.02h-.01c-.12 1.31.2 2.5.91 3.58c.71 1.08 1.73 1.93 3.03 2.53c1.3.6 2.78.89 4.38.89h.09c1.6-.04 3.09-.43 4.45-1.17c1.36-.74 2.46-1.78 3.24-3.13a8.887 8.887 0 0 0 1.17-4.66c.03-1.76-.44-3.37-1.38-4.81c-.94-1.44-2.28-2.53-3.95-3.23c-1.68-.7-3.57-.9-5.49-.65c-1.58.2-3.04.78-4.32 1.71c-1.28.93-2.29 2.14-2.95 3.65a8.865 8.865 0 0 0-.25 4.81a8.38 8.38 0 0 0 3.12 6.02a8.724 8.724 0 0 0 5.61 2.3c.48 0 .95-.07 1.41-.2a4.413 4.413 0 0 0 2.5-1.59c.56-.69.9-1.51 1-2.45h2.17c-.15 1.44-.6 2.76-1.35 3.96c-.75 1.2-1.74 2.17-2.97 2.9c-1.23.73-2.61 1.15-4.04 1.25a10.637 10.637 0 0 1-5.26-1.07c-1.6-.7-2.97-1.76-4.04-3.13c-1.08-1.37-1.79-3-2.07-4.82c-.27-1.81.04-3.6.89-5.32c.85-1.72 2.18-3.16 3.89-4.22c1.7-.106 3.68-1.61 5.8-1.5c1.1.05 2.14.33 3.12.83c1.23.62 2.26 1.48 3.04 2.58c.78 1.1 1.28 2.37 1.44 3.75c.16 1.38-.03 2.7-.56 3.93"
      ></path>
    </svg>
  );

export default function ContactPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const firestore = useFirestore();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });
  const contactHeroImage = placeholderImages.find(p => p.id === 'contact_hero');


  async function onSubmit(values: z.infer<typeof formSchema>) {
    if(!firestore) return;
    setIsSubmitting(true);
    try {
      await addDoc(collection(firestore, 'contacts'), {
        ...values,
        createdAt: serverTimestamp(),
      });
      toast({
        title: 'Gửi thành công!',
        description: 'Chúng tôi đã nhận được tin nhắn của bạn và sẽ sớm liên hệ lại.',
      });
      form.reset();
    } catch (error) {
      console.error('Error adding document: ', error);
      toast({
        title: 'Có lỗi xảy ra',
        description: 'Không thể gửi tin nhắn của bạn. Vui lòng thử lại sau.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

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
            <div>
                 <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-text-main dark:text-white">Ghé thăm cửa hàng</h2>
                        <p className="text-muted-foreground text-sm mt-1">Tìm đường đến cửa hàng gần nhất của chúng tôi.</p>
                    </div>
                    <Button variant="outline" asChild>
                        <a href="https://www.google.com/maps/search/?api=1&query=110+Đ.+Lê+Quang+Đạo,+Đồng+Nguyên,+Từ+Sơn,+Bắc+Ninh" target="_blank" rel="noopener noreferrer">
                        Mở Google Maps
                        <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                    </Button>
                </div>
                <div className="relative w-full h-[450px] rounded-2xl overflow-hidden border border-border dark:border-white/10 shadow-lg group">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.894709403487!2d105.95294581541108!3d21.19637178590829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31350b5e82845c43%3A0x5a18b623d387797e!2zMTEwIMSQLiBMw6ogUXVhbmcgxJDhuqFvLCDEkOG7k25nIE5ndXnDqm4sIFThu4ogU8ahbiwgQuG6r2MgTmluaCwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1689848525857!5m2!1svi!2s"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Map of Sach Mart location"
                    ></iframe>
                </div>
            </div>
            <div>
            <div className="text-center md:text-left mb-8">
                <h2 className="text-3xl font-bold font-headline">Gửi tin nhắn cho chúng tôi</h2>
                <p className="text-lg text-muted-foreground mt-2">
                Có câu hỏi hoặc góp ý? Đừng ngần ngại điền vào form bên dưới.
                </p>
            </div>
             <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Họ và tên</FormLabel>
                        <FormControl>
                        <Input placeholder="Nguyễn Văn A" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                        <Input placeholder="email@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Nội dung</FormLabel>
                        <FormControl>
                        <Textarea
                            placeholder="Nội dung tin nhắn của bạn..."
                            className="min-h-[120px]"
                            {...field}
                        />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Đang gửi...' : 'Gửi tin nhắn'}
                </Button>
                </form>
            </Form>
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
