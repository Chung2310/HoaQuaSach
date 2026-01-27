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
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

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

// QUAN TRỌNG: URL của Google Apps Script được triển khai.
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyVsBP_6yn1KFQv0CAvDt2jlpurEyLOoK8AqgFvplHpklvm38wscsD7pp6NsA6P0t8/exec';

export function OrderModal({ product, quantity, isOpen, onOpenChange }: OrderModalProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const firestore = useFirestore();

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
    if (!product || !firestore) return;
    setIsSubmitting(true);

    const totalPrice = product.price * quantity;
    const productSummary = `${product.name} (x${quantity})`;

    // --- Dữ liệu gửi đến Google Sheet ---
    const formData = new FormData();
    formData.append('timestamp', new Date().toISOString());
    formData.append('productSummary', productSummary);
    formData.append('name', values.name);
    formData.append('phone', `'${values.phone}`);
    formData.append('address', values.address);
    formData.append('notes', values.notes || '');

    // --- Dữ liệu lưu vào Firestore ---
    const orderData = {
        customerName: values.name,
        phone: values.phone,
        address: values.address,
        notes: values.notes || '',
        productSummary,
        totalPrice,
        status: 'Pending', // Trạng thái ban đầu
        createdAt: serverTimestamp(),
    };

    try {
        // Gửi đến Google Script (không chờ phản hồi để tránh lỗi CORS)
        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            body: formData,
            mode: 'no-cors',
        });
        
        // Lưu vào Firestore
        await addDoc(collection(firestore, 'orders'), orderData);
        
        toast({
            title: 'Đã gửi đơn hàng!',
            description: 'Cảm ơn bạn. Chúng tôi sẽ sớm liên hệ để xác nhận đơn hàng.',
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
