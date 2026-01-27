'use client';
    
import { useCart } from '@/lib/cart';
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
import Image from 'next/image';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingCart } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Tên phải có ít nhất 2 ký tự.' }),
  phone: z.string().regex(/^(0?)(3[2-9]|5[6|8|9]|7[0|6-9]|8[0-6|8|9]|9[0-4|6-9])[0-9]{7}$/, { message: 'Số điện thoại không hợp lệ.' }),
  address: z.string().min(10, { message: 'Địa chỉ phải có ít nhất 10 ký tự.' }),
  notes: z.string().optional(),
});

export default function CheckoutPage() {
  const { cartItems, totalPrice, totalItems, clearCart } = useCart();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const firestore = useFirestore();
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', phone: '', address: '', notes: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!firestore || cartItems.length === 0) return;
    setIsSubmitting(true);

    const productSummary = cartItems.map(item => `${item.product.name} (x${item.quantity})`).join(', ');

    // --- Google Sheets Data ---
    const scriptURL = 'https://script.google.com/macros/s/AKfycbxRSV-3IXEZ-fqKNWRQwUZO6ma1ntCoMxZsn5b7imUTgk-Iqo28pekk4rudfkFaGJTY/exec';
    const formData = new FormData();
    formData.append('timestamp', new Date().toISOString());
    formData.append('name', values.name);
    formData.append('phone', `'${values.phone}`);
    formData.append('address', values.address);
    formData.append('notes', values.notes || '');
    formData.append('productSummary', productSummary);

    // --- Firestore Data ---
    const orderData = {
      customerName: values.name,
      phone: values.phone,
      address: values.address,
      notes: values.notes || '',
      productSummary,
      totalPrice,
      status: 'Pending' as const,
      createdAt: serverTimestamp(),
    };
    
    try {
      // Perform both operations
      const firestorePromise = addDoc(collection(firestore, 'orders'), orderData);
      const sheetsPromise = fetch(scriptURL, { method: 'POST', body: formData });
      
      await Promise.all([firestorePromise, sheetsPromise]);
      
      toast({
        title: 'Đặt hàng thành công!',
        description: 'Cảm ơn bạn. Chúng tôi sẽ sớm liên hệ để xác nhận đơn hàng.',
      });
      clearCart();
      router.push('/products');
    } catch (error) {
      console.error('Error submitting order: ', error);
      toast({
        title: 'Có lỗi xảy ra',
        description: 'Không thể gửi đơn hàng của bạn. Vui lòng thử lại sau.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!isClient || (cartItems.length === 0 && !isSubmitting)) {
      return (
         <div className="container mx-auto text-center py-20 flex flex-col items-center gap-4">
            <ShoppingCart className="h-16 w-16 text-muted-foreground" />
            <h1 className="text-2xl font-bold">Giỏ hàng của bạn đang trống</h1>
            <p className="text-muted-foreground">Không có sản phẩm nào để thanh toán.</p>
            <Button asChild><a href="/products">Quay lại mua sắm</a></Button>
        </div>
      )
  }

  return (
    <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-center mb-8">Thanh toán</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
                <h2 className="text-xl font-semibold mb-4">Thông tin giao hàng</h2>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                       <FormField control={form.control} name="name" render={({ field }) => ( <FormItem> <FormLabel>Họ và tên</FormLabel> <FormControl><Input placeholder="Nguyễn Văn A" {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                       <FormField control={form.control} name="phone" render={({ field }) => ( <FormItem> <FormLabel>Số điện thoại</FormLabel> <FormControl><Input placeholder="09xxxxxxxx" {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                       <FormField control={form.control} name="address" render={({ field }) => ( <FormItem> <FormLabel>Địa chỉ nhận hàng</FormLabel> <FormControl><Input placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/TP" {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                       <FormField control={form.control} name="notes" render={({ field }) => ( <FormItem> <FormLabel>Ghi chú (tùy chọn)</FormLabel> <FormControl><Textarea placeholder="Ví dụ: Giao hàng trong giờ hành chính..." {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                       <Button type="submit" disabled={isSubmitting} className="w-full mt-6" size="lg">
                           {isSubmitting ? 'Đang xử lý...' : 'Xác nhận và Đặt hàng'}
                       </Button>
                    </form>
                </Form>
            </div>
             <div className="bg-secondary/30 rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">Đơn hàng của bạn ({totalItems})</h2>
                <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                    {cartItems.map(item => (
                        <div key={item.product.id} className="flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                 <Image src={item.product.imageUrl} alt={item.product.name} width={56} height={56} className="rounded-md object-cover" />
                                 <div>
                                    <p className="font-medium">{item.product.name}</p>
                                    <p className="text-sm text-muted-foreground">Số lượng: {item.quantity}</p>
                                 </div>
                            </div>
                            <p className="font-medium">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.product.price * item.quantity)}</p>
                        </div>
                    ))}
                </div>
                <hr className="my-6" />
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <span>Tạm tính</span>
                        <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalPrice)}</span>
                    </div>
                     <div className="flex justify-between">
                        <span>Phí vận chuyển</span>
                        <span>Miễn phí</span>
                    </div>
                    <hr className="my-2"/>
                     <div className="flex justify-between text-lg font-bold">
                        <span>Tổng cộng</span>
                        <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalPrice)}</span>
                    </div>
                </div>
             </div>
        </div>
    </div>
  );
}
