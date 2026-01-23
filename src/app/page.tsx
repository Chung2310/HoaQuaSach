import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { placeholderImages } from '@/lib/placeholder-images';
import { Star } from 'lucide-react';
import { CheckCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === 'sach_mart_hero');
  const farmerImage = placeholderImages.find(p => p.id === 'sach_mart_farmer');
  
  const categoryImages = {
    fresh_fruit: placeholderImages.find(p => p.id === 'sach_mart_cat_fresh_fruit'),
    vegetables: placeholderImages.find(p => p.id === 'sach_mart_cat_vegetables'),
    protein: placeholderImages.find(p => p.id === 'sach_mart_cat_protein'),
    gift: placeholderImages.find(p => p.id === 'sach_mart_cat_gift'),
  };

  const testimonialImages = {
    customer1: placeholderImages.find(p => p.id === 'sach_mart_customer1'),
    customer2: placeholderImages.find(p => p.id === 'sach_mart_customer2'),
    customer3: placeholderImages.find(p => p.id === 'sach_mart_customer3'),
  };

  return (
    <>
      <section className="relative">
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-black">
            <div className="absolute inset-0">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                  priority
                  data-ai-hint={heroImage.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
            </div>
            <div className="relative px-6 py-16 sm:px-12 sm:py-24 lg:py-32 xl:px-16">
              <div className="max-w-2xl">
                <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl mb-6">
                  Thưởng Thức <span className="text-primary">Vị Ngọt Tự Nhiên</span>
                </h1>
                <p className="mt-4 text-lg text-gray-200 sm:text-xl font-medium mb-8">
                  Cam kết 100% tươi ngon, nguồn gốc rõ ràng, giao hàng trong 2h. Mang thiên nhiên vào ngôi nhà của bạn.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button asChild className="bg-primary text-text-main hover:bg-green-400 font-bold px-6 py-3 text-base">
                    <Link href="/products">Mua sắm ngay</Link>
                  </Button>
                  <Button asChild variant="outline" className="bg-white/20 text-white backdrop-blur-sm hover:bg-white/30 font-bold px-6 py-3 text-base border-0">
                    <Link href="#">Xem khuyến mãi</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-background dark:bg-background-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-text-main dark:text-white sm:text-3xl">Danh Mục Sản Phẩm</h2>
              <p className="mt-2 text-text-sub">Lựa chọn những loại trái cây tươi ngon nhất</p>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-1 text-sm font-bold text-primary hover:text-green-600 transition-colors">
              Xem tất cả <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <Link href="/products?category=Trái%20cây%20tươi" className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-100">
              {categoryImages.fresh_fruit && <Image src={categoryImages.fresh_fruit.imageUrl} alt={categoryImages.fresh_fruit.description} width={400} height={500} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" data-ai-hint={categoryImages.fresh_fruit.imageHint}/>}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 p-4 w-full">
                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">Trái cây tươi</h3>
                <p className="text-sm text-gray-300">Nội địa &amp; nhập khẩu</p>
              </div>
            </Link>
            <Link href="/products?category=Rau%20củ%20quả" className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-100">
              {categoryImages.vegetables && <Image src={categoryImages.vegetables.imageUrl} alt={categoryImages.vegetables.description} width={400} height={500} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" data-ai-hint={categoryImages.vegetables.imageHint}/>}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 p-4 w-full">
                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">Rau củ quả</h3>
                <p className="text-sm text-gray-300">Chuẩn VietGAP</p>
              </div>
            </Link>
            <Link href="/products?category=Thịt,%20cá,%20trứng,%20hải%20sản" className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-100">
              {categoryImages.protein && <Image src={categoryImages.protein.imageUrl} alt={categoryImages.protein.description} width={400} height={500} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" data-ai-hint={categoryImages.protein.imageHint}/>}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 p-4 w-full">
                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">Thịt, cá, trứng, hải sản</h3>
                <p className="text-sm text-gray-300">Tươi sống mỗi ngày</p>
              </div>
            </Link>
            <Link href="/products?category=Combo%20quà%20tặng" className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-100">
              {categoryImages.gift && <Image src={categoryImages.gift.imageUrl} alt={categoryImages.gift.description} width={400} height={500} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" data-ai-hint={categoryImages.gift.imageHint}/>}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 p-4 w-full">
                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">Combo quà tặng</h3>
                <p className="text-sm text-gray-300">Sang trọng &amp; ý nghĩa</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-[#f0fdf4] dark:bg-background-dark border-y border-border-color dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-black tracking-tight text-text-main dark:text-white sm:text-4xl mb-4">Giá Trị Cốt Lõi</h2>
                <p className="text-lg text-text-sub dark:text-gray-400">Chúng tôi không chỉ bán trái cây, chúng tôi mang đến sự an tâm cho bữa ăn của gia đình bạn với quy trình kiểm soát nghiêm ngặt.</p>
              </div>
              <div className="grid gap-6">
                <div className="flex gap-4 p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-border-color dark:border-gray-700">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <span className="material-symbols-outlined text-3xl">verified_user</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-text-main dark:text-white">100% Sạch &amp; An Toàn</h3>
                    <p className="text-sm text-text-sub dark:text-gray-400 mt-1">Nông trại đạt chuẩn VietGAP, quy trình kiểm định dư lượng nghiêm ngặt trước khi thu hoạch.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-border-color dark:border-gray-700">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <span className="material-symbols-outlined text-3xl">eco</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-text-main dark:text-white">Tươi Ngon Tự Nhiên</h3>
                    <p className="text-sm text-text-sub dark:text-gray-400 mt-1">Thu hoạch sáng sớm và giao hàng trong ngày. Không chất bảo quản, giữ trọn hương vị.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-border-color dark:border-gray-700">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <span className="material-symbols-outlined text-3xl">local_shipping</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-text-main dark:text-white">Giao Hàng Thần Tốc</h3>
                    <p className="text-sm text-text-sub dark:text-gray-400 mt-1">Giao hàng trong 2h nội thành. Đóng gói cẩn thận, đảm bảo trái cây không dập nát.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-full min-h-[400px] lg:min-h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              {farmerImage && <Image src={farmerImage.imageUrl} alt={farmerImage.description} width={600} height={800} className="object-cover w-full h-full" data-ai-hint={farmerImage.imageHint}/>}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background dark:bg-background-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-black tracking-tight text-text-main dark:text-white mb-4">Khách Hàng Nói Gì?</h2>
            <p className="text-text-sub">Hơn 10,000 khách hàng đã tin dùng sản phẩm của Sạch Mart.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-border-color dark:border-gray-700 flex flex-col">
              <div className="flex gap-1 text-yellow-400 mb-4">
                <Star className="fill-current" /> <Star className="fill-current" /> <Star className="fill-current" /> <Star className="fill-current" /> <Star className="fill-current" />
              </div>
              <p className="text-text-main dark:text-gray-300 mb-6 flex-1">"Trái cây rất tươi, giao hàng siêu nhanh. Mình đặt buổi sáng mà trưa đã có để ăn tráng miệng rồi. Rất ưng ý với Sạch Mart!"</p>
              <div className="flex items-center gap-4">
                {testimonialImages.customer1 && <Image src={testimonialImages.customer1.imageUrl} alt={testimonialImages.customer1.description} width={40} height={40} className="rounded-full object-cover" data-ai-hint={testimonialImages.customer1.imageHint}/>}
                <div>
                  <h4 className="font-bold text-sm text-text-main dark:text-white">Chị Thu Hằng</h4>
                  <p className="text-xs text-text-sub">Võ Cường, TP. Bắc Ninh</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-border-color dark:border-gray-700 flex flex-col">
              <div className="flex gap-1 text-yellow-400 mb-4">
                <Star className="fill-current" /> <Star className="fill-current" /> <Star className="fill-current" /> <Star className="fill-current" /> <Star className="fill-current" />
              </div>
              <p className="text-text-main dark:text-gray-300 mb-6 flex-1">"Đã mua ở đây nhiều lần, chất lượng luôn ổn định. Thích nhất là dâu tây và nho, ngọt lịm và không bị dập. Sẽ ủng hộ dài dài."</p>
              <div className="flex items-center gap-4">
                {testimonialImages.customer2 && <Image src={testimonialImages.customer2.imageUrl} alt={testimonialImages.customer2.description} width={40} height={40} className="rounded-full object-cover" data-ai-hint={testimonialImages.customer2.imageHint} />}
                <div>
                  <h4 className="font-bold text-sm text-text-main dark:text-white">Anh Minh Tuấn</h4>
                  <p className="text-xs text-text-sub">Tiền An, TP. Bắc Ninh</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-border-color dark:border-gray-700 flex flex-col">
              <div className="flex gap-1 text-yellow-400 mb-4">
                 <Star className="fill-current" /> <Star className="fill-current" /> <Star className="fill-current" /> <Star className="fill-current" /> <Star style={{clipPath: 'inset(0 50% 0 0)'}} className="fill-current" />
              </div>
              <p className="text-text-main dark:text-gray-300 mb-6 flex-1">"Dịch vụ chăm sóc khách hàng tuyệt vời. Mình có phản hồi về một quả xoài bị cấn, shop đổi ngay quả mới trong vòng 1 nốt nhạc."</p>
              <div className="flex items-center gap-4">
                {testimonialImages.customer3 && <Image src={testimonialImages.customer3.imageUrl} alt={testimonialImages.customer3.description} width={40} height={40} className="rounded-full object-cover" data-ai-hint={testimonialImages.customer3.imageHint}/>}
                <div>
                  <h4 className="font-bold text-sm text-text-main dark:text-white">Chị Mai Lan</h4>
                  <p className="text-xs text-text-sub">Suối Hoa, TP. Bắc Ninh</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background dark:bg-background-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-primary/10 dark:bg-primary/5 px-6 py-16 sm:px-12 lg:px-16">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-xl">
                <h2 className="text-3xl font-black tracking-tight text-text-main dark:text-white sm:text-4xl mb-6">
                  Nhận Ưu Đãi Đặc Biệt
                </h2>
                <p className="text-lg text-text-sub dark:text-gray-300 mb-8">
                  Đăng ký ngay để nhận voucher giảm giá 20% cho đơn hàng đầu tiên và cập nhật thông tin về các loại trái cây mùa vụ mới nhất.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-primary" />
                    <span className="font-medium text-text-main dark:text-white">Trái cây tươi mỗi ngày</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-primary" />
                    <span className="font-medium text-text-main dark:text-white">Giao hàng siêu tốc</span>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8">
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-text-main dark:text-white mb-1" htmlFor="name">Họ tên</label>
                    <Input id="name" placeholder="Nhập họ tên của bạn" type="text" className="bg-gray-50 dark:bg-gray-700"/>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-text-main dark:text-white mb-1" htmlFor="phone">Số điện thoại</label>
                    <Input id="phone" placeholder="Nhập số điện thoại" type="tel" className="bg-gray-50 dark:bg-gray-700"/>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-text-main dark:text-white mb-1" htmlFor="message">Nội dung tin nhắn</label>
                    <Textarea id="message" placeholder="Bạn cần tư vấn gì thêm?" rows={3} className="bg-gray-50 dark:bg-gray-700" />
                  </div>
                  <Button type="button" className="mt-2 w-full bg-primary text-text-main hover:bg-green-400 font-bold">
                    Gửi Thông Tin
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
