'use client';
import { save, uploadImage } from '@/lib/api';
import { useUser } from '@/lib/session';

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { Product } from '@/lib/types';
import { useState } from 'react';
import { translateToVietnamese } from '@/ai/flows/translate-to-vietnamese';
import { Languages } from 'lucide-react';
import { ProductImage } from '@/components/products/product-image';

const formSchema = z.object({
  name: z.string().min(2, 'Tên phải có ít nhất 2 ký tự.'),
  price: z.coerce.number().min(0, 'Giá không được âm.'),
  unit: z.string().optional(),
  origin: z.string().optional(),
  stock: z.coerce.number().min(0, 'Tồn kho không hợp lệ').optional(),
  sku: z.string().optional(),
  category: z.string().min(1, 'Vui lòng chọn danh mục.'),
  description: z.string().min(10, 'Mô tả phải có ít nhất 10 ký tự.'),
  image: z.any(),
});

interface ProductFormProps {
  product?: Product | null;
  onFinished: () => void;
}

export function ProductForm({ product, onFinished }: ProductFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const { user, isUserLoading } = useUser();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: product?.name || '',
      price: product?.price || 0,
      unit: product?.unit || '',
      origin: product?.origin || '',
      stock: product?.stock || 0,
      sku: product?.sku || '',
      category: product?.category || '',
      description: product?.description || '',
      image: null,
    },
  });

  async function handleTranslate() {
    const description = form.getValues('description');
    if (!description) {
      toast({ title: 'Chưa có mô tả', description: 'Vui lòng nhập mô tả trước khi dịch.', variant: 'destructive' });
      return;
    }
    setIsTranslating(true);
    try {
      const result = await translateToVietnamese({ text: description });
      if (result.translatedText) {
        form.setValue('description', result.translatedText);
        toast({ title: 'Dịch thành công!', description: 'Mô tả đã được dịch sang tiếng Việt.' });
      }
    } catch (error) {
      toast({ title: 'Lỗi dịch', description: 'Không thể dịch văn bản. Vui lòng thử lại.', variant: 'destructive' });
    } finally {
      setIsTranslating(false);
    }
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
      toast({ title: 'Chưa xác thực', description: 'Vui lòng đăng nhập để thực hiện thao tác này.', variant: 'destructive' });
      return;
    }
    setIsSubmitting(true);
    try {
      let imageUrl = product?.imageUrl || '';
      if (values.image && values.image.length > 0) {
        const file = values.image[0] as File;
        imageUrl = await uploadImage(file);
      } else if (!product) {
        toast({ title: 'Thiếu hình ảnh', description: 'Vui lòng chọn hình ảnh cho sản phẩm mới.', variant: 'destructive'});
        setIsSubmitting(false);
        return;
      }
      
      const productData = {
        name: values.name,
        price: values.price,
        unit: values.unit,
        origin: values.origin,
        stock: values.stock,
        sku: values.sku,
        category: values.category,
        description: values.description,
        imageUrl: imageUrl,
      };

      if (product) {
        // Update existing product
        const productRef = 'products/' + encodeURIComponent(product.id);
        await save(productRef, 'PATCH', productData);
        toast({ title: 'Thành công', description: 'Sản phẩm đã được cập nhật.' });
      } else {
        // Add new product
        await save('products', 'POST', productData);
        toast({ title: 'Thành công', description: 'Sản phẩm mới đã được thêm.' });
      }
      onFinished();
    } catch (error) {
      console.error('Error submitting form: ', error);
      toast({ title: 'Có lỗi xảy ra', description: error instanceof Error ? error.message : 'Không thể lưu sản phẩm.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tên sản phẩm</FormLabel>
              <FormControl><Input placeholder="Táo Gala" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Giá (VND)</FormLabel>
                <FormControl><Input type="number" placeholder="50000" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="unit"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Đơn vị tính</FormLabel>
                <FormControl><Input placeholder="kg, quả, hộp" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
           <FormField
            control={form.control}
            name="stock"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tồn kho</FormLabel>
                <FormControl><Input type="number" placeholder="100" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="sku"
            render={({ field }) => (
              <FormItem>
                <FormLabel>SKU</FormLabel>
                <FormControl><Input placeholder="VD: TNN-001" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="origin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nguồn gốc</FormLabel>
              <FormControl><Input placeholder="Ví dụ: Đà Lạt, Việt Nam" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Danh mục</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Chọn danh mục" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {product?.category && !['Combo quà tặng', 'Trái cây tươi', 'Rau củ quả', 'Mỳ, miến, hat, gia vi', 'Thịt, cá, trứng, hải sản', 'Sữa, nước, thực phẩm chức năng'].includes(product.category) && (
                      <SelectItem value={product.category}>{product.category}</SelectItem>
                    )}
                    <SelectItem value="Combo quà tặng">Combo quà tặng</SelectItem>
                    <SelectItem value="Trái cây tươi">Trái cây tươi</SelectItem>
                    <SelectItem value="Rau củ quả">Rau củ quả</SelectItem>
                    <SelectItem value="Mỳ, miến, hat, gia vi">Mỳ, miến, hat, gia vi</SelectItem>
                    <SelectItem value="Thịt, cá, trứng, hải sản">Thịt, cá, trứng, hải sản</SelectItem>
                    <SelectItem value="Sữa, nước, thực phẩm chức năng">Sữa, nước, thực phẩm chức năng</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <div className="flex justify-between items-center">
                <FormLabel>Mô tả</FormLabel>
                <Button type="button" variant="ghost" size="sm" onClick={handleTranslate} disabled={isTranslating}>
                  <Languages className="mr-2 h-4 w-4" />
                  {isTranslating ? 'Đang dịch...' : 'Dịch sang tiếng Việt'}
                </Button>
              </div>
              <FormControl><Textarea placeholder="Mô tả chi tiết về sản phẩm..." {...field} className="min-h-[100px]" /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="image"
          render={({ field: { onChange, value, ...rest } }) => (
            <FormItem>
              <FormLabel>Hình ảnh</FormLabel>
              <FormControl>
                <Input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e => onChange(e.target.files)} {...rest} />
              </FormControl>
              {product?.imageUrl && !value && (
                <div className='mt-2 text-sm text-muted-foreground'>
                  <p>Hình ảnh hiện tại:</p>
                  <ProductImage product={product} width={80} height={80} className="h-20 w-20 rounded-md object-cover mt-1" />
                </div>
              )}
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting || isUserLoading}>
            {isSubmitting ? 'Đang lưu...' : 'Lưu Sản phẩm'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
