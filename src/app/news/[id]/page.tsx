import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

// Mock data
const article = {
  id: '1',
  title: 'Lợi ích tuyệt vời của việc ăn trái cây mỗi ngày',
  content: `
    <p>Ăn trái cây mỗi ngày là một trong những thói quen tốt nhất bạn có thể duy trì cho sức khỏe của mình. Trái cây không chỉ ngon miệng mà còn chứa đầy đủ vitamin, khoáng chất, chất xơ và chất chống oxy hóa cần thiết cho cơ thể.</p>
    <h3 class="font-bold text-lg mt-4 mb-2">1. Cung cấp Vitamin và Khoáng chất</h3>
    <p>Mỗi loại trái cây cung cấp một loạt các vitamin và khoáng chất khác nhau. Ví dụ, cam và dâu tây rất giàu vitamin C, giúp tăng cường hệ miễn dịch. Chuối là nguồn cung cấp kali tuyệt vời, tốt cho huyết áp và sức khỏe tim mạch.</p>
    <h3 class="font-bold text-lg mt-4 mb-2">2. Giàu chất xơ</h3>
    <p>Chất xơ trong trái cây giúp hệ tiêu hóa hoạt động trơn tru, ngăn ngừa táo bón và có thể giúp giảm nguy cơ mắc các bệnh về đường ruột. Chất xơ cũng giúp bạn cảm thấy no lâu hơn, hỗ trợ việc kiểm soát cân nặng.</p>
    <h3 class="font-bold text-lg mt-4 mb-2">3. Chống lại bệnh tật</h3>
    <p>Các chất chống oxy hóa trong trái cây, như flavonoid và carotenoid, giúp bảo vệ tế bào của bạn khỏi bị hư hại bởi các gốc tự do. Điều này có thể làm giảm nguy cơ mắc các bệnh mãn tính như bệnh tim, ung thư và tiểu đường loại 2.</p>
    <p class="mt-4">Hãy bắt đầu thêm nhiều loại trái cây vào chế độ ăn uống của bạn ngay hôm nay để tận hưởng những lợi ích sức khỏe tuyệt vời mà chúng mang lại!</p>
    `,
  imageUrl: placeholderImages.find(p => p.id === 'news1')!.imageUrl,
  author: 'Bác sĩ Dinh dưỡng',
  createdAt: new Date(),
};

const relatedNews = [
    { id: '2', title: 'Mùa nào thức nấy: Khám phá trái cây theo mùa ở Việt Nam', imageUrl: placeholderImages.find(p => p.id === 'news2')!.imageUrl },
    { id: '3', title: 'Cách chọn sầu riêng ngon không phải ai cũng biết', imageUrl: placeholderImages.find(p => p.id === 'product4')!.imageUrl },
]

export default function NewsDetailPage({ params }: { params: { id: string } }) {

  return (
    <div className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold font-headline text-center">{article.title}</h1>
                    <div className="flex justify-center items-center gap-6 text-muted-foreground mt-4 text-sm">
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>{format(article.createdAt, "PPP", { locale: vi })}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>{article.author}</span>
                        </div>
                    </div>
                </div>

                <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-lg mb-8">
                    <Image
                        src={article.imageUrl}
                        alt={article.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                
                <div className="prose prose-lg max-w-none bg-background p-8 rounded-lg shadow-sm"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />

                <div className="mt-12">
                    <h2 className="text-2xl font-bold font-headline mb-6 text-center">Các bài viết khác</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {relatedNews.map(item => (
                            <Link href={`/news/${item.id}`} key={item.id} className="block group">
                                <Card className="overflow-hidden h-full transition-shadow duration-300 group-hover:shadow-xl">
                                    <CardContent className="p-0">
                                        <div className="relative w-full h-48">
                                            <Image src={item.imageUrl} alt={item.title} fill className="object-cover"/>
                                        </div>
                                        <div className="p-4">
                                            <h3 className="font-semibold group-hover:text-primary transition-colors">{item.title}</h3>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </div>
                 <div className="text-center mt-12">
                    <Button asChild>
                        <Link href="/news">
                            Trở về trang tin tức
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    </div>
  );
}
