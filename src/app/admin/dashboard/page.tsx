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

const products = [
  {
    id: 'DT-001',
    name: 'Dâu Tây Đà Lạt',
    category: 'Trái cây nội địa',
    price: '180.000 đ/kg',
    stock: '45 kg',
    status: 'Còn hàng',
    imageUrl: 'https://images.unsplash.com/photo-1587393855524-283934b015e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxmcmVzaCUyMHN0cmF3YmVycmllc3xlbnwwfHx8fDE3NjkyOTI4ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'C-023',
    name: 'Chuối Cavendish',
    category: 'Trái cây nhập khẩu',
    price: '35.000 đ/kg',
    stock: '120 kg',
    status: 'Còn hàng',
    imageUrl: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxiYW5hbmFzfGVufDB8fHx8MTc2OTI5MjkzMXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'DL-009',
    name: 'Dưa lưới Nhật Bản',
    category: 'Trái cây nhập khẩu',
    price: '250.000 đ/trái',
    stock: '0',
    status: 'Hết hàng',
    imageUrl: 'https://images.unsplash.com/photo-1599558133519-de58b5311090?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxjYW50YWxvdXBlfGVufDB8fHx8MTc2OTI5Mjk1OXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const blogPosts = [
    {
        category: "Sống xanh",
        status: "Đã đăng",
        title: "Lợi ích tuyệt vời của việc ăn trái cây mỗi ngày",
        date: "12/05/2023",
        author: "Minh Hoàng",
        imageUrl: "https://images.unsplash.com/photo-1490818387583-1b21eac69019?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxoZWFsdGh5JTIwZm9vZHxlbnwwfHx8fDE3NjkyOTMwMDR8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
        category: "Nông trại",
        status: "Bản nháp",
        title: "Quy trình trồng dâu tây sạch tại Đà Lạt",
        date: "Cập nhật 2 giờ trước",
        author: "Lan Anh",
        imageUrl: "https://images.unsplash.com/photo-1519996529931-28324d5a630e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzdHJhd2JlcnJ5JTIwZmllbGR8ZW58MHx8fHwxNzY5MjkyOTgzfDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Quick Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 flex items-start justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-muted-foreground text-sm font-medium mb-1">
              Tổng sản phẩm
            </p>
            <h3 className="text-3xl font-bold text-text-main">124</h3>
            <p className="text-green-600 text-sm font-medium mt-1 flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              +12 mới tuần này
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
            <h3 className="text-3xl font-bold text-text-main">45</h3>
            <p className="text-green-600 text-sm font-medium mt-1 flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              +3 bài viết mới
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
              Quản lý Sản phẩm
            </h3>
            <p className="text-muted-foreground text-sm">
              Danh sách các loại hoa quả hiện có tại cửa hàng
            </p>
          </div>
          <Button className="shadow-lg shadow-primary/20">
            <Plus className="h-4 w-4" />
            Thêm sản phẩm
          </Button>
        </div>
        <Card className="overflow-hidden">
          <div className="p-4 border-b flex flex-wrap gap-3 items-center justify-between">
            <div className="flex items-center gap-2">
              <Button variant="secondary" className="h-9 text-sm px-3">
                <Filter className="h-4 w-4" />
                Lọc
              </Button>
              <Button variant="secondary" className="h-9 text-sm px-3">
                <ListFilter className="h-4 w-4" />
                Sắp xếp
              </Button>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <input
                className="w-full h-9 pl-9 pr-3 rounded-lg border bg-secondary/30 text-sm focus:ring-1 focus:ring-primary focus:border-primary"
                placeholder="Tìm tên hoa quả..."
                type="text"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <Table className="min-w-[800px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">
                    <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                  </TableHead>
                  <TableHead>Sản phẩm</TableHead>
                  <TableHead>Danh mục</TableHead>
                  <TableHead>Giá bán (VNĐ)</TableHead>
                  <TableHead>Tồn kho</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead className="text-right">Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id} className="hover:bg-secondary/30 group">
                    <TableCell>
                      <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                    </TableCell>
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
                          <p className="text-xs text-muted-foreground">SKU: {product.id}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{product.category}</TableCell>
                    <TableCell className="font-medium">{product.price}</TableCell>
                    <TableCell>{product.stock}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${product.status === 'Còn hàng' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        <span className={`size-1.5 rounded-full ${product.status === 'Còn hàng' ? 'bg-green-600' : 'bg-gray-500'}`}></span>
                        {product.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                       <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8" title="Chỉnh sửa"><Edit className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" title="Xóa"><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="p-4 border-t flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Hiển thị 1-3 trong 124 sản phẩm</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>Trước</Button>
              <Button variant="secondary" size="sm">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <Button variant="outline" size="sm">Sau</Button>
            </div>
          </div>
        </Card>
      </section>

      {/* BLOG MANAGEMENT SECTION */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-text-main">Quản lý Bài viết Blog</h3>
            <p className="text-muted-foreground text-sm">Chia sẻ kiến thức về hoa quả sạch và sống xanh</p>
          </div>
          <Button variant="secondary">
            <Edit className="h-4 w-4" />
            Viết bài mới
          </Button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {blogPosts.map((post, i) => (
                <Card key={i} className="p-4 flex gap-4 group hover:border-primary/50 transition-colors cursor-pointer">
                    <Image src={post.imageUrl} alt={post.title} width={128} height={128} className={`w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 rounded-lg object-cover ${post.status === "Bản nháp" && "grayscale opacity-80"}`} />
                    <div className="flex flex-col flex-1 justify-between py-1">
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-bold text-primary uppercase tracking-wide">{post.category}</span>
                                <span className={`status-badge text-[10px] py-0.5 ${post.status === "Đã đăng" ? "bg-blue-50 text-blue-600" : "bg-gray-100 text-gray-600"}`}>{post.status}</span>
                            </div>
                            <h4 className="font-bold text-text-main text-lg leading-tight line-clamp-2 mb-1 group-hover:text-primary transition-colors">{post.title}</h4>
                            <p className="text-xs text-muted-foreground">{post.date} • Bởi {post.author}</p>
                        </div>
                        <div className="flex items-center justify-end gap-2 mt-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-text-main"><Edit className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
      </section>
    </div>
  );
}