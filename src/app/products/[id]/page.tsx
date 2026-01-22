'use client';

import { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
} from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import type { Product } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { ChevronRight, ShoppingCart, Star, Minus, Plus, Search } from 'lucide-react';
import { OrderModal } from '@/components/products/order-modal';

const ProductCard = ({ product, onBuyNowClick }: { product: Product; onBuyNowClick: (quantity: number) => void }) => {
  const [quantity, setQuantity] = useState(1);
  return (
    <Card
      key={product.id}
      className="group flex flex-col bg-white dark:bg-white/5 rounded-2xl border border-border-color dark:border-white/10 overflow-hidden hover:shadow-lg hover:border-primary/50 transition-all duration-300"
    >
      <CardContent className="p-0 flex flex-col flex-1">
        <Link
          href={`/products/${product.id}`}
          className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-white/5"
        >
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          />
           {product.isNew && (
            <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">
              Mới
            </div>
          )}
          {product.discount && (
             <div className="absolute top-3 right-3 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-full">
              -{product.discount}%
            </div>
          )}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <div className="bg-white text-text-main p-2 rounded-full hover:bg-primary hover:text-white shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
              <Search className="h-5 w-5" />
            </div>
          </div>
        </Link>
        <div className="p-4 flex flex-col flex-1">
          {product.origin && (
            <div className="mb-1 text-xs font-medium text-text-sub">
              {product.origin}
            </div>
          )}
          <h3 className="text-base font-bold text-text-main dark:text-white line-clamp-1 mb-2 flex-grow">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-lg font-extrabold text-primary">
              {new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND',
              }).format(product.price)}
            </span>
            {product.unit && <span className="text-sm font-normal text-muted-foreground">/ {product.unit}</span>}
          </div>
           <div className="mt-auto flex flex-col gap-2">
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Số lượng:</span>
                <div className="flex items-center rounded-lg border">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQuantity(q => Math.max(1, q-1))}><Minus className="h-4 w-4" /></Button>
                    <span className="w-8 text-center font-medium text-sm">{quantity}</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQuantity(q => q+1)}><Plus className="h-4 w-4" /></Button>
                </div>
            </div>
            <Button onClick={() => onBuyNowClick(quantity)} className="w-full" variant="default">
                Mua ngay
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
};


export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { id } = use(params);
  const firestore = useFirestore();
  const [quantity, setQuantity] = useState(1);
  const [modalOrder, setModalOrder] = useState<{ product: Product; quantity: number } | null>(null);


  useEffect(() => {
    if (!id || !firestore) return;

    const fetchProduct = async () => {
      setLoading(true);
      window.scrollTo(0, 0); // Scroll to top on new product load
      const productRef = doc(firestore, 'products', id);
      const productSnap = await getDoc(productRef);

      if (productSnap.exists()) {
        const productData = {
          id: productSnap.id,
          ...productSnap.data(),
          createdAt: productSnap.data().createdAt?.toDate(),
        } as Product;
        setProduct(productData);

        // Fetch related products
        if (productData.category) {
            const relatedQuery = query(
              collection(firestore, 'products'),
              where('category', '==', productData.category),
              where('__name__', '!=', productData.id),
              limit(4)
            );
            const relatedSnap = await getDocs(relatedQuery);
            const related = relatedSnap.docs.map(
              (doc) =>
                ({
                  id: doc.id,
                  ...doc.data(),
                  createdAt: doc.data().createdAt?.toDate(),
                } as Product)
            );
            setRelatedProducts(related);
        } else {
            setRelatedProducts([]);
        }

      } else {
        setProduct(null);
        console.error('No such document!');
      }
      setLoading(false);
    };

    fetchProduct();
  }, [id, firestore]);

  if (loading) {
    return (
      <div className="bg-background py-10">
        <div className="container mx-auto px-4">
           {/* Breadcrumb Skeleton */}
          <Skeleton className="h-6 w-1/4 mb-10" />
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
             {/* Image Skeleton */}
            <Skeleton className="aspect-square w-full rounded-xl" />
             {/* Info Skeleton */}
            <div className="flex flex-col gap-4">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-12 w-full mt-4" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto text-center py-20">
        <p className="text-xl font-medium">Không tìm thấy sản phẩm.</p>
        <Button asChild variant="link" className="mt-4 text-lg">
          <Link href="/products">Quay lại trang sản phẩm</Link>
        </Button>
      </div>
    );
  }
  
  const handleBuyNow = (productToOrder: Product, quantityToOrder: number) => {
    setModalOrder({ product: productToOrder, quantity: quantityToOrder });
  };


  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-10">
        <nav aria-label="Breadcrumb">
          <ol role="list" className="flex items-center space-x-2 text-sm">
            <li>
              <div className="flex items-center">
                <Link href="/products" className="font-medium text-muted-foreground hover:text-primary">
                  Sản phẩm
                </Link>
                <ChevronRight className="h-5 w-5 flex-shrink-0 text-gray-300 mx-2" />
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <Link href={`/products?category=${product.category}`} className="font-medium text-muted-foreground hover:text-primary">
                  {product.category}
                </Link>
                <ChevronRight className="h-5 w-5 flex-shrink-0 text-gray-300 mx-2" />
              </div>
            </li>
            <li className="text-sm">
              <span aria-current="page" className="font-medium text-foreground">
                {product.name}
              </span>
            </li>
          </ol>
        </nav>

        {/* Product info grid */}
        <div className="mt-8 grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image gallery */}
          <div>
             <div className="aspect-square w-full overflow-hidden rounded-xl border border-border">
                <Image
                    src={product.imageUrl}
                    alt={product.name}
                    width={600}
                    height={600}
                    className="h-full w-full object-cover object-center"
                    priority
                />
            </div>
          </div>

          {/* Product details */}
          <div className="flex flex-col">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{product.name}</h1>
             <div className="mt-3">
                <h3 className="sr-only">Đánh giá</h3>
                <div className="flex items-center">
                    <div className="flex items-center">
                        {[0, 1, 2, 3, 4].map((rating) => (
                        <Star
                            key={rating}
                            className='text-yellow-400 h-5 w-5 flex-shrink-0 fill-yellow-400'
                            aria-hidden="true"
                        />
                        ))}
                    </div>
                    <p className="sr-only">4 out of 5 stars</p>
                    <a href="#reviews" className="ml-3 text-sm font-medium text-primary hover:text-primary/80">
                        117 đánh giá
                    </a>
                </div>
            </div>
            <div className="mt-4">
              <div className="flex items-baseline gap-2">
                 <p className="text-4xl tracking-tight text-primary font-bold">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                </p>
                {product.unit && <span className="text-xl font-medium text-muted-foreground">/ {product.unit}</span>}
              </div>
            </div>
            
            <div className="mt-6">
                <h3 className="text-base font-medium text-foreground mb-2">Mô tả sản phẩm</h3>
                <div
                    className="space-y-4 text-base text-muted-foreground prose"
                    dangerouslySetInnerHTML={{ __html: product.description }}
                />
            </div>
            
            <div className="mt-auto pt-10">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-foreground">Số lượng</h3>
                    <div className="flex items-center rounded-lg border border-input">
                        <Button variant="ghost" size="icon" onClick={() => setQuantity(q => Math.max(1, q-1))}><Minus className="h-4 w-4"/></Button>
                        <span className="w-12 text-center font-medium">{quantity} {product.unit}</span>
                         <Button variant="ghost" size="icon" onClick={() => setQuantity(q => q+1)}><Plus className="h-4 w-4"/></Button>
                    </div>
                </div>

                <Button type="button" size="lg" className="w-full" onClick={() => handleBuyNow(product, quantity)}>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Mua ngay
                </Button>
            </div>
          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
            <div className="mt-24">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold tracking-tight text-foreground">Sản phẩm tương tự</h2>
                    <Button variant="ghost" asChild>
                        <Link href="/products">Xem tất cả <ChevronRight className="h-4 w-4 ml-1" /></Link>
                    </Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {relatedProducts.map((p) => (
                        <ProductCard key={p.id} product={p} onBuyNowClick={(quantity) => handleBuyNow(p, quantity)} />
                    ))}
                </div>
            </div>
        )}
      </div>
      <OrderModal
        product={modalOrder?.product ?? null}
        quantity={modalOrder?.quantity ?? 1}
        isOpen={!!modalOrder}
        onOpenChange={(open) => !open && setModalOrder(null)}
      />
    </div>
  )
}
