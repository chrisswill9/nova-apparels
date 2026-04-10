/**
 * Product Variants Configuration
 * Defines all color and size options for each product
 */

export type ProductCategory = 'clothing' | 'footwear' | 'accessories';
export type SizeType = 'clothing' | 'shoes' | 'onesize';

export interface ColorVariant {
  name: string;
  hex: string;
  imageUrl: string;
}

export interface ProductVariant {
  id: number;
  name: string;
  price: string;
  category: ProductCategory;
  sizeType: SizeType;
  colors: ColorVariant[];
  sizes: string[];
  image: string;
}

export const CLOTHING_SIZES = ['XS', 'S', 'M', 'L', 'XL'];
export const SHOE_SIZES = ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'];
export const ONE_SIZE = ['One Size'];

// Color palette for products
const CREAM_COLORS: ColorVariant[] = [
  { name: 'Cream', hex: '#F5E6D3', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp' },
  { name: 'Beige', hex: '#D4B5A0', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp' },
  { name: 'Taupe', hex: '#B8A89B', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp' },
  { name: 'Grey', hex: '#A9A9A9', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp' },
  { name: 'Charcoal', hex: '#36454F', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp' },
];

const NAVY_COLORS: ColorVariant[] = [
  { name: 'Navy', hex: '#001F3F', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp' },
  { name: 'Charcoal', hex: '#36454F', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp' },
  { name: 'Black', hex: '#000000', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp' },
  { name: 'Slate', hex: '#708090', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp' },
  { name: 'Midnight', hex: '#191970', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp' },
];

const CAMEL_COLORS: ColorVariant[] = [
  { name: 'Camel', hex: '#C19A6B', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp' },
  { name: 'Tan', hex: '#D2B48C', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp' },
  { name: 'Oatmeal', hex: '#E5D4C1', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp' },
  { name: 'Brown', hex: '#8B4513', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp' },
  { name: 'Espresso', hex: '#704214', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp' },
];

const BLACK_COLORS: ColorVariant[] = [
  { name: 'Black', hex: '#000000', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp' },
  { name: 'Charcoal', hex: '#36454F', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp' },
  { name: 'Navy', hex: '#001F3F', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp' },
  { name: 'Graphite', hex: '#383838', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp' },
  { name: 'Slate', hex: '#708090', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp' },
];

const GREY_COLORS: ColorVariant[] = [
  { name: 'Charcoal Grey', hex: '#36454F', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp' },
  { name: 'Light Grey', hex: '#D3D3D3', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp' },
  { name: 'Slate', hex: '#708090', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp' },
  { name: 'Heather', hex: '#A9A9A9', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp' },
  { name: 'Ash', hex: '#B2BEB5', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp' },
];

const BROWN_LEATHER_COLORS: ColorVariant[] = [
  { name: 'Cognac', hex: '#8B4513', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp' },
  { name: 'Chocolate', hex: '#704214', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp' },
  { name: 'Tan', hex: '#D2B48C', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp' },
  { name: 'Black', hex: '#000000', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp' },
  { name: 'Oxblood', hex: '#4C0E0E', imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp' },
];

// Product variants with all options
export const PRODUCTS_WITH_VARIANTS: ProductVariant[] = [
  {
    id: 1,
    name: 'Premium Cream Trousers',
    price: '$450',
    category: 'clothing',
    sizeType: 'clothing',
    colors: CREAM_COLORS,
    sizes: CLOTHING_SIZES,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
  },
  {
    id: 2,
    name: 'Navy Oversized Blazer',
    price: '$650',
    category: 'clothing',
    sizeType: 'clothing',
    colors: NAVY_COLORS,
    sizes: CLOTHING_SIZES,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
  },
  {
    id: 3,
    name: 'Camel Long Overcoat',
    price: '$1,200',
    category: 'clothing',
    sizeType: 'clothing',
    colors: CAMEL_COLORS,
    sizes: CLOTHING_SIZES,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
  },
  {
    id: 4,
    name: 'Black Merino Turtleneck',
    price: '$280',
    category: 'clothing',
    sizeType: 'clothing',
    colors: BLACK_COLORS,
    sizes: CLOTHING_SIZES,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
  },
  {
    id: 5,
    name: 'Charcoal Grey Waistcoat',
    price: '$400',
    category: 'clothing',
    sizeType: 'clothing',
    colors: GREY_COLORS,
    sizes: CLOTHING_SIZES,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
  },
  {
    id: 6,
    name: 'Leather Loafers',
    price: '$500',
    category: 'footwear',
    sizeType: 'shoes',
    colors: BROWN_LEATHER_COLORS,
    sizes: SHOE_SIZES,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
  },
  {
    id: 7,
    name: 'Dress Shoes',
    price: '$350',
    category: 'footwear',
    sizeType: 'shoes',
    colors: BROWN_LEATHER_COLORS,
    sizes: SHOE_SIZES,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
  },
  {
    id: 8,
    name: 'Leather Boots',
    price: '$400',
    category: 'footwear',
    sizeType: 'shoes',
    colors: BROWN_LEATHER_COLORS,
    sizes: SHOE_SIZES,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
  },
  {
    id: 9,
    name: 'Structured Handbag',
    price: '$550',
    category: 'accessories',
    sizeType: 'onesize',
    colors: BROWN_LEATHER_COLORS,
    sizes: ONE_SIZE,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
  },
];

export const getProductById = (id: number): ProductVariant | undefined => {
  return PRODUCTS_WITH_VARIANTS.find(p => p.id === id);
};

export const getProductByName = (name: string): ProductVariant | undefined => {
  return PRODUCTS_WITH_VARIANTS.find(p => p.name === name);
};
