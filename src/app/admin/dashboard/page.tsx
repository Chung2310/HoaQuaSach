'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Package,
  FileText,
  Users,
  ShoppingCart,
  TrendingUp,
  Clock,
  MoreVertical,
  Edit,
  Trash2,
  Plus,
  Filter,
  ListFilter,
  Search,
} from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect, useMemo } from 'react';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase';
import type { Product, NewsArticle } from '@/lib/types';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';


export default function DashboardPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [news, setNews] = useState<NewsArticle[]>([]);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [loadingNews, setLoadingNews] = useState(true);
    const firestore = useFirestore();

    const productsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'products'), orderBy('createdAt', 'desc'), limit(3));
    }, [firestore]);
    
    const newsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'news'), orderBy('createdAt', 'desc'), limit(2));
    }, [firestore]);

    useEffect(() => {
        if (!productsQuery) return;
        const unsubscribeProducts = onSnapshot(productsQuery, (snapshot) => {
            const productData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
            setProducts(productData);
            setLoadingProducts(false);
        });
        return () => unsubscribeProducts();
    }, [productsQuery]);

    useEffect(() => {
        if (!newsQuery) return;
        const unsubscribeNews = onSnapshot(newsQuery, (snapshot) => {
            const newsData = snapshot.docs.map(doc => ({ 
                id: doc.id, 
                ...doc.data(),
                createdAt: doc.data().createdAt?.toDate()
            } as NewsArticle));
            setNews(newsData);
            setLoadingNews(false);
        });
        return () => unsubscribeNews();
    }, [newsQuery]);


  return (
    <div className="flex flex-col gap-8">
      {/* Quick Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 flex items-start justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-muted-foreground text-sm font-medium mb-1">
              Tổng sản phẩm
            </p>
            <h3 className="text-3xl font-bold text-text-main">12</h3>
            <p className="text-green-600 text-sm font-medium mt-1 flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              +5 mới tuần này
            </p>
          </div>
          <div className="size-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
            <Package className="h-6 w-6" />
          </div>
        </Card>
        <Card className="p-5 flex items-start justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-muted-foreground text-sm font-medium mb-1">
              Bài viết đã đăng
            </p>
            <h3 className="text-3xl font-bold text-text-main">5</h3>
            <p className="text-green-600 text-sm font-medium mt-1 flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              +2 bài viết mới
            </p>
          </div>
          <div className="size-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <FileText className="h-6 w-6" />
          </div>
        </Card>
        <Card className="p-5 flex items-start justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-muted-foreground text-sm font-medium mb-1">
              Đơn hàng cần xử lý
            </p>
            <h3 className="text-3xl font-bold text-text-main">8</h3>
            <p className="text-orange-600 text-sm font-medium mt-1 flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Cần giao gấp
            </p>
          </div>
          <div className="size-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
            <ShoppingCart className="h-6 w-6" />
          </div>
        </Card>
      </section>

      {/* PRODUCT MANAGEMENT SECTION */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-text-main">
              Sản phẩm mới nhất
            </h3>
            <p className="text-muted-foreground text-sm">
              Xem nhanh các sản phẩm vừa được thêm vào.
            </p>
          </div>
          <Button asChild className="shadow-lg shadow-primary/20">
            <Link href="/admin/products">
              <Plus className="h-4 w-4" />
              Quản lý sản phẩm
            </Link>
          </Button>
        </div>
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <Table className="min-w-[800px]">
              <TableHeader>
                <TableRow>
                  <TableHead>Sản phẩm</TableHead>
                  <TableHead>Danh mục</TableHead>
                  <TableHead>Giá bán (VNĐ)</TableHead>
                  <TableHead className="text-right">Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loadingProducts ? (
                    Array.from({ length: 3 }).map((_, i) => (
                        <TableRow key={i}>
                            <TableCell><Skeleton className="h-12 w-48" /></TableCell>
                            <TableCell><Skeleton className="h-6 w-32" /></TableCell>
                            <TableCell><Skeleton className="h-6 w-24" /></TableCell>
                             <TableCell className="text-right"><Skeleton className="h-8 w-8 ml-auto" /></TableCell>
                        </TableRow>
                    ))
                ) : products.map((product) => (
                  <TableRow key={product.id} className="hover:bg-secondary/30 group">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Image
                          src={product.imageUrl}
                          alt={product.name}
                          width={48}
                          height={48}
                          className="size-12 rounded-lg object-cover border"
                        />
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-xs text-muted-foreground">ID: {product.id.substring(0,6)}...</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{product.category}</TableCell>
                    <TableCell className="font-medium">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}</TableCell>
                    <TableCell className="text-right">
                       <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button asChild variant="ghost" size="icon" className="h-8 w-8" title="Chỉnh sửa"><Link href={`/admin/products`}><Edit className="h-4 w-4" /></Link></Button>
                        <Button asChild variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" title="Xóa"><Link href={`/admin/products/${product.id}/delete`}><Trash2 className="h-4 w-4" /></Link></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </section>

      {/* BLOG MANAGEMENT SECTION */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-text-main">Bài viết Blog gần đây</h3>
            <p className="text-muted-foreground text-sm">Chia sẻ kiến thức về hoa quả sạch và sống xanh</p>
          </div>
          <Button asChild variant="secondary" >
            <Link href="/admin/news">
              <Edit className="h-4 w-4" />
              Quản lý bài viết
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {loadingNews ? (
                Array.from({length: 2}).map((_, i) => (
                    <Card key={i} className="p-4 flex gap-4">
                        <Skeleton className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 rounded-lg"/>
                        <div className="flex flex-col flex-1 justify-between py-1">
                            <Skeleton className="h-4 w-1/4 mb-2"/>
                            <Skeleton className="h-6 w-full mb-2"/>
                            <Skeleton className="h-4 w-1/2"/>
                        </div>
                    </Card>
                ))
            ) : news.map((post, i) => (
                <Card key={i} className="p-4 flex gap-4 group hover:border-primary/50 transition-colors cursor-pointer">
                    <Image src={post.imageUrl} alt={post.title} width={128} height={128} className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 rounded-lg object-cover" />
                    <div className="flex flex-col flex-1 justify-between py-1">
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-bold text-primary uppercase tracking-wide">Tin tức</span>
                            </div>
                            <h4 className="font-bold text-text-main text-lg leading-tight line-clamp-2 mb-1 group-hover:text-primary transition-colors">{post.title}</h4>
                             <p className="text-xs text-muted-foreground">{post.createdAt ? new Date(post.createdAt).toLocaleDateString('vi-VN') : '...'} • Bởi {post.author}</p>
                        </div>
                        <div className="flex items-center justify-end gap-2 mt-2">
                             <Button asChild variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-text-main"><Link href={`/news/${post.id}`} target="_blank"><Edit className="h-4 w-4" /></Link></Button>
                            <Button asChild variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive"><Link href="/admin/news"><Trash2 className="h-4 w-4" /></Link></Button>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
      </section>
    </div>
  );
}
    
