import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/Button';
import { formatPrice } from '../utils/formatPrice';

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert('Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại DucAnhShop.');
      clearCart();
      navigate('/products');
    }, 1500);
  };

  // If accessed directly without items (unless it's a direct buy which we didn't implement in a separate state, 
  // but we can just rely on cart for now since Mua Ngay adds to cart)
  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-white font-inter">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center py-20 text-center px-4">
          <h2 className="font-anton text-2xl uppercase mb-4">Lỗi Đơn Hàng</h2>
          <p className="text-gray-text mb-8">Không có sản phẩm nào để thanh toán.</p>
          <Button onClick={() => navigate('/products')}>Quay Lại Cửa Hàng</Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white font-inter">
      <Navbar />

      <main className="flex-grow max-w-[1440px] w-full mx-auto px-5 lg:px-12 py-10">
        <h1 className="font-anton text-4xl uppercase tracking-wide mb-8">Thanh Toán</h1>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left: Checkout Form */}
          <div className="w-full lg:w-3/5">
            <h2 className="font-semibold uppercase tracking-widest text-sm mb-6">Thông Tin Giao Hàng</h2>
            
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Họ và tên *</label>
                  <input required type="text" className="w-full border border-gray-border p-3 text-sm focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Số điện thoại *</label>
                  <input required type="tel" className="w-full border border-gray-border p-3 text-sm focus:outline-none focus:border-black" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">Địa chỉ email</label>
                <input type="email" className="w-full border border-gray-border p-3 text-sm focus:outline-none focus:border-black" />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">Địa chỉ giao hàng *</label>
                <input required type="text" className="w-full border border-gray-border p-3 text-sm focus:outline-none focus:border-black" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Tỉnh / Thành phố *</label>
                  <input required type="text" className="w-full border border-gray-border p-3 text-sm focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Quận / Huyện *</label>
                  <input required type="text" className="w-full border border-gray-border p-3 text-sm focus:outline-none focus:border-black" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">Ghi chú đơn hàng (tuỳ chọn)</label>
                <textarea rows={4} className="w-full border border-gray-border p-3 text-sm focus:outline-none focus:border-black"></textarea>
              </div>
            </form>
          </div>

          {/* Right: Order Summary */}
          <div className="w-full lg:w-2/5">
            <div className="bg-gray-50 p-6 lg:p-8 border border-gray-border sticky top-20">
              <h2 className="font-semibold uppercase tracking-widest text-sm mb-6">Đơn Hàng Của Bạn</h2>
              
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-4 pt-2">
                {items.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-16 h-20 bg-gray-light shrink-0 relative">
                      <img src={item.color.imageUrl || item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-2 -right-2 w-5 h-5 bg-black text-white text-[10px] flex items-center justify-center rounded-full">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-grow flex flex-col justify-center text-sm">
                      <p className="font-semibold uppercase truncate">{item.product.name}</p>
                      <p className="text-gray-text text-xs mt-1">{item.color.name} / {item.size}</p>
                      <p className="font-medium mt-1">{formatPrice(item.product.price)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-border pt-6 space-y-4 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-text">Tạm tính:</span>
                  <span className="font-medium">{formatPrice(getTotalPrice())}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-text">Phí vận chuyển:</span>
                  <span className="font-medium">Miễn phí</span>
                </div>
              </div>

              <div className="border-t border-gray-border pt-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="font-semibold uppercase tracking-widest text-sm">Tổng cộng:</span>
                  <span className="font-bold text-xl">{formatPrice(getTotalPrice())}</span>
                </div>
              </div>

              <Button 
                type="submit" 
                form="checkout-form" 
                className="w-full" 
                size="lg"
                isLoading={isSubmitting}
              >
                Hoàn Tất Đặt Hàng
              </Button>
            </div>
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
}
