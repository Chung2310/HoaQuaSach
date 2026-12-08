'use client';
import { save, request } from '@/lib/api';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { ProductImage } from '@/components/products/product-image';

export default function DeleteProductPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const { toast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchProduct = async () => {
      try {
        const docRef = 'products/' + encodeURIComponent(id as string);
        const record = await request<Product>(docRef);
        if (record) {
          setProduct(record);
        } else {
          toast({ title: 'Lỗi', description: 'Không tìm thấy sản phẩm.', variant: 'destructive' });
          router.push('/admin/products');
        }
      } catch (error) {
         toast({ title: 'Lỗi', description: 'Không thể tải thông tin sản phẩm.', variant: 'destructive' });
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, router, toast]);

  const handleDelete = async () => {
    if (!product) return;
    setIsDeleting(true);
    try {
      // Delete document from API
      await save('products/' + encodeURIComponent(product.id), 'DELETE');

      toast({ title: 'Thành công', description: `Sản phẩm "${product.name}" đã được xóa.` });
      router.push('/admin/products');
    } catch (error) {
      console.error('Error deleting product:', error);
      toast({ title: 'Lỗi', description: 'Không thể xóa sản phẩm.', variant: 'destructive' });
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-full">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Xác nhận Xóa Sản phẩm</CardTitle>
          <CardDescription>Bạn có chắc chắn muốn xóa vĩnh viễn sản phẩm này không? Hành động này không thể được hoàn tác.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-24 w-24" />
            </div>
          ) : product ? (
            <div className="flex items-center space-x-4">
              <ProductImage
                product={product}
                width={80}
                height={80}
                className="rounded-lg object-cover"
              />
              <div>
                <h3 className="font-bold">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{product.category}</p>
                <p className="text-sm font-medium">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                </p>
              </div>
            </div>
          ) : null}
        </CardContent>
        <CardFooter className="flex justify-end space-x-2">
          <Button variant="outline" onClick={() => router.back()} disabled={isDeleting}>
            Hủy
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={isDeleting || loading}>
            {isDeleting ? 'Đang xóa...' : 'Xóa vĩnh viễn'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
