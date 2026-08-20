import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { ProductSearch } from '../components/product/ProductSearch';
import { ProductFilter } from '../components/product/ProductFilter';
import { ProductGrid } from '../components/product/ProductGrid';
import { ProductPagination } from '../components/product/ProductPagination';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { useCallback } from 'react';

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Get current state from URL
  const currentCategory = searchParams.get('category') || '';
  const currentTag = searchParams.get('tag') || '';
  const currentSearch = searchParams.get('search') || '';
  
  // Custom hook fetching products automatically when URL parameters change
  const { products, pagination, loading, error } = useProducts(searchParams);

  // Handlers to update URL which will trigger re-fetch
  const handleSearch = useCallback((searchTerm) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (searchTerm) {
        newParams.set('search', searchTerm);
      } else {
        newParams.delete('search');
      }
      newParams.set('page', '1'); // Reset pagination on new search
      return newParams;
    });
  }, [setSearchParams]);

  const handleCategoryChange = useCallback((category) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (category) {
        newParams.set('category', category);
      } else {
        newParams.delete('category');
      }
      newParams.set('page', '1'); // Reset pagination on new filter
      return newParams;
    });
  }, [setSearchParams]);

  const handleTagChange = useCallback((tag) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (tag) {
        newParams.set('tag', tag);
      } else {
        newParams.delete('tag');
      }
      newParams.set('page', '1'); // Reset pagination on new filter
      return newParams;
    });
  }, [setSearchParams]);

  const handlePageChange = useCallback((page) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      newParams.set('page', page.toString());
      return newParams;
    });
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setSearchParams]);

  return (
    <div className="min-h-screen flex flex-col bg-white font-inter">
      <Navbar />

      <main className="flex-grow max-w-[1440px] w-full mx-auto px-5 lg:px-12 py-10">
        
        {/* Header section with Breadcrumb and Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8">
          <div>
            <div className="text-[11px] text-gray-text uppercase tracking-widest font-medium mb-4">
              Trang chủ / Sản Phẩm
            </div>
            <h1 className="font-anton text-4xl uppercase tracking-wide">
              {currentCategory ? currentCategory : 'Tất Cả Sản Phẩm'}
            </h1>
          </div>
          
          <ProductSearch initialSearch={currentSearch} onSearch={handleSearch} />
        </div>

        {/* Filter Section */}
        <ProductFilter 
          currentCategory={currentCategory} 
          onCategoryChange={handleCategoryChange} 
          currentTag={currentTag}
          onTagChange={handleTagChange}
        />

        {/* Info bar */}
        {!loading && !error && products.length > 0 && (
          <div className="text-[11px] text-gray-text uppercase tracking-widest font-medium mb-6">
            Hiển thị {products.length} trên tổng {pagination.total} sản phẩm
          </div>
        )}

        {/* Content Area */}
        <div className="min-h-[400px]">
          {loading ? (
            <LoadingSpinner text="Đang tải sản phẩm..." />
          ) : error ? (
            <div className="text-center py-20 text-red-500 font-medium">
              {error}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 text-gray-text font-medium">
              Không tìm thấy sản phẩm nào phù hợp với tìm kiếm của bạn.
            </div>
          ) : (
            <>
              <ProductGrid products={products} />
              <ProductPagination 
                pagination={pagination} 
                onPageChange={handlePageChange} 
              />
            </>
          )}
        </div>

      </main>

      <Footer />
    </div>
  );
}
