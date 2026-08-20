import { ProductCard } from './ProductCard';

export const ProductGrid = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 mb-4 text-gray-border">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-anton tracking-wide uppercase mb-2">Không tìm thấy sản phẩm nào</h3>
        <p className="text-sm text-gray-text">Vui lòng thử lại với từ khoá hoặc bộ lọc khác.</p>
      </div>
    );
  }

  const emptyCellsDesktop = (4 - (products.length % 4)) % 4;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-border border border-gray-border">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
      
      {/* Fill empty spaces to prevent gray background from showing on desktop */}
      {emptyCellsDesktop > 0 && (
        <div 
          className={`bg-white hidden lg:block ${
            emptyCellsDesktop === 1 ? 'col-span-1' : 
            emptyCellsDesktop === 2 ? 'col-span-2' : 
            'col-span-3'
          }`}
        ></div>
      )}
      
      {/* Fill empty space on tablet (2 columns) if odd number of products */}
      {products.length % 2 !== 0 && (
        <div className="bg-white hidden sm:block lg:hidden col-span-1"></div>
      )}
    </div>
  );
};
