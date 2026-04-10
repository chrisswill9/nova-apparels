// Product catalog for Nova Apparels
export const COLLECTIONS = {
  WIDE_TROUSERS: 'wide-trousers',
  NEW_ARRIVALS: 'new-arrivals',
  BEST_SELLERS: 'best-sellers',
  LOOKBOOK: 'lookbook',
  ACCESSORIES: 'accessories',
} as const;

export const COLLECTION_NAMES: Record<string, string> = {
  [COLLECTIONS.WIDE_TROUSERS]: 'Wide Trousers',
  [COLLECTIONS.NEW_ARRIVALS]: 'New Arrivals',
  [COLLECTIONS.BEST_SELLERS]: 'Best Sellers',
  [COLLECTIONS.LOOKBOOK]: 'Lookbook',
  [COLLECTIONS.ACCESSORIES]: 'Accessories',
};

export interface Product {
  id: string;
  name: string;
  slug: string;
  collection: string;
  price: number;
  description: string;
  material: string;
  care: string;
  images: string[];
  thumbnail: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  rating: number;
  reviews: number;
  isNew: boolean;
  isBestSeller: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Premium Cream Trousers',
    slug: 'premium-cream-trousers',
    collection: COLLECTIONS.WIDE_TROUSERS,
    price: 45000,
    description: 'Luxurious wide-leg trousers in premium cream fabric. Perfect for contemporary menswear styling.',
    material: '100% Virgin Wool',
    care: 'Dry clean only. Press with steam.',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    ],
    thumbnail: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Beige', 'White'],
    inStock: true,
    rating: 4.8,
    reviews: 24,
    isNew: true,
    isBestSeller: true,
  },
  {
    id: '2',
    name: 'Navy Oversized Blazer',
    slug: 'navy-oversized-blazer',
    collection: COLLECTIONS.BEST_SELLERS,
    price: 65000,
    description: 'Structured navy blazer with oversized silhouette. A modern take on classic tailoring.',
    material: '100% Virgin Wool',
    care: 'Dry clean only.',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
    ],
    thumbnail: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Navy', 'Charcoal'],
    inStock: true,
    rating: 4.9,
    reviews: 42,
    isNew: false,
    isBestSeller: true,
  },
  {
    id: '3',
    name: 'Camel Long Overcoat',
    slug: 'camel-long-overcoat',
    collection: COLLECTIONS.LOOKBOOK,
    price: 120000,
    description: 'Elegant camel overcoat with architectural tailoring. A timeless investment piece.',
    material: '100% Virgin Wool',
    care: 'Dry clean only. Professional pressing recommended.',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
    ],
    thumbnail: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Camel', 'Tan'],
    inStock: true,
    rating: 5.0,
    reviews: 18,
    isNew: true,
    isBestSeller: false,
  },
  {
    id: '4',
    name: 'Black Merino Turtleneck',
    slug: 'black-merino-turtleneck',
    collection: COLLECTIONS.NEW_ARRIVALS,
    price: 28000,
    description: 'Luxurious black merino wool turtleneck. Perfect for layering or standalone wear.',
    material: '100% Merino Wool',
    care: 'Hand wash in cold water. Lay flat to dry.',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
    ],
    thumbnail: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Charcoal', 'Navy'],
    inStock: true,
    rating: 4.7,
    reviews: 15,
    isNew: true,
    isBestSeller: false,
  },
  {
    id: '5',
    name: 'Charcoal Grey Waistcoat',
    slug: 'charcoal-grey-waistcoat',
    collection: COLLECTIONS.BEST_SELLERS,
    price: 40000,
    description: 'Sophisticated charcoal grey waistcoat. Essential for modern formal wear.',
    material: '100% Virgin Wool',
    care: 'Dry clean only.',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
    ],
    thumbnail: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Charcoal', 'Black'],
    inStock: true,
    rating: 4.6,
    reviews: 12,
    isNew: false,
    isBestSeller: true,
  },
  {
    id: '6',
    name: 'Leather Loafers',
    slug: 'leather-loafers',
    collection: COLLECTIONS.ACCESSORIES,
    price: 50000,
    description: 'Premium leather loafers with hand-stitched details. Timeless elegance.',
    material: 'Italian Leather',
    care: 'Wipe with soft cloth. Use leather conditioner monthly.',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    ],
    thumbnail: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    sizes: ['6', '7', '8', '9', '10', '11', '12', '13'],
    colors: ['Black', 'Brown', 'Tan'],
    inStock: true,
    rating: 4.9,
    reviews: 31,
    isNew: false,
    isBestSeller: true,
  },
];

export function getProductsByCollection(collectionSlug: string): Product[] {
  return PRODUCTS.filter(p => p.collection === collectionSlug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug);
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
