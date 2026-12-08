
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Sprout, Eye, Gem, Tractor, FlaskConical, Truck, CheckCircle, Store, Mountain, ShieldCheck, MapPin, Ban } from 'lucide-react';

export default function AboutPage() {
  const heroImage = placeholderImages.find((p) => p.id === 'about_hero_farm');
  const teamMember1 = placeholderImages.find((p) => p.id === 'team_member_1');
  const teamMember2 = placeholderImages.find((p) => p.id === 'team_member_2');
  const teamMember3 = placeholderImages.find((p) => p.id === 'team_member_3');
  const teamMember4 = placeholderImages.find((p) => p.id === 'team_member_4');

  return (
    <div className="bg-background-light dark:bg-background-dark">
      {/* Hero Section */}
      <div className="relative flex w-full flex-col">
        <div className="container mx-auto px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-5">
            <div className="relative flex min-h-[480px] flex-col gap-6 overflow-hidden rounded-xl bg-cover bg-center bg-no-repeat items-center justify-center p-8 text-center w-full">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 1280px"
                  unoptimized
                  data-ai-hint={heroImage.imageHint}
                />
              )}
               <div className="absolute inset-0 bg-black/50"></div>
              <div className="flex flex-col gap-4 max-w-[800px] z-10">
                <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl lg:text-6xl drop-shadow-sm">
                  Chất Lượng Tươi Sạch,<br/>Trọn Vẹn Niềm Tin
                </h1>
                <h2 className="text-gray-100 text-lg font-medium leading-relaxed max-w-2xl mx-auto drop-shadow-sm">
                  Hơn cả một cửa hàng trái cây, Sạch Mart là hành trình mang những sản phẩm tinh túy nhất từ nông trại Việt đến bàn ăn của gia đình bạn.
                </h2>
              </div>
              <div className="flex flex-wrap gap-4 justify-center z-10">
                <Button size="lg" className="bg-primary hover:bg-green-400 text-base font-bold">
                  Khám phá ngay
                </Button>
              </div>
            </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="relative flex w-full flex-col py-10">
        <div className="container mx-auto px-4 md:px-10 lg:px-40">
          <div className="flex flex-col gap-10 px-4 py-6">
            <div className="flex flex-col gap-4 text-center items-center">
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Giá trị cốt lõi</span>
              <h2 className="text-text-main dark:text-white tracking-light text-3xl font-bold leading-tight md:text-4xl max-w-3xl">
                Sứ Mệnh & Tầm Nhìn
              </h2>
              <p className="text-text-main dark:text-gray-300 text-base font-normal leading-normal max-w-3xl">
                Chúng tôi không chỉ bán trái cây, chúng tôi trao gửi sức khỏe và niềm tin thông qua từng sản phẩm được chọn lọc kỹ càng.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-1 gap-4 rounded-xl border border-border bg-card p-6 flex-col hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-2">
                  <Sprout className="w-7 h-7" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-card-foreground text-xl font-bold leading-tight">Sứ mệnh</h3>
                  <p className="text-muted-foreground text-sm font-normal leading-relaxed">
                    Cung cấp nguồn trái cây sạch, rõ nguồn gốc xuất xứ, góp phần nâng cao chất lượng bữa ăn và sức khỏe cho mọi gia đình Việt.
                  </p>
                </div>
              </div>
              <div className="flex flex-1 gap-4 rounded-xl border border-border bg-card p-6 flex-col hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-2">
                  <Eye className="w-7 h-7" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-card-foreground text-xl font-bold leading-tight">Tầm nhìn</h3>
                  <p className="text-muted-foreground text-sm font-normal leading-relaxed">
                    Trở thành thương hiệu phân phối thực phẩm sạch hàng đầu tại Việt Nam, tiên phong trong việc ứng dụng công nghệ vào nông nghiệp.
                  </p>
                </div>
              </div>
              <div className="flex flex-1 gap-4 rounded-xl border border-border bg-card p-6 flex-col hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-2">
                  <Gem className="w-7 h-7" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-card-foreground text-xl font-bold leading-tight">Giá trị cốt lõi</h3>
                  <p className="text-muted-foreground text-sm font-normal leading-relaxed">
                    Trung thực trong kinh doanh, Tận tâm với khách hàng và Chất lượng là kim chỉ nam cho mọi hoạt động của Sạch Mart.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quality Process Section */}
      <div className="relative flex w-full flex-col bg-secondary/30 py-16">
        <div className="container mx-auto px-4 md:px-10 lg:px-40">
          <div className="flex flex-col gap-4 mb-12 text-center">
            <h2 className="text-text-main dark:text-white text-3xl font-bold leading-tight">Quy trình Từ Nông Trại đến Bàn Ăn</h2>
            <p className="text-muted-foreground text-base max-w-3xl mx-auto">Kiểm soát chặt chẽ từng khâu để đảm bảo độ tươi ngon tuyệt đối.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-primary/30 z-0"></div>
            <div className="flex flex-col items-center text-center relative z-10 group">
              <div className="w-14 h-14 rounded-full bg-white dark:bg-card border-2 border-primary flex items-center justify-center text-primary shadow-sm mb-4 group-hover:scale-110 transition-transform">
                <Tractor className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">1. Tuyển chọn vùng trồng</h3>
              <p className="text-sm text-muted-foreground px-4">Hợp tác trực tiếp với các nhà vườn đạt chuẩn VietGAP tại các vùng nguyên liệu nổi tiếng.</p>
            </div>
            <div className="flex flex-col items-center text-center relative z-10 group">
              <div className="w-14 h-14 rounded-full bg-white dark:bg-card border-2 border-primary flex items-center justify-center text-primary shadow-sm mb-4 group-hover:scale-110 transition-transform">
                <FlaskConical className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">2. Kiểm định chất lượng</h3>
              <p className="text-sm text-muted-foreground px-4">Lấy mẫu kiểm tra dư lượng thuốc bảo vệ thực vật trước khi thu hoạch.</p>
            </div>
            <div className="flex flex-col items-center text-center relative z-10 group">
              <div className="w-14 h-14 rounded-full bg-white dark:bg-card border-2 border-primary flex items-center justify-center text-primary shadow-sm mb-4 group-hover:scale-110 transition-transform">
                <Truck className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">3. Vận chuyển lạnh</h3>
              <p className="text-sm text-muted-foreground px-4">Vận chuyển bằng xe lạnh chuyên dụng trong ngày để giữ trọn độ tươi.</p>
            </div>
            <div className="flex flex-col items-center text-center relative z-10 group">
              <div className="w-14 h-14 rounded-full bg-white dark:bg-card border-2 border-primary flex items-center justify-center text-primary shadow-sm mb-4 group-hover:scale-110 transition-transform">
                <CheckCircle className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">4. Kiểm tra đầu vào</h3>
              <p className="text-sm text-muted-foreground px-4">Chọn lọc kỹ càng tại kho Sạch Mart trước khi đến tay khách hàng.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="relative flex w-full flex-col py-12">
        <div className="container mx-auto px-4 md:px-10 lg:px-40 flex flex-1 justify-center">
          <div className="flex flex-col max-w-4xl flex-1">
            <h2 className="text-text-main dark:text-white text-3xl font-bold leading-tight px-4 pb-8 pt-5 text-center">Hành trình phát triển</h2>
            <div className="grid grid-cols-[40px_1fr] gap-x-4 px-4">
              <div className="flex flex-col items-center gap-1 pt-3">
                <div className="text-primary bg-background dark:bg-background-dark z-10 p-1">
                  <Store />
                </div>
                <div className="w-[2px] bg-border h-full grow"></div>
              </div>
              <div className="flex flex-1 flex-col py-3 pb-8">
                <p className="text-text-main dark:text-white text-lg font-bold leading-normal">2018: Khởi đầu</p>
                <p className="text-muted-foreground text-base font-normal leading-normal">Khai trương cửa hàng đầu tiên tại Hà Nội với mong muốn mang thực phẩm sạch đến khu dân cư.</p>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-[2px] bg-border h-2"></div>
                <div className="text-primary bg-background dark:bg-background-dark z-10 p-1">
                  <Mountain />
                </div>
                <div className="w-[2px] bg-border h-full grow"></div>
              </div>
              <div className="flex flex-1 flex-col py-3 pb-8">
                <p className="text-text-main dark:text-white text-lg font-bold leading-normal">2019: Mở rộng vùng trồng</p>
                <p className="text-muted-foreground text-base font-normal leading-normal">Ký kết hợp tác chiến lược với 10 hợp tác xã nông nghiệp công nghệ cao tại Đà Lạt và Mộc Châu.</p>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-[2px] bg-border h-2"></div>
                <div className="text-primary bg-background dark:bg-background-dark z-10 p-1">
                  <ShieldCheck />
                </div>
                <div className="w-[2px] bg-border h-full grow"></div>
              </div>
              <div className="flex flex-1 flex-col py-3 pb-8">
                <p className="text-text-main dark:text-white text-lg font-bold leading-normal">2021: Đạt chuẩn VietGAP</p>
                <p className="text-muted-foreground text-base font-normal leading-normal">100% sản phẩm đầu vào được kiểm định và đạt chứng nhận tiêu chuẩn chất lượng an toàn vệ sinh thực phẩm.</p>
              </div>
              <div className="flex flex-col items-center gap-1 pb-3">
                <div className="w-[2px] bg-border h-2"></div>
                <div className="text-primary bg-background dark:bg-background-dark z-10 p-1">
                  <MapPin />
                </div>
              </div>
              <div className="flex flex-1 flex-col py-3">
                <p className="text-text-main dark:text-white text-lg font-bold leading-normal">2023: Hệ thống phân phối toàn quốc</p>
                <p className="text-muted-foreground text-base font-normal leading-normal">Mở rộng 20 chi nhánh trên cả nước và ra mắt ứng dụng đặt hàng trực tuyến Sạch Mart.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="relative flex w-full flex-col py-16 bg-white dark:bg-card">
        <div className="container mx-auto px-4 md:px-10 lg:px-40">
          <div className="flex flex-col gap-4 mb-10 items-center text-center">
            <h2 className="text-text-main dark:text-white text-3xl font-bold leading-tight">Đội Ngũ Điều Hành</h2>
            <p className="text-muted-foreground text-base max-w-3xl">Những người đứng sau sự thành công và chất lượng của Sạch Mart.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMember1 && <div className="flex flex-col gap-3 group">
              <div className="w-full aspect-[4/5] overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                <Image src={teamMember1.imageUrl} alt={teamMember1.description} width={400} height={500} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-ai-hint={teamMember1.imageHint}/>
              </div>
              <div className="flex flex-col">
                <h3 className="text-lg font-bold text-text-main dark:text-white">Nguyễn Văn A</h3>
                <p className="text-sm text-primary font-medium">CEO & Founder</p>
              </div>
            </div>}
             {teamMember2 && <div className="flex flex-col gap-3 group">
              <div className="w-full aspect-[4/5] overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                <Image src={teamMember2.imageUrl} alt={teamMember2.description} width={400} height={500} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-ai-hint={teamMember2.imageHint}/>
              </div>
              <div className="flex flex-col">
                <h3 className="text-lg font-bold text-text-main dark:text-white">Trần Thị B</h3>
                <p className="text-sm text-primary font-medium">Giám đốc Vận hành</p>
              </div>
            </div>}
            {teamMember3 && <div className="flex flex-col gap-3 group">
              <div className="w-full aspect-[4/5] overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                <Image src={teamMember3.imageUrl} alt={teamMember3.description} width={400} height={500} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-ai-hint={teamMember3.imageHint}/>
              </div>
              <div className="flex flex-col">
                <h3 className="text-lg font-bold text-text-main dark:text-white">Lê Văn C</h3>
                <p className="text-sm text-primary font-medium">Chuyên gia Nông nghiệp</p>
              </div>
            </div>}
            {teamMember4 && <div className="flex flex-col gap-3 group">
              <div className="w-full aspect-[4/5] overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                <Image src={teamMember4.imageUrl} alt={teamMember4.description} width={400} height={500} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-ai-hint={teamMember4.imageHint}/>
              </div>
              <div className="flex flex-col">
                <h3 className="text-lg font-bold text-text-main dark:text-white">Phạm Thị D</h3>
                <p className="text-sm text-primary font-medium">Quản lý Chất lượng</p>
              </div>
            </div>}
          </div>
        </div>
      </div>

      {/* Commitment Banner */}
      <div className="relative w-full py-16 bg-primary/10 dark:bg-primary/5">
        <div className="container mx-auto px-4 md:px-10 lg:px-40">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-7xl mx-auto">
            <div className="flex flex-col gap-2 max-w-lg">
              <h2 className="text-2xl md:text-3xl font-black text-text-main dark:text-white">Cam kết 3 KHÔNG</h2>
              <p className="text-muted-foreground">Chúng tôi đặt sức khỏe của người tiêu dùng lên hàng đầu với bộ tiêu chuẩn nghiêm ngặt nhất.</p>
            </div>
            <div className="flex flex-col gap-4 w-full md:w-auto">
              <div className="flex items-center gap-3 bg-white dark:bg-card px-6 py-3 rounded-lg shadow-sm">
                <Ban className="text-red-500" />
                <span className="font-bold text-text-main dark:text-white">Không chất bảo quản</span>
              </div>
              <div className="flex items-center gap-3 bg-white dark:bg-card px-6 py-3 rounded-lg shadow-sm">
                <Ban className="text-red-500" />
                <span className="font-bold text-text-main dark:text-white">Không dư lượng thuốc trừ sâu</span>
              </div>
              <div className="flex items-center gap-3 bg-white dark:bg-card px-6 py-3 rounded-lg shadow-sm">
                <Ban className="text-red-500" />
                <span className="font-bold text-text-main dark:text-white">Không nguồn gốc trôi nổi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
