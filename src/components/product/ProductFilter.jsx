export const ProductFilter = ({ currentCategory, onCategoryChange, currentTag, onTagChange }) => {
  const categories = ['T-Shirt', 'Shirt', 'Jacket', 'Hoodie', 'Sweatpants', 'Jeans', 'Shorts', 'Cap', 'Beanie', 'Bag', 'Socks', 'Necklace'];

  return (
    <div className="flex flex-wrap items-center gap-4 mb-8 text-[13px] uppercase tracking-widest font-medium">
      <span className="text-gray-text">Lọc theo:</span>
      
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange('')}
          className={`px-3 py-1 border transition-colors ${
            !currentCategory ? 'border-black bg-black text-white' : 'border-gray-border hover:border-black bg-white text-black'
          }`}
        >
          Tất cả
        </button>

        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`px-3 py-1 border transition-colors ${
              currentCategory === cat ? 'border-black bg-black text-white' : 'border-gray-border hover:border-black bg-white text-black'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <span className="text-gray-text">Tag:</span>
        <select 
          value={currentTag} 
          onChange={(e) => onTagChange(e.target.value)}
          className="border border-gray-border p-2 focus:outline-none focus:border-black bg-white"
        >
          <option value="">Tất cả</option>
          <option value="sale">Sale</option>
          <option value="new">New</option>
          <option value="bestseller">Bestseller</option>
          <option value="limited">Limited</option>
        </select>
      </div>
    </div>
  );
};
