'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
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
import type { Product } from '@/lib/types';
import Image from 'next/image';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Tên phải có ít nhất 2 ký tự.' }),
  phone: z.string().regex(/^(0?)(3[2-9]|5[6|8|9]|7[0|6-9]|8[0-6|8|9]|9[0-4|6-9])[0-9]{7}$/, { message: 'Số điện thoại không hợp lệ.' }),
  address: z.string().min(10, { message: 'Địa chỉ phải có ít nhất 10 ký tự.' }),
  notes: z.string().optional(),
});

interface OrderModalProps {
  product: Product | null;
  quantity: number;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

// QUAN TRỌNG: Thay thế URL bên dưới bằng URL ứng dụng web Google Apps Script của bạn.
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyedOrFSPmsmjU8ATaM2wH3Pa2FQMQAY4UoHQeeCUiBBqeTDPgy9NwHDLgf77uqhtcd/exec';

export function OrderModal({ product, quantity, isOpen, onOpenChange }: OrderModalProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      address: '',
      notes: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!product) return;
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('productName', product.name);
    formData.append('price', String(product.price));
    formData.append('quantity', String(quantity));
    formData.append('name', values.name);
    formData.append('phone', values.phone);
    formData.append('address', values.address);
    formData.append('notes', values.notes || '');
    formData.append('timestamp', new Date().toISOString());

    if (GOOGLE_SCRIPT_URL.includes('YOUR_SCRIPT_ID_HERE')) {
         toast({
            title: 'Chưa cấu hình Google Script',
            description: 'Vui lòng cấu hình URL Google Apps Script trong file order-modal.tsx.',
            variant: 'destructive',
        });
        setIsSubmitting(false);
        return;
    }

    try {
        // We use 'no-cors' mode to avoid CORS errors from Google's redirect.
        // This means we can't read the response, so we'll be optimistic.
        await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            body: formData,
            mode: 'no-cors',
        });
        
        toast({
            title: 'Đặt hàng thành công!',
            description: 'Cảm ơn bạn đã đặt hàng. Chúng tôi sẽ sớm liên hệ để xác nhận.',
        });
        form.reset();
        onOpenChange(false);

    } catch (error) {
      console.error('Error submitting order: ', error);
      toast({
        title: 'Có lỗi xảy ra',
        description: 'Không thể gửi đơn hàng của bạn. Vui lòng thử lại sau hoặc liên hệ trực tiếp.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Thông tin đặt hàng</DialogTitle>
          <DialogDescription>
            Vui lòng điền thông tin bên dưới để chúng tôi giao hàng cho bạn.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-4 py-4 border-y">
            <Image src={product.imageUrl} alt={product.name} width={64} height={64} className="rounded-lg object-cover" />
            <div>
                <h4 className="font-bold">{product.name} (x{quantity})</h4>
                <p className="text-primary font-medium">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price * quantity)}</p>
            </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Họ và tên</FormLabel>
                  <FormControl><Input placeholder="Nguyễn Văn A" {...field} /></FormControl>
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
                  <FormControl><Input placeholder="09xxxxxxxx" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Địa chỉ nhận hàng</FormLabel>
                  <FormControl><Input placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/TP" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ghi chú</FormLabel>
                  <FormControl><Textarea placeholder="Ví dụ: Giao hàng trong giờ hành chính..." {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <DialogFooter>
                <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Hủy</Button>
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Đang gửi...' : 'Hoàn tất đặt hàng'}
                </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
