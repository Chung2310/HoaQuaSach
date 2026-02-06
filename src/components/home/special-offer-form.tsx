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
import { useState } from 'react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Tên phải có ít nhất 2 ký tự.' }),
  phone: z.string().regex(/^(0?)(3[2-9]|5[6|8|9]|7[0|6-9]|8[0-6|8|9]|9[0-4|6-9])[0-9]{7}$/, { message: 'Số điện thoại không hợp lệ.' }),
  message: z.string().optional(),
});

export function SpecialOfferForm() {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            phone: '',
            message: '',
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsSubmitting(true);
        const scriptURL = 'https://script.google.com/macros/s/AKfycbxRSV-3IXEZ-fqKNWRQwUZO6ma1ntCoMxZsn5b7imUTgk-Iqo28pekk4rudfkFaGJTY/exec';
        const formData = new FormData();
        formData.append('timestamp', new Date().toISOString());
        formData.append('name', values.name);
        formData.append('phone', `'${values.phone}`); // Prepending ' to prevent Google Sheets from interpreting it as a number formula
        formData.append('address', ''); // Not collected in this form
        formData.append('notes', values.message || 'Khách hàng đăng ký nhận ưu đãi từ trang chủ.'); // Use message or a default text
        formData.append('productSummary', 'Đăng ký nhận ưu đãi'); // Context for the submission

        try {
            await fetch(scriptURL, { method: 'POST', body: formData });
            toast({
                title: 'Đăng ký thành công!',
                description: 'Cảm ơn bạn. Chúng tôi sẽ sớm liên hệ để gửi bạn ưu đãi.',
            });
            form.reset();
        } catch (error) {
            console.error('Error submitting to Google Sheet: ', error);
            toast({
                title: 'Có lỗi xảy ra',
                description: 'Không thể gửi thông tin của bạn. Vui lòng thử lại sau.',
                variant: 'destructive',
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Họ tên</FormLabel>
                                <FormControl>
                                    <Input placeholder="Nhập họ tên của bạn" {...field} className="bg-gray-50 dark:bg-gray-700"/>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Số điện thoại</FormLabel>
                                <FormControl>
                                    <Input placeholder="Nhập số điện thoại" type="tel" {...field} className="bg-gray-50 dark:bg-gray-700"/>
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
                                <FormLabel>Nội dung tin nhắn</FormLabel>
                                 <FormControl>
                                    <Textarea placeholder="Bạn cần tư vấn gì thêm?" rows={3} {...field} className="bg-gray-50 dark:bg-gray-700" />
                                 </FormControl>
                                 <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" className="mt-2 w-full bg-primary text-text-main hover:bg-green-400 font-bold" disabled={isSubmitting}>
                        {isSubmitting ? 'Đang gửi...' : 'Gửi Thông Tin'}
                    </Button>
                </form>
            </Form>
        </div>
    );
}
