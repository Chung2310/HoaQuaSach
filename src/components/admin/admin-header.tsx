'use client'
import { Bell, HelpCircle, Search } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useResource } from '@/lib/api';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

function OrderNotifications() {
    const { data, loading } = useResource<{ pendingOrderCount: number } | null>('dashboard', null);
    if (loading) return <p role="status">Đang tải thông báo…</p>;
    if (!data) return <p role="alert">Không tải được thông báo. Vui lòng thử lại.</p>;
    if (!data.pendingOrderCount) return <p>Hiện không có đơn hàng chờ xử lý.</p>;
    return (
        <>
            <p>Có {data.pendingOrderCount} đơn hàng đang chờ xử lý.</p>
            <DialogClose asChild>
                <Button asChild><Link href="/admin/orders">Xem đơn hàng</Link></Button>
            </DialogClose>
        </>
    );
}

export function AdminHeader() {
    const pathname = usePathname();
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const syncSearch = () => {
            setSearchQuery(pathname === '/admin/products'
                ? new URLSearchParams(window.location.search).get('q') ?? ''
                : '');
        };
        syncSearch();
        window.addEventListener('popstate', syncSearch);
        return () => window.removeEventListener('popstate', syncSearch);
    }, [pathname]);

    const handleSearchChange = (value: string) => {
        setSearchQuery(value);
        const query = value ? '?q=' + encodeURIComponent(value) : '';
        router.replace('/admin/products' + query, { scroll: false });
    };

    return (
        <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b bg-background px-6">
            <div className="hidden lg:flex items-center gap-4">
                <h1 className="text-xl font-semibold text-foreground hidden lg:block">Quản lý Cửa hàng</h1>
            </div>
            <div className="flex min-w-0 items-center gap-2 pl-7 sm:gap-4 lg:pl-0 ml-auto">
                <form role="search" onSubmit={event => event.preventDefault()} className="relative min-w-0">
                    <Input type="search" aria-label="Tìm sản phẩm" placeholder="Tìm sản phẩm..." value={searchQuery} onChange={event => handleSearchChange(event.target.value)} className="pl-10 w-full md:w-64 bg-secondary/60 border-none rounded-full" />
                    <button type="button" aria-label="Tìm kiếm" onClick={() => handleSearchChange(searchQuery)} className="absolute inset-y-0 left-0 flex w-10 items-center justify-center text-muted-foreground">
                        <Search className="h-5 w-5" />
                    </button>
                </form>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full" aria-label="Thông báo">
                            <Bell className="h-5 w-5" />
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Thông báo</DialogTitle>
                            <DialogDescription>Đơn hàng cần xử lý tại cửa hàng.</DialogDescription>
                        </DialogHeader>
                        <OrderNotifications />
                    </DialogContent>
                </Dialog>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full" aria-label="Trợ giúp">
                            <HelpCircle className="h-5 w-5" />
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Trợ giúp</DialogTitle>
                            <DialogDescription>Câu hỏi thường gặp khi quản lý cửa hàng.</DialogDescription>
                        </DialogHeader>
                        <dl className="space-y-4 text-sm">
                            <div>
                                <dt className="font-semibold">Làm sao để thêm sản phẩm?</dt>
                                <dd>Trong mục Sản phẩm, chọn “Thêm Sản phẩm”, điền thông tin, chọn ảnh và lưu.</dd>
                            </div>
                            <div>
                                <dt className="font-semibold">Cập nhật trạng thái đơn hàng ở đâu?</dt>
                                <dd>Trong mục Đơn hàng, mở danh sách trạng thái ở dòng của đơn cần cập nhật rồi chọn trạng thái mới.</dd>
                            </div>
                        </dl>
                    </DialogContent>
                </Dialog>
            </div>
        </header>
    )
}
