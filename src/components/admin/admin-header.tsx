'use client'
import { Bell, HelpCircle, Menu, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';


export function AdminHeader() {
    return (
        <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b bg-background px-6">
            <div className="flex items-center gap-4">
                <h1 className="text-xl font-semibold text-foreground hidden lg:block">Quản lý Cửa hàng</h1>
            </div>
            <div className="flex items-center gap-4 ml-auto">
                <div className="relative hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Tìm kiếm..." className="pl-10 w-64 bg-secondary/60 border-none rounded-full" />
                </div>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Bell className="h-5 w-5" />
                    <span className="sr-only">Thông báo</span>
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <HelpCircle className="h-5 w-5" />
                     <span className="sr-only">Trợ giúp</span>
                </Button>
            </div>
        </header>
    )
}
