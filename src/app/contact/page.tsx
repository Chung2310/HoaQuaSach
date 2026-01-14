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

const formSchema = z.object({
  name: z.string().min(2, { message: 'Tên phải có ít nhất 2 ký tự.' }),
  email: z.string().email({ message: 'Email không hợp lệ.' }),
  message: z.string().min(10, { message: 'Nội dung phải có ít nhất 10 ký tự.' }),
});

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
          <Image
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Fresh green fruits and vegetables background banner"
            fill
            className="object-cover"
          />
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group flex flex-col items-center text-center p-8 rounded-2xl bg-card border border-border dark:border-white/10 shadow-sm hover:shadow-lg transition-all hover:border-primary/50">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-xl text-card-foreground mb-2">Địa chỉ cửa hàng</h3>
              <p className="text-muted-foreground leading-relaxed">
                120 Trần Hưng Đạo - Tiền An - Tp Bắc Ninh<br />
                110 Đ. Lê Quang Đạo, Đồng Nguyên, Từ Sơn, Bắc Ninh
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
