import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/Button';
import { formatPrice } from '../utils/formatPrice';
import { Trash2 } from 'lucide-react';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, getTotalPrice } = useCartStore();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white font-inter">
      <Navbar />

      <main className="flex-grow max-w-[1440px] w-full mx-auto px-5 lg:px-12 py-10">
        <h1 className="font-anton text-4xl uppercase tracking-wide mb-8">Giỏ Hàng</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-text mb-6">Giỏ hàng của bạn đang trống.</p>
            <Link to="/products">
              <Button>Tiếp Tục Mua Sắm</Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Cart Items */}
            <div className="w-full lg:w-2/3">
              <div className="border-t border-gray-border">
                {items.map((item, index) => (
                  <div key={`${item.product.id}-${item.color.name}-${item.size}-${index}`} className="py-6 border-b border-gray-border flex gap-6">
                    {/* Item Image */}
                    <div className="w-24 h-32 bg-gray-light shrink-0">
                      <Link to={`/products/${item.product.id}`}>
                        <img 
                          src={item.color.imageUrl || item.product.images[0]} 
                          alt={item.product.name} 
                          className="w-full h-full object-cover"
                        />
                      </Link>
                    </div>

                    {/* Item Details */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div className="flex justify-between">
                        <div>
                          <Link to={`/products/${item.product.id}`} className="font-semibold text-sm hover:text-gray-600 transition-colors uppercase">
                            {item.product.name}
                          </Link>
                          <div className="text-xs text-gray-text mt-1 space-y-1">
                            <p>Màu sắc: {item.color.name}</p>
                            <p>Kích cỡ: {item.size}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">{formatPrice(item.product.price)}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity Controls */}
                        <div className="flex items-center">
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.color.name, item.size, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className={`w-8 h-8 border border-gray-border flex items-center justify-center transition-colors ${item.quantity <= 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'hover:bg-gray-light cursor-pointer'}`}
                          >
                            -
                          </button>
                          <div className="w-12 h-8 border-y border-gray-border flex items-center justify-center font-medium text-sm">
                            {item.quantity}
                          </div>
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.color.name, item.size, item.quantity + 1)}
                            disabled={item.quantity >= item.color.stock}
                            className={`w-8 h-8 border border-gray-border flex items-center justify-center transition-colors ${item.quantity >= item.color.stock ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'hover:bg-gray-light cursor-pointer'}`}
                          >
                            +
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button 
                          onClick={() => removeFromCart(item.product.id, item.color.name, item.size)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-1/3">
              <div className="bg-gray-50 p-6 border border-gray-border">
                <h2 className="font-anton text-xl uppercase mb-6">Tóm Tắt Đơn Hàng</h2>
                
                <div className="space-y-4 text-sm mb-6">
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

                <Button className="w-full" size="lg" onClick={() => navigate('/checkout')}>
                  Tiến Hành Thanh Toán
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
