import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { MapPin } from 'lucide-react';

export default function AboutPage() {
  const teamImage = placeholderImages.find((p) => p.id === 'about_team');
  const storeImage = placeholderImages.find((p) => p.id === 'about_store');

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline">Về Vườn Trái Cây Việt</h1>
          <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
            Tìm hiểu về câu chuyện, sứ mệnh và những con người đằng sau những sản phẩm tươi ngon nhất.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          {storeImage && (
            <div className="w-full h-80 relative rounded-lg overflow-hidden shadow-lg">
              <Image
                src={storeImage.imageUrl}
                alt={storeImage.description}
                fill
                className="object-cover"
                data-ai-hint={storeImage.imageHint}
              />
            </div>
          )}
          <div>
            <h2 className="text-3xl font-bold font-headline mb-4">Câu chuyện của chúng tôi</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Vườn Trái Cây Việt được thành lập với một niềm đam mê cháy bỏng: mang những sản phẩm nông nghiệp sạch, an toàn và tinh túy của Việt Nam đến với mọi gia đình. Chúng tôi bắt đầu từ một khu vườn nhỏ, nơi mỗi cây trồng được chăm sóc bằng cả trái tim và sự tôn trọng đối với thiên nhiên.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Qua nhiều năm, chúng tôi đã phát triển và hợp tác với nhiều nông dân địa phương có cùng chí hướng, xây dựng một cộng đồng bền vững và mang lại giá trị thực sự cho người tiêu dùng.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div className="md:order-2">
            {teamImage && (
              <div className="w-full h-80 relative rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={teamImage.imageUrl}
                  alt={teamImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={teamImage.imageHint}
                />
              </div>
            )}
          </div>
          <div className="md:order-1">
            <h2 className="text-3xl font-bold font-headline mb-4">Sứ mệnh & Giá trị</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <span className="font-bold text-foreground">Sứ mệnh của chúng tôi là "Cung cấp trái cây tươi ngon, an toàn cho người Việt."</span> Chúng tôi cam kết duy trì các tiêu chuẩn cao nhất về chất lượng sản phẩm, từ khâu trồng trọt, thu hoạch đến tay người tiêu dùng.
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li><span className="font-semibold">Chất lượng:</span> Tuyển chọn những trái cây tươi ngon nhất.</li>
              <li><span className="font-semibold">An toàn:</span> Tuân thủ quy trình canh tác sạch và bền vững.</li>
              <li><span className="font-semibold">Cộng đồng:</span> Hỗ trợ nông dân địa phương và phát triển kinh tế vùng.</li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold font-headline mb-4">Ghé thăm chúng tôi</h2>
          <p className="text-muted-foreground mb-6">Chúng tôi luôn chào đón bạn tại cửa hàng.</p>
          <div className="flex justify-center items-center text-lg">
            <MapPin className="text-primary mr-2 h-6 w-6" />
            <span>123 Đường ABC, Quận 1, Thành phố Hồ Chí Minh</span>
          </div>
          <div className="mt-8 w-full h-96 bg-muted rounded-lg overflow-hidden shadow-md">
             <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.447174242337!2d106.70201631529699!3d10.77698946221494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f49a888495f%3A0x10b64525010a69f0!2sBitexco%20Financial%20Tower!5e0!3m2!1sen!2svn!4v1626343333333!5m2!1sen!2svn"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
