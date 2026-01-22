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
import type { Order } from '@/lib/types';
import { doc, updateDoc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useState, useEffect } from 'react';

const formSchema = z.object({
  customerName: z.string().min(2, { message: 'Tên phải có ít nhất 2 ký tự.' }),
  phone: z.string().regex(/^(0?)(3[2-9]|5[6|8|9]|7[0|6-9]|8[0-6|8|9]|9[0-4|6-9])[0-9]{7}$/, { message: 'Số điện thoại không hợp lệ.' }),
  address: z.string().min(10, { message: 'Địa chỉ phải có ít nhất 10 ký tự.' }),
  notes: z.string().optional(),
});

interface OrderFormProps {
  order: Order | null;
  onFinished: () => void;
}

export function OrderForm({ order, onFinished }: OrderFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const firestore = useFirestore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerName: '',
      phone: '',
      address: '',
      notes: '',
    },
  });

  useEffect(() => {
    if (order) {
      form.reset({
        customerName: order.customerName || '',
        phone: order.phone || '',
        address: order.address || '',
        notes: order.notes || '',
      });
    }
  }, [order, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!order || !firestore) return;
    setIsSubmitting(true);
    try {
      const orderRef = doc(firestore, 'orders', order.id);
      await updateDoc(orderRef, {
        customerName: values.customerName,
        phone: values.phone,
        address: values.address,
        notes: values.notes,
      });
      toast({ title: 'Thành công', description: 'Đơn hàng đã được cập nhật.' });
      onFinished();
    } catch (error) {
      console.error('Error updating order: ', error);
      toast({ title: 'Có lỗi xảy ra', description: 'Không thể cập nhật đơn hàng.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="customerName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tên khách hàng</FormLabel>
              <FormControl><Input {...field} /></FormControl>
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
              <FormControl><Input {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Địa chỉ</FormLabel>
              <FormControl><Input {...field} /></FormControl>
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
              <FormControl><Textarea {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-2">
           <Button type="button" variant="ghost" onClick={onFinished}>Hủy</Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
