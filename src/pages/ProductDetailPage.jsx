import { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productApi } from '../api/productApi';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/Button';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { formatPrice } from '../utils/formatPrice';
import { useCartStore } from '../store/cartStore';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const addToCart = useCartStore(state => state.addToCart);
  const navigate = useNavigate(); // Remember to import useNavigate

  const TAG_COLORS = {
    'sale': 'bg-red-600',
    'new': 'bg-green-600',
    'bestseller': 'bg-blue-600',
    'limited': 'bg-black'
  };

  const handleColorSelect = useCallback((color) => {
    setSelectedColor(color);
    if (product?.colors) {
      const colorIndex = product.colors.findIndex(c => c.name === color.name);
      if (colorIndex !== -1) setActiveImage(colorIndex);
    }
    if (quantity > color.stock && color.stock > 0) setQuantity(color.stock);
    if (color.stock === 0) setQuantity(1);
  }, [product, quantity]);

  const handleImageSelect = useCallback((idx) => {
    setActiveImage(idx);
    if (product?.colors && product.colors[idx]) {
      const color = product.colors[idx];
      setSelectedColor(color);
      if (quantity > color.stock && color.stock > 0) setQuantity(color.stock);
      if (color.stock === 0) setQuantity(1);
    }
  }, [product, quantity]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productApi.getProductById(id);
        const item = response.data || response;
        setProduct(item);
        
        // Auto-select first color/size
        if (item.colors && item.colors.length > 0) setSelectedColor(item.colors[0]);
        if (item.sizes && item.sizes.length > 0) setSelectedSize(item.sizes[0]);
        
      } catch (err) {
        setError('Sản phẩm không tồn tại hoặc đã có lỗi xảy ra.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <LoadingSpinner text="Đang tải chi tiết sản phẩm..." />
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center py-20 text-center px-4">
          <h2 className="font-anton text-2xl uppercase mb-4 text-red-500">Lỗi</h2>
          <p className="text-gray-text mb-8">{error}</p>
          <Link to="/products">
            <Button>Quay Lại Cửa Hàng</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white font-inter">
      <Navbar />

      <main className="flex-grow max-w-[1440px] w-full mx-auto px-5 lg:px-12 py-10">
        
        {/* Breadcrumb */}
        <div className="text-[11px] text-gray-text uppercase tracking-widest font-medium mb-8">
          <Link to="/" className="hover:text-black">Trang chủ</Link> / <Link to="/products" className="hover:text-black">Sản Phẩm</Link> / <span className="text-black">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left: Image Gallery */}
          <div className="w-full lg:w-[55%] flex flex-col-reverse md:flex-row gap-4">
            
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:w-20 shrink-0">
              {product.images?.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => handleImageSelect(idx)}
                  className={`w-20 h-[106px] shrink-0 border transition-all ${
                    activeImage === idx ? 'border-black' : 'border-transparent hover:border-gray-border'
                  }`}
                >
                  <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="w-full bg-gray-light aspect-[3/4] relative overflow-hidden">
              {product.tags && product.tags.length > 0 && (
                <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                  {product.tags.map(tag => (
                    <span key={tag} className={`${TAG_COLORS[tag.toLowerCase()] || 'bg-black'} text-white text-[11px] uppercase px-3 py-1.5 font-bold`}>{tag}</span>
                  ))}
                </div>
              )}
              <img 
                src={product.images?.[activeImage]} 
                alt={product.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover" 
              />
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="w-full lg:w-[45%] lg:py-6">
            <h1 className="font-anton text-3xl lg:text-4xl uppercase tracking-wide mb-3">
              {product.name}
            </h1>
            
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-xl lg:text-2xl font-bold">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-gray-text line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <div className="text-sm font-medium text-gray-text mb-8 flex items-center">
              <span className="text-black text-base mr-1">★ {product.rating}</span> 
              ({product.reviewCount} đánh giá)
            </div>

            <div className="w-full h-px bg-gray-border mb-8"></div>

            {/* Colors */}
            <div className="mb-8">
              <div className="text-xs uppercase tracking-widest font-semibold mb-3">
                Màu sắc: <span className="text-gray-text font-normal ml-1">{selectedColor?.name}</span>
              </div>
              <div className="flex gap-3">
                {product.colors?.map(color => (
                  <button
                    key={color.name}
                    onClick={() => handleColorSelect(color)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColor?.name === color.name ? 'border-black p-0.5' : 'border-transparent hover:border-gray-border p-0.5'
                    }`}
                    title={color.name}
                  >
                    <div className="w-full h-full rounded-full border border-gray-border" style={{ backgroundColor: color.hex }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8">
              <div className="text-xs uppercase tracking-widest font-semibold mb-3">
                Kích cỡ:
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes?.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 min-w-[3rem] px-4 border text-sm transition-all ${
                      selectedSize === size ? 'border-black bg-black text-white' : 'border-gray-border hover:border-black bg-white text-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8 flex items-center">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className={`w-12 h-12 border border-gray-border flex items-center justify-center transition-colors ${quantity <= 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'hover:bg-gray-light cursor-pointer'}`}
              >
                -
              </button>
              <div className="w-16 h-12 border-y border-gray-border flex items-center justify-center font-medium text-sm">
                {quantity}
              </div>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                disabled={quantity >= (selectedColor?.stock || 0)}
                className={`w-12 h-12 border border-gray-border flex items-center justify-center transition-colors ${quantity >= (selectedColor?.stock || 0) ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'hover:bg-gray-light cursor-pointer'}`}
              >
                +
              </button>
              {selectedColor?.stock > 0 && <span className="ml-4 text-sm text-gray-text">Còn lại {selectedColor.stock} sản phẩm</span>}
            </div>

            {/* Actions */}
            <div className="space-y-4 mb-12">
              {selectedColor?.stock === 0 ? (
                <Button size="lg" disabled className="w-full bg-gray-300 text-gray-600 cursor-not-allowed border-none hover:bg-gray-300">
                  Sản phẩm tạm hết hàng
                </Button>
              ) : (
                <>
                  <Button 
                    size="lg" 
                    className="w-full"
                    onClick={() => {
                      if (product && selectedColor && selectedSize) {
                        addToCart(product, selectedColor, selectedSize, quantity);
                        alert('Đã thêm vào giỏ hàng!');
                      }
                    }}
                  >
                    Thêm Vào Giỏ Hàng
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="w-full"
                    onClick={() => {
                      if (product && selectedColor && selectedSize) {
                        addToCart(product, selectedColor, selectedSize, quantity);
                        navigate('/checkout');
                      }
                    }}
                  >
                    Mua Ngay
                  </Button>
                </>
              )}
            </div>

            {/* Product Details - Static Text */}
            <div className="border-t border-gray-border divide-y divide-gray-border">
              <div className="py-6">
                <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">
                  Mô Tả Sản Phẩm
                </h3>
                <div className="text-sm text-gray-text leading-relaxed">
                  {product.description}
                </div>
              </div>
              
              <div className="py-6">
                <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">
                  Chất Liệu & Bảo Quản
                </h3>
                <div className="text-sm text-gray-text leading-relaxed space-y-2">
                  <p><strong>Chất liệu:</strong> {product.material}</p>
                  <p><strong>Bảo quản:</strong> {product.care}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
