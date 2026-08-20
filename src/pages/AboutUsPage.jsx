import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

export default function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white font-inter text-gray-800">
      <Navbar />

      <main className="flex-grow max-w-[900px] w-full mx-auto px-5 lg:px-12 py-12 lg:py-20">
        <h1 className="text-3xl lg:text-4xl font-normal mb-8 uppercase tracking-wide">ABOUT US</h1>
        
        <div className="space-y-6 text-[15px] leading-relaxed mb-10">
          <p>
            Lấy cảm hứng từ những nhịp sống quen thuộc mỗi ngày, DucAnhShop được tạo nên để mang đến thời trang có thể đồng hành cùng bạn trong mọi khoảnh khắc.
          </p>
          <p>
            Với tinh thần <em className="font-serif">New Wave Street Vibes</em>, chúng tôi kết hợp phong cách đường phố hiện đại với sự tinh giản, dễ phối và phù hợp cho mọi hoàn cảnh — từ những chuyển động thường nhật, những buổi gặp gỡ bạn bè, đến những ngày bạn chỉ muốn tận hưởng sự tự do của chính mình.
          </p>
        </div>

        <div className="w-full aspect-[2/1] bg-gray-100 mb-12">
          <img 
            src="https://placehold.co/1200x600/f3f4f6/a1a1aa?text=DucAnhShop+Streetwear" 
            alt="DucAnhShop About Us" 
            className="w-full h-full object-cover"
          />
        </div>

        <h3 className="text-lg font-bold mb-6">Giá trị cốt lõi của DucAnhShop</h3>
        
        <ul className="space-y-4 mb-8 text-[15px] leading-relaxed list-disc list-outside pl-5">
          <li>
            <strong>Thời trang thường ngày, dễ mặc</strong>: Đơn giản nhưng không đơn điệu, phù hợp với mọi cá tính.
          </li>
          <li>
            <strong>Trải nghiệm mặc tối ưu</strong>: Chất liệu thân thiện, thoáng nhẹ, form dáng linh hoạt mang lại cảm giác thoải mái cả ngày.
          </li>
          <li>
            <strong>Thiết kế thực dụng nhưng có điểm nhấn</strong>: Hòa trộn sự tiện lợi và nét đặc trưng để bạn có thể tự tin thể hiện phong cách riêng.
          </li>
          <li>
            <strong>Tính bền vững trong sử dụng</strong>: Sản phẩm được tạo ra để bạn có thể mặc nhiều lần — và mỗi lần đều cảm thấy tốt hơn.
          </li>
        </ul>

        <p className="text-[15px] leading-relaxed">
          DucAnhShop tin rằng thời trang không cần phải cầu kỳ để tạo nên phong cách. Chỉ cần những món đồ phù hợp, mọi khoảnh khắc trong ngày đều có thể trở thành một "nốt nhạc" trong biểu tượng cá nhân của bạn.
        </p>
      </main>

      <Footer />
    </div>
  );
}
