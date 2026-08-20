import { ChevronLeft, ChevronRight } from 'lucide-react';

export const ProductPagination = ({ pagination, onPageChange }) => {
  const { page, totalPages } = pagination;

  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center space-x-1 mt-12 mb-8">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className="w-10 h-10 flex items-center justify-center border border-gray-border disabled:opacity-30 hover:bg-black hover:text-white transition-colors"
      >
        <ChevronLeft size={16} />
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-10 h-10 flex items-center justify-center border text-sm font-medium transition-colors ${
            p === page 
              ? 'bg-black text-white border-black' 
              : 'border-gray-border hover:bg-gray-light bg-white text-black'
          }`}
        >
          {p}
        </button>
      ))}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        className="w-10 h-10 flex items-center justify-center border border-gray-border disabled:opacity-30 hover:bg-black hover:text-white transition-colors"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
};
