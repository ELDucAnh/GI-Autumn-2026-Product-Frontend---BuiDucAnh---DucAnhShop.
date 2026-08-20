import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/formatPrice';

const TAG_COLORS = {
  'sale': 'bg-red-600',
  'new': 'bg-green-600',
  'bestseller': 'bg-blue-600',
  'limited': 'bg-black'
};

export const ProductCard = ({ product }) => {
  const totalStock = product.colors?.reduce((sum, color) => sum + (color.stock || 0), 0) || 0;
  const isOutOfStock = totalStock === 0;

  return (
    <Link to={`/products/${product.id}`} className={`group block relative bg-white border border-transparent hover:border-gray-border transition-all ${isOutOfStock ? 'opacity-50 hover:opacity-75' : ''}`}>
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-light">
        {/* Lazy loaded image */}
        <img 
          src={product.images[0]} 
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Second image on hover if exists */}
        {product.images[1] && (
          <img 
            src={product.images[1]} 
            alt={`${product.name} back view`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        {/* Tags */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.tags?.map(tag => (
            <span key={tag} className={`${TAG_COLORS[tag.toLowerCase()] || 'bg-black'} text-white text-[10px] uppercase px-2 py-1 font-bold tracking-wider`}>
              {tag}
            </span>
          ))}
        </div>

        {/* Quick action overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="bg-white/90 backdrop-blur-sm text-black text-xs font-bold uppercase tracking-widest px-6 py-3 border border-black hover:bg-black hover:text-white transition-colors">
            Xem Chi Tiết
          </div>
        </div>
      </div>

      <div className="pt-4 pb-2 px-1">
        <div className="text-[10px] text-gray-text flex justify-between uppercase tracking-widest mb-1 font-medium">
          <span>{product.sku}</span>
          <span className="text-black">{product.colors?.[0]?.name}</span>
        </div>
        
        <h3 className="text-[13px] font-inter font-semibold uppercase tracking-tight mb-2 truncate group-hover:text-gray-600 transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center space-x-2 mb-2">
          {product.colors?.map((color, idx) => (
            <div 
              key={idx} 
              className="w-3 h-3 rounded-full border border-gray-border"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>

        <div className="flex items-baseline space-x-2">
          <span className="text-[15px] font-bold">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-text line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </Link>
  );
};
