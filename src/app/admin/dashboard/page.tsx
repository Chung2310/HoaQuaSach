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
  Eye,
  Copy,
} from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect, useMemo } from 'react';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase';
import type { Product, NewsArticle } from '@/lib/types';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';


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
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Tổng sản phẩm</CardTitle>
            <div className="size-10 rounded-lg bg-green-100 flex items-center justify-center text-green-600">
                <Package className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">124</div>
            <p className="text-xs text-muted-foreground mt-1">+12 mới tuần này</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Bài viết đã đăng</CardTitle>
             <div className="size-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                <FileText className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">45</div>
            <p className="text-xs text-muted-foreground mt-1">+3 bài viết mới</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Đơn hàng cần xử lý</CardTitle>
              <div className="size-10 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600">
                <ShoppingCart className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8</div>
            <p className="text-xs text-destructive mt-1">Cần giao gấp</p>
          </CardContent>
        </Card>
      </section>


      {/* BLOG MANAGEMENT SECTION */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-text-main">Quản lý Bài viết Blog</h3>
            <p className="text-muted-foreground text-sm">Chia sẻ kiến thức về hoa quả sạch và sống xanh</p>
          </div>
          <Button asChild variant="outline" >
            <Link href="/admin/news">
              Viết bài mới
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {loadingNews ? (
                Array.from({length: 2}).map((_, i) => (
                    <Card key={i} className="p-4 flex gap-4">
                        <Skeleton className="w-32 h-32 flex-shrink-0 rounded-lg"/>
                        <div className="flex flex-col flex-1 justify-between py-1">
                            <Skeleton className="h-4 w-1/4 mb-2"/>
                            <Skeleton className="h-6 w-full mb-2"/>
                            <Skeleton className="h-4 w-1/2"/>
                        </div>
                    </Card>
                ))
            ) : news.map((post, i) => (
                <Card key={i} className="p-4 flex gap-4 group hover:border-primary/50 transition-colors">
                    <Image src={post.imageUrl} alt={post.title} width={128} height={128} className="w-32 h-32 flex-shrink-0 rounded-lg object-cover" />
                    <div className="flex flex-col flex-1 justify-between py-1">
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <Badge variant="secondary" className="text-xs font-bold text-sky-700 bg-sky-100 uppercase tracking-wide">
                                    {i % 2 === 0 ? 'Sống xanh' : 'Nông trại'}
                                </Badge>
                                 <Badge variant="outline" className={post.id ? 'text-green-700 bg-green-50' : ''}>
                                    {i % 2 === 0 ? 'Đã đăng' : 'Bản nháp'}
                                </Badge>
                            </div>
                            <h4 className="font-bold text-text-main text-lg leading-tight line-clamp-2 mb-1 group-hover:text-primary transition-colors">{post.title}</h4>
                             <p className="text-xs text-muted-foreground">{post.createdAt ? new Date(post.createdAt).toLocaleDateString('vi-VN') : '...'} • Bởi {post.author}</p>
                        </div>
                        <div className="flex items-center justify-end gap-1 mt-2">
                             <Button asChild variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-text-main"><Link href={`/news/${post.id}`} target="_blank"><Eye className="h-4 w-4" /></Link></Button>
                             <Button asChild variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-text-main"><Link href="/admin/news"><Edit className="h-4 w-4" /></Link></Button>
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
    

    
