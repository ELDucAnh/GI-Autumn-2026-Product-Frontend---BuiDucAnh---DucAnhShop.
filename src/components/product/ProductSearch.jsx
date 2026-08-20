import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

export const ProductSearch = ({ initialSearch, onSearch }) => {
  const [searchTerm, setSearchTerm] = useState(initialSearch || '');

  // Debounce search to avoid unnecessary API calls
  useEffect(() => {
    // Prevent triggering onSearch if searchTerm hasn't actually changed from URL
    if (searchTerm === (initialSearch || '')) return;

    const handler = setTimeout(() => {
      onSearch(searchTerm);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm, onSearch, initialSearch]);

  // Sync with external reset/URL changes
  useEffect(() => {
    setSearchTerm(initialSearch || '');
  }, [initialSearch]);

  return (
    <div className="relative w-full max-w-sm mb-6 lg:mb-0">
      <input
        type="text"
        placeholder="Tìm kiếm sản phẩm..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full border-b border-gray-border py-2 pr-8 text-sm focus:outline-none focus:border-black transition-colors bg-transparent placeholder-gray-400"
      />
      <Search className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
    </div>
  );
};
