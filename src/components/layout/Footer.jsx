export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-border pt-16 pb-10">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-16">
          
          {/* Col 1 */}
          <div>
            <h3 className="font-anton text-lg tracking-wide mb-4">DucAnhShop</h3>
            <div className="text-sm text-gray-text space-y-3">
              <p>📍 123 Nguyễn Huệ, Bến Nghé, Quận 1, TP. HCM</p>
              <p>📞 0901 234 567</p>
              <p>✉ hello@ducanhshop.vn</p>
              <div className="mt-4 inline-block bg-black text-white text-[10px] uppercase px-2 py-1 font-bold">
                Đã thông báo bộ công thương
              </div>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4">Chính Sách</h4>
            <ul className="text-sm text-gray-text space-y-3">
              <li><a href="#!" onClick={(e) => e.preventDefault()} className="hover:text-black">Chính sách bảo mật</a></li>
              <li><a href="#!" onClick={(e) => e.preventDefault()} className="hover:text-black">Chính sách vận chuyển</a></li>
              <li><a href="#!" onClick={(e) => e.preventDefault()} className="hover:text-black">Chính sách giao dịch chung</a></li>
              <li><a href="#!" onClick={(e) => e.preventDefault()} className="hover:text-black">Chính sách thanh toán</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4">Thanh Toán Online</h4>
            <div className="grid grid-cols-4 gap-2 opacity-60">
              <div className="h-8 bg-gray-border flex items-center justify-center text-xs">Visa</div>
              <div className="h-8 bg-gray-border flex items-center justify-center text-xs">ATM</div>
              <div className="h-8 bg-gray-border flex items-center justify-center text-xs">Momo</div>
              <div className="h-8 bg-gray-border flex items-center justify-center text-xs">VNPay</div>
            </div>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4">Kết nối với chúng tôi</h4>
            <div className="flex border border-black mb-4">
              <input 
                type="email" 
                placeholder="Email của bạn..." 
                className="w-full px-3 py-2 text-sm focus:outline-none"
              />
              <button className="bg-black text-white px-4 hover:bg-[#333]">Gửi</button>
            </div>
            <div className="flex space-x-4 text-sm text-gray-text">
              <a href="#!" onClick={(e) => e.preventDefault()} className="hover:text-black">FB</a>
              <a href="#!" onClick={(e) => e.preventDefault()} className="hover:text-black">IG</a>
              <a href="#!" onClick={(e) => e.preventDefault()} className="hover:text-black">TT</a>
              <a href="#!" onClick={(e) => e.preventDefault()} className="hover:text-black">X</a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-border pt-6 text-center">
          <p className="text-xs text-gray-text">© Copyright 2026 By DucAnhShop. Powered by Love.</p>
        </div>
      </div>
    </footer>
  );
};
