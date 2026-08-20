import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const mockoonDataPath = path.join(__dirname, 'mockoon-data.json');

const categories = {
  'T-Shirt': ['Graphic', 'Basic', 'Oversized', 'Tie-Dye', 'Vintage'],
  'Shirt': ['Flannel', 'Oxford', 'Cuban Collar', 'Denim', 'Over-shirt'],
  'Jacket': ['Bomber', 'Coach', 'Denim', 'Windbreaker', 'Puffer'],
  'Hoodie': ['Zip-Up', 'Pullover', 'Crop', 'Heavy', 'Lightweight'],
  'Sweatpants': ['Creative', 'Barrel', 'Harsey', 'Studio', 'Drop'],
  'Jeans': ['Raw Denim', 'Washed', 'Slim', 'Wide Leg', 'Baggy'],
  'Shorts': ['Mesh', 'Cargo', 'Fleece', 'Denim', 'Sport'],
  'Cap': ['Snapback', 'Dad Hat', 'Trucker', 'Camp', '5-Panel'],
  'Beanie': ['Ribbed', 'Fisherman', 'Slouchy', 'Logo', 'Knit'],
  'Bag': ['Tote', 'Crossbody', 'Backpack', 'Duffle', 'Waist'],
  'Socks': ['Crew', 'Ankle', 'High', 'Invisible', 'Athletic'],
  'Necklace': ['Chain', 'Pendant', 'Pearl', 'Choker', 'Silver']
};

const brands = ['DucAnhShop', 'LocalBrand', 'StreetWear'];
const tags = ['bestseller', 'new', 'sale', 'limited'];
const allColors = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Navy', hex: '#1B2A4A' },
  { name: 'Grey', hex: '#808080' },
  { name: 'Cream', hex: '#FFFDD0' },
  { name: 'Brown', hex: '#964B00' },
  { name: 'Olive', hex: '#808000' },
  { name: 'Burgundy', hex: '#800020' }
];

const products = [];
let idCounter = 1;

Object.keys(categories).forEach(category => {
  const count = 18; 
  for (let i = 0; i < count; i++) {
    const styles = categories[category];
    const styleName = styles[Math.floor(Math.random() * styles.length)];
    const productName = `DUCANHSHOP® ${styleName} ${category}`;
    const price = Math.floor(Math.random() * 92 + 28) * 10000;
    const isOnSale = Math.random() > 0.7;
    const originalPrice = isOnSale ? price + 200000 : null;
    
    const numColors = Math.floor(Math.random() * 3) + 2;
    const colors = [...allColors].sort(() => 0.5 - Math.random()).slice(0, numColors).map(c => {
      // 10% chance a color is completely out of stock
      const stock = Math.random() > 0.1 ? Math.floor(Math.random() * 10) + 1 : 0;
      return {
        ...c,
        stock: stock,
        imageUrl: `https://placehold.co/400x500/${c.hex.replace('#', '')}/ffffff?text=${encodeURIComponent(styleName + '\\n' + c.name)}`
      };
    });

    const isAccessory = ['Cap', 'Beanie', 'Bag', 'Socks', 'Necklace'].includes(category);
    const sizes = isAccessory ? ['One Size'] : ['S', 'M', 'L', 'XL', '2XL'];

    // Generate product tags (SALE, NEW, BESTSELLER, LIMITED)
    const productTags = [...tags].sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 2) + 1);

    products.push({
      id: idCounter,
      name: productName,
      slug: productName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      sku: `DAS-${category.substring(0,3).toUpperCase()}-${idCounter.toString().padStart(3, '0')}`,
      category: category,
      brand: brands[Math.floor(Math.random() * brands.length)],
      gender: Math.random() > 0.5 ? 'Unisex' : 'Men',
      price: price,
      originalPrice: originalPrice,
      isOnSale: isOnSale,
      colors: colors,
      sizes: sizes,
      images: colors.map(c => c.imageUrl), // Images tied to colors
      description: `${styleName} ${category} với form dáng đặc trưng, chất liệu cao cấp. Thiết kế tối giản với logo DucAnhShop thêu tinh tế. Mẫu thiết kế mang phong cách hiện đại, phù hợp với xu hướng thời trang mới nhất. Phù hợp cho cả đi chơi, dạo phố hay những buổi gặp mặt bạn bè. Từng đường kim mũi chỉ đều được gia công tỉ mỉ để mang đến độ bền cao nhất.`,
      material: isAccessory ? "100% Premium Material. Bề mặt vải mềm mịn, hạn chế bám bụi và dễ dàng vệ sinh." : "80% Cotton, 20% Polyester. Vải thoáng mát, thấm hút mồ hôi cực tốt. Công nghệ dệt sợi tiên tiến chống nhăn và giữ form lâu dài.",
      care: "Giặt máy ở nhiệt độ 30°C, không sử dụng thuốc tẩy mạnh. Lộn trái khi phơi, sấy khô ở nhiệt độ thấp.",
      tags: productTags,
      rating: Number((Math.random() * 1.5 + 3.5).toFixed(1)),
      reviewCount: Math.floor(Math.random() * 200) + 10,
      createdAt: new Date().toISOString()
    });
    idCounter++;
  }
});

let mockoonData;
try {
  mockoonData = JSON.parse(fs.readFileSync(mockoonDataPath, 'utf8'));
} catch (e) {
  console.error("Could not read mockoon-data.json");
  process.exit(1);
}

// Remove old routes
mockoonData.routes = mockoonData.routes.filter(r => r.uuid !== "route-product-list" && r.uuid !== "route-product-detail" && r.uuid !== "route-product-all");
mockoonData.rootChildren = mockoonData.rootChildren.filter(r => r.uuid !== "route-product-list" && r.uuid !== "route-product-detail" && r.uuid !== "route-product-all");

const productListResponses = [];
const LIMIT = 12;

// Helper to generate a pre-calculated JSON response body
const createStaticResponse = (items, page, limit) => {
  const start = (page - 1) * limit;
  const paginatedItems = items.slice(start, start + limit);
  const totalPages = Math.ceil(items.length / limit);
  
  return JSON.stringify({
    items: paginatedItems,
    page: page,
    limit: limit,
    total: items.length,
    totalPages: totalPages
  });
};

// Generate responses for combinations of Category + Tag + Pagination
const possibleTags = ['', 'sale', 'new', 'bestseller', 'limited'];
const possibleCategories = ['', ...Object.keys(categories)];

possibleCategories.forEach(cat => {
  possibleTags.forEach(tag => {
    let filteredProducts = products;
    if (cat) {
      filteredProducts = filteredProducts.filter(p => p.category === cat);
    }
    if (tag) {
      filteredProducts = filteredProducts.filter(p => p.tags.map(t => t.toLowerCase()).includes(tag));
    }
    
    if (filteredProducts.length === 0) return; // Skip if no products match
    
    const totalPages = Math.ceil(filteredProducts.length / LIMIT);
    for (let p = 1; p <= totalPages; p++) {
      const rules = [];
      if (cat) rules.push({ "target": "query", "modifier": "category", "value": cat, "invert": false, "operator": "equals" });
      if (tag) rules.push({ "target": "query", "modifier": "tag", "value": tag, "invert": false, "operator": "equals" });
      rules.push({ "target": "query", "modifier": "page", "value": p.toString(), "invert": false, "operator": "equals" });
      
      productListResponses.push({
        "uuid": `res-cat-${cat || 'all'}-tag-${tag || 'all'}-p${p}`,
        "body": createStaticResponse(filteredProducts, p, LIMIT),
        "latency": 100,
        "statusCode": 200,
        "label": `Cat: ${cat || 'All'} Tag: ${tag || 'All'} Page: ${p}`,
        "headers": [{ "key": "Content-Type", "value": "application/json" }],
        "bodyType": "INLINE",
        "rules": rules,
        "rulesOperator": "AND",
        "default": false
      });
    }
  });
});

// Sort responses by rule length descending so Mockoon matches most specific rules first
productListResponses.sort((a, b) => b.rules.length - a.rules.length);

// 4. Ultimate fallback (Page 1 of all products)
productListResponses.push({
  "uuid": "res-default-fallback",
  "body": createStaticResponse(products, 1, LIMIT),
  "latency": 150,
  "statusCode": 200,
  "label": "Fallback",
  "headers": [{ "key": "Content-Type", "value": "application/json" }],
  "bodyType": "INLINE",
  "rules": [],
  "rulesOperator": "OR",
  "default": true
});

const productRoute = {
  "uuid": "route-product-list",
  "type": "http",
  "documentation": "Get Product List",
  "method": "get",
  "endpoint": "product",
  "responses": productListResponses,
  "enabled": true
};

const productDetailRoute = {
  "uuid": "route-product-detail",
  "type": "http",
  "documentation": "Get Product Detail",
  "method": "get",
  "endpoint": "product/:id",
  "responses": [
    {
      "uuid": "res-product-detail",
      "body": "{}",
      "latency": 200,
      "statusCode": 200,
      "label": "Detail",
      "headers": [{ "key": "Content-Type", "value": "application/json" }],
      "bodyType": "INLINE",
      "rules": [],
      "default": true
    }
  ],
  "enabled": true
};

const productAllRoute = {
  "uuid": "route-product-all",
  "type": "http",
  "documentation": "Get All Products",
  "method": "get",
  "endpoint": "product/all",
  "responses": [
    {
      "uuid": "res-product-all",
      "body": JSON.stringify(products),
      "latency": 100,
      "statusCode": 200,
      "label": "All Products",
      "headers": [{ "key": "Content-Type", "value": "application/json" }],
      "bodyType": "INLINE",
      "rules": [],
      "default": true
    }
  ],
  "enabled": true
};

// Actually for product detail, returning a static product is safer than Handlebars
productDetailRoute.responses[0].body = JSON.stringify({
  success: true,
  data: products[0]
});

mockoonData.routes.push(productAllRoute, productRoute, productDetailRoute);
mockoonData.rootChildren.push(
  { "type": "route", "uuid": "route-product-all" },
  { "type": "route", "uuid": "route-product-list" },
  { "type": "route", "uuid": "route-product-detail" }
);

fs.writeFileSync(mockoonDataPath, JSON.stringify(mockoonData, null, 2));
console.log(`Successfully generated static Mockoon rules without complex Handlebars!`);
