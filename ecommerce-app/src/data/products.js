// Shared product source for the whole storefront.
// Demo products live here; seller products come from localStorage.

import { readUsers } from './users';

export const PRODUCTS_KEY = 'shopease-products';

export const CATEGORIES = [
  'Electronics',
  'Fashion',
  'Accessories',
  'Home & Living',
  'Beauty',
  'Sports'
];

export const PLACEHOLDER_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500">' +
    '<rect width="100%" height="100%" fill="#f1f1f5"/>' +
    '<text x="50%" y="50%" fill="#9a9aab" font-family="Arial" font-size="22" ' +
    'text-anchor="middle" dominant-baseline="middle">No image</text></svg>'
  );

export const demoProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 2499,
    oldPrice: 3999,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700',
    description: 'Experience premium sound quality with these stylish wireless headphones. Perfect for music, gaming and everyday use.',
    seller: 'Tech World Store',
    rating: 4.8
  },
  {
    id: 2,
    name: 'Premium Watch',
    category: 'Accessories',
    price: 1899,
    oldPrice: 2999,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700',
    description: 'A premium stylish watch designed for everyday comfort and elegance.',
    seller: 'Fashion Hub',
    rating: 4.6
  },
  {
    id: 3,
    name: 'Sports Shoes',
    category: 'Fashion',
    price: 2999,
    oldPrice: 4499,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700',
    description: 'Comfortable and stylish sports shoes for your daily activities.',
    seller: 'Sports Zone',
    rating: 4.9
  },
  {
    id: 4,
    name: 'Stylish Sunglasses',
    category: 'Accessories',
    price: 999,
    oldPrice: 1599,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700',
    description: 'Modern sunglasses with a stylish design for everyday fashion.',
    seller: 'Fashion Hub',
    rating: 4.7
  },
  {
    id: 5,
    name: 'Smart Camera',
    category: 'Electronics',
    price: 5999,
    oldPrice: 7999,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700',
    description: 'Capture memorable moments with this modern digital camera.',
    seller: 'Tech World Store',
    rating: 4.8
  },
  {
    id: 6,
    name: 'Fashion Jacket',
    category: 'Fashion',
    price: 1999,
    oldPrice: 2999,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700',
    description: 'A premium jacket designed for comfort and modern style.',
    seller: 'Urban Fashion',
    rating: 4.5
  },
  {
    id: 7,
    name: 'Pro Smartphone 128GB',
    category: 'Electronics',
    price: 24999,
    oldPrice: 29999,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700',
    description: 'A fast, modern smartphone with a bright display, long battery life and a sharp camera for everyday photos.',
    seller: 'Tech World Store',
    rating: 4.6
  },
  {
    id: 8,
    name: 'Ultra Slim Laptop',
    category: 'Electronics',
    price: 54999,
    oldPrice: 64999,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700',
    description: 'Lightweight laptop with a fast processor and all-day battery. Great for study, work and entertainment.',
    seller: 'Tech World Store',
    rating: 4.7
  },
  {
    id: 9,
    name: 'Portable Bluetooth Speaker',
    category: 'Electronics',
    price: 1799,
    oldPrice: 2999,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700',
    description: 'Compact wireless speaker with deep bass and a long playtime. Easy to carry on trips and parties.',
    seller: 'Sound Studio',
    rating: 4.4
  },
  {
    id: 10,
    name: 'Classic White T-Shirt',
    category: 'Fashion',
    price: 499,
    oldPrice: 799,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700',
    description: 'Soft, breathable cotton t-shirt with a clean fit. A simple everyday essential that goes with everything.',
    seller: 'Urban Fashion',
    rating: 4.3
  },
  {
    id: 11,
    name: 'Slim Fit Denim Jeans',
    category: 'Fashion',
    price: 1499,
    oldPrice: 2199,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=700',
    description: 'Comfortable stretch denim jeans with a modern slim fit. Durable and easy to style.',
    seller: 'Urban Fashion',
    rating: 4.5
  },
  {
    id: 12,
    name: 'Leather Handbag',
    category: 'Accessories',
    price: 2299,
    oldPrice: 3499,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700',
    description: 'Elegant handbag with a spacious inside and sturdy straps. Perfect for work, college and outings.',
    seller: 'Fashion Hub',
    rating: 4.6
  },
  {
    id: 13,
    name: 'Travel Backpack',
    category: 'Accessories',
    price: 1299,
    oldPrice: 1999,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700',
    description: 'Water-resistant backpack with padded straps and a laptop compartment. Built for daily commutes and trips.',
    seller: 'Sports Zone',
    rating: 4.5
  },
  {
    id: 14,
    name: 'Comfort Fabric Sofa',
    category: 'Home & Living',
    price: 18999,
    oldPrice: 24999,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700',
    description: 'Soft, comfortable sofa with a sturdy frame and a modern look. Brings warmth to any living room.',
    seller: 'Home Nest',
    rating: 4.4
  },
  {
    id: 15,
    name: 'Ceramic Coffee Mug Set',
    category: 'Home & Living',
    price: 599,
    oldPrice: 999,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=700',
    description: 'Set of ceramic mugs with a smooth glossy finish. Microwave safe and perfect for tea or coffee.',
    seller: 'Home Nest',
    rating: 4.2
  },
  {
    id: 16,
    name: 'Matte Lipstick Collection',
    category: 'Beauty',
    price: 899,
    oldPrice: 1299,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=700',
    description: 'Long-lasting matte lipsticks in popular shades. Smooth to apply and comfortable all day.',
    seller: 'Glow Beauty',
    rating: 4.5
  },
  {
    id: 17,
    name: 'Luxury Perfume 100ml',
    category: 'Beauty',
    price: 2499,
    oldPrice: 3999,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=700',
    description: 'A fresh and elegant fragrance with a long-lasting scent. Comes in a stylish glass bottle.',
    seller: 'Glow Beauty',
    rating: 4.7
  },
  {
    id: 18,
    name: 'Adjustable Dumbbell Set',
    category: 'Sports',
    price: 3499,
    oldPrice: 4999,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700',
    description: 'Adjustable dumbbell set with a firm grip. Ideal for strength training at home.',
    seller: 'Sports Zone',
    rating: 4.6
  },
  {
    id: 19,
    name: 'Non-Slip Yoga Mat',
    category: 'Sports',
    price: 899,
    oldPrice: 1499,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=700',
    description: 'Thick, non-slip yoga mat that cushions your joints. Light, easy to roll up and carry.',
    seller: 'Sports Zone',
    rating: 4.4
  },
  {
    id: 20,
    name: 'Professional Football',
    category: 'Sports',
    price: 799,
    oldPrice: 1199,
    image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=700',
    description: 'Durable stitched football with great bounce and grip. Suitable for practice and match play.',
    seller: 'Sports Zone',
    rating: 4.3
  }
];

// Convert a product saved by AddProduct into the shared product shape.
const normalizeSellerProduct = (product) => ({
  id: product.id,
  name: product.name,
  category: product.category,
  price: Number(product.price),
  // Original price (MRP) shown crossed out. Ignored unless it is higher than the price.
  oldPrice: Number(product.oldPrice) > Number(product.price)
    ? Number(product.oldPrice)
    : undefined,
  image: product.image,
  description: product.description,
  seller: product.storeName || product.sellerName || 'Marketplace Seller',
  sellerId: product.sellerId,
  stock: Number(product.stock),
  rating: null,
  createdAt: product.createdAt,
  isSellerProduct: true
});

export const getSellerProducts = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]');
    return Array.isArray(saved) ? saved.map(normalizeSellerProduct) : [];
  } catch {
    return [];
  }
};

const slugify = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// The address of a store page. Real sellers use their account id, because two
// sellers can pick the same store name. Demo products use the store name.
export const getStoreKey = ({ sellerId, seller }) =>
  sellerId ? `s-${sellerId}` : `d-${slugify(seller || 'store')}`;

export const getAllProducts = () =>
  [...demoProducts, ...getSellerProducts()].map(product => ({
    ...product,
    storeKey: getStoreKey(product)
  }));

const DEMO_STORE_DESCRIPTIONS = {
  'Tech World Store': 'Phones, laptops, cameras and everyday gadgets.',
  'Fashion Hub': 'Watches, sunglasses, bags and stylish accessories.',
  'Sports Zone': 'Sports gear, shoes and travel essentials.',
  'Urban Fashion': 'Everyday clothing with a modern city style.',
  'Sound Studio': 'Speakers and audio gear for music lovers.',
  'Home Nest': 'Furniture and home essentials for a cosy home.',
  'Glow Beauty': 'Beauty and fragrance products.'
};

// Everything the store page needs. Returns null when the store does not exist.
export const getStoreByKey = (key) => {
  const products = getAllProducts().filter(product => product.storeKey === key);

  if (String(key).startsWith('s-')) {
    const sellerId = String(key).slice(2);

    const account = readUsers().find(
      user => String(user.id) === sellerId && user.role === 'seller'
    );

    if (!account) return null;

    return {
      key,
      name: account.storeName || account.name,
      description: account.description || '',
      isDemo: false,
      products
    };
  }

  if (products.length === 0) return null;

  return {
    key,
    name: products[0].seller,
    description: DEMO_STORE_DESCRIPTIONS[products[0].seller] || '',
    isDemo: true,
    products
  };
};

export const getProductById = (id) =>
  getAllProducts().find(product => String(product.id) === String(id));

// Demo products have no stock field, so they are always available.
export const isOutOfStock = (product) =>
  product.stock !== undefined && product.stock <= 0;

export const getDiscountPercent = (price, oldPrice) =>
  Number(oldPrice) > Number(price)
    ? Math.round(((Number(oldPrice) - Number(price)) / Number(oldPrice)) * 100)
    : 0;

// Checks the selling price and the optional original price (MRP).
// Returns an error message, or '' when everything is fine.
export const validatePrices = ({ price, oldPrice }) => {
  const selling = Number(price);

  if (!Number.isFinite(selling) || selling < 1) {
    return 'Selling price must be at least ₹1.';
  }

  if (oldPrice === '' || oldPrice === null || oldPrice === undefined) return '';

  const original = Number(oldPrice);

  if (!Number.isFinite(original) || original <= 0) {
    return 'Enter a valid original price, or leave it empty.';
  }

  if (original <= selling) {
    return 'The original price must be higher than the selling price.';
  }

  return '';
};

export const formatPrice = (value) =>
  `₹${Number(value).toLocaleString('en-IN')}`;

// Raw record of a product, only if it belongs to this seller.
export const getOwnedProduct = (productId, sellerId) => {
  try {
    const saved = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]');

    return (Array.isArray(saved) ? saved : []).find(
      product =>
        String(product.id) === String(productId) &&
        String(product.sellerId) === String(sellerId)
    ) || null;
  } catch {
    return null;
  }
};

// Updates a seller's own product. Only the listed fields can change.
export const updateSellerProduct = (productId, sellerId, updates) => {
  try {
    const priceError = validatePrices({
      price: updates.price,
      oldPrice: updates.oldPrice
    });

    if (priceError) return { success: false, message: priceError };

    const hasOldPrice =
      updates.oldPrice !== '' &&
      updates.oldPrice !== null &&
      updates.oldPrice !== undefined;

    const saved = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]');
    let found = false;

    const next = (Array.isArray(saved) ? saved : []).map(product => {
      const isOwned =
        String(product.id) === String(productId) &&
        String(product.sellerId) === String(sellerId);

      if (!isOwned) return product;

      found = true;

      return {
        ...product,
        name: updates.name,
        price: Number(updates.price),
        oldPrice: hasOldPrice ? Number(updates.oldPrice) : null,
        category: updates.category,
        stock: Number(updates.stock),
        image: updates.image,
        description: updates.description,
        updatedAt: new Date().toISOString()
      };
    });

    if (!found) {
      return { success: false, message: 'Product not found.' };
    }

    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(next));

    return { success: true };
  } catch {
    return { success: false, message: 'Could not save the product.' };
  }
};