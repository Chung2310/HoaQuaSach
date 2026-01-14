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
import { Mail, Phone, MapPin } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { firestore } from '@/lib/firebase/config';
import { useState } from 'react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Tên phải có ít nhất 2 ký tự.' }),
  email: z.string().email({ message: 'Email không hợp lệ.' }),
  message: z.string().min(10, { message: 'Nội dung phải có ít nhất 10 ký tự.' }),
});

export default function ContactPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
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
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Liên hệ với chúng tôi</h1>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          Có câu hỏi hoặc góp ý? Đừng ngần ngại gửi tin nhắn cho chúng tôi.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-secondary/50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-6 font-headline">Thông tin liên hệ</h2>
          <div className="space-y-6">
            <div className="flex items-start">
              <MapPin className="h-6 w-6 text-primary mt-1 mr-4" />
              <div>
                <h3 className="font-semibold">Địa chỉ</h3>
                <p className="text-muted-foreground">123 Đường ABC, Quận 1, TP. Hồ Chí Minh</p>
              </div>
            </div>
            <div className="flex items-start">
              <Phone className="h-6 w-6 text-primary mt-1 mr-4" />
              <div>
                <h3 className="font-semibold">Điện thoại</h3>
                <p className="text-muted-foreground">(+84) 123 456 789</p>
              </div>
            </div>
            <div className="flex items-start">
              <Mail className="h-6 w-6 text-primary mt-1 mr-4" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-muted-foreground">lienhe@vuontraicayviet.com</p>
              </div>
            </div>
          </div>
        </div>
        <div>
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
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={isSubmitting}>
                {isSubmitting ? 'Đang gửi...' : 'Gửi tin nhắn'}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
