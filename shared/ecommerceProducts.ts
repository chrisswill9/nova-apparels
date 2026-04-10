/**
 * Comprehensive E-Commerce Product Data Structure
 * Supports variants with sizes, colors, and variant-specific images
 */

export interface ColorVariant {
  name: string;
  colorCode: string;
  hexCode: string;
  images: string[]; // Multiple images per color variant
}

export interface SizeOption {
  size: string;
  label: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: 'clothing' | 'footwear' | 'accessories';
  sizes: SizeOption[];
  colors: ColorVariant[];
  defaultColor: string; // Color name to display by default
  material?: string;
  care?: string[];
  features?: string[];
}

// Size options by category
const clothingSizes: SizeOption[] = [
  { size: 'XS', label: 'Extra Small' },
  { size: 'S', label: 'Small' },
  { size: 'M', label: 'Medium' },
  { size: 'L', label: 'Large' },
  { size: 'XL', label: 'Extra Large' },
];

const shoeSizes: SizeOption[] = [
  { size: 'EU39', label: 'EU 39' },
  { size: 'EU40', label: 'EU 40' },
  { size: 'EU41', label: 'EU 41' },
  { size: 'EU42', label: 'EU 42' },
  { size: 'EU43', label: 'EU 43' },
  { size: 'EU44', label: 'EU 44' },
  { size: 'EU45', label: 'EU 45' },
];

const oneSizeOnly: SizeOption[] = [
  { size: 'OneSize', label: 'One Size' },
];

// Comprehensive product catalog with variants
export const products: Product[] = [
  {
    id: 1,
    name: 'Premium Cotton Trousers',
    price: 450,
    category: 'clothing',
    description: 'Luxurious tailored trousers in premium cotton fabric with impeccable construction. Available in multiple sophisticated colors to match your style.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Cream',
        colorCode: 'cream',
        hexCode: '#F5F1E8',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
        ],
      },
      {
        name: 'Charcoal Grey',
        colorCode: 'charcoal-grey',
        hexCode: '#36454F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
        ],
      },
      {
        name: 'Deep Navy',
        colorCode: 'deep-navy',
        hexCode: '#001F3F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
        ],
      },
      {
        name: 'Mocha Brown',
        colorCode: 'mocha-brown',
        hexCode: '#6B4423',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
        ],
      },
    ],
    defaultColor: 'Cream',
    material: '100% Premium Cotton',
    care: ['Dry clean only', 'Iron on low heat', 'Store flat'],
    features: ['Tailored fit', 'Flat front', 'Premium construction'],
  },
  {
    id: 2,
    name: 'Navy Oversized Blazer',
    price: 650,
    category: 'clothing',
    description: 'Contemporary oversized blazer in premium navy wool with structured shoulders.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Navy',
        colorCode: 'navy',
        hexCode: '#001F3F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
        ],
      },
      {
        name: 'Charcoal',
        colorCode: 'charcoal',
        hexCode: '#36454F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
        ],
      },
      {
        name: 'Black',
        colorCode: 'black',
        hexCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
        ],
      },
    ],
    defaultColor: 'Navy',
    material: '100% Premium Wool',
    care: ['Dry clean only', 'Hang on padded hanger', 'Protect from moths'],
    features: ['Oversized fit', 'Structured shoulders', 'Premium lining'],
  },
  {
    id: 3,
    name: 'Camel Long Overcoat',
    price: 1200,
    category: 'clothing',
    description: 'Sophisticated camel overcoat in luxurious wool blend with timeless elegance.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Camel',
        colorCode: 'camel',
        hexCode: '#C19A6B',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
        ],
      },
      {
        name: 'Black',
        colorCode: 'black',
        hexCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
        ],
      },
    ],
    defaultColor: 'Camel',
    material: '80% Wool, 20% Cashmere',
    care: ['Dry clean only', 'Professional storage recommended', 'Brush gently'],
    features: ['Long length', 'Wool blend', 'Timeless design'],
  },
  {
    id: 4,
    name: 'Black Merino Turtleneck',
    price: 280,
    category: 'clothing',
    description: 'Premium merino wool turtleneck in classic black for versatile styling.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Black',
        colorCode: 'black',
        hexCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
        ],
      },
      {
        name: 'Cream',
        colorCode: 'cream',
        hexCode: '#F5F1E8',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
        ],
      },
      {
        name: 'Grey',
        colorCode: 'grey',
        hexCode: '#808080',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
        ],
      },
    ],
    defaultColor: 'Black',
    material: '100% Merino Wool',
    care: ['Hand wash in cold water', 'Lay flat to dry', 'Avoid bleach'],
    features: ['Merino wool', 'Turtleneck', 'Temperature regulating'],
  },
  {
    id: 5,
    name: 'Charcoal Grey Waistcoat',
    price: 400,
    category: 'clothing',
    description: 'Elegant waistcoat in charcoal grey wool for layered sophistication.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Charcoal',
        colorCode: 'charcoal',
        hexCode: '#36454F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
        ],
      },
      {
        name: 'Navy',
        colorCode: 'navy',
        hexCode: '#001F3F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
        ],
      },
    ],
    defaultColor: 'Charcoal',
    material: '100% Wool',
    care: ['Dry clean only', 'Professional pressing recommended'],
    features: ['Tailored fit', 'Button closure', 'Wool construction'],
  },
  {
    id: 6,
    name: 'Leather Loafers',
    price: 500,
    category: 'footwear',
    description: 'Premium leather loafers with comfortable insole and durable construction.',
    sizes: shoeSizes,
    colors: [
      {
        name: 'Black',
        colorCode: 'black',
        hexCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        name: 'Brown',
        colorCode: 'brown',
        hexCode: '#8B4513',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        name: 'Tan',
        colorCode: 'tan',
        hexCode: '#D2B48C',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
    ],
    defaultColor: 'Black',
    material: '100% Premium Leather',
    care: ['Polish regularly', 'Use shoe trees', 'Protect from moisture'],
    features: ['Slip-on design', 'Comfortable insole', 'Durable sole'],
  },
  {
    id: 7,
    name: 'Dress Shoes',
    price: 350,
    category: 'footwear',
    description: 'Elegant dress shoes perfect for formal occasions.',
    sizes: shoeSizes,
    colors: [
      {
        name: 'Black',
        colorCode: 'black',
        hexCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        name: 'Brown',
        colorCode: 'brown',
        hexCode: '#8B4513',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        name: 'Oxblood',
        colorCode: 'oxblood',
        hexCode: '#6B3E2E',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        name: 'Cognac',
        colorCode: 'cognac',
        hexCode: '#A0522D',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        name: 'Tan',
        colorCode: 'tan',
        hexCode: '#D2B48C',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
    ],
    defaultColor: 'Black',
    material: '100% Premium Leather',
    care: ['Polish regularly', 'Use shoe trees', 'Protect from moisture'],
    features: ['Oxford style', 'Leather sole', 'Premium construction'],
  },
  {
    id: 8,
    name: 'Leather Boots',
    price: 400,
    category: 'footwear',
    description: 'Premium leather boots combining style and comfort.',
    sizes: shoeSizes,
    colors: [
      {
        name: 'Black',
        colorCode: 'black',
        hexCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        name: 'Brown',
        colorCode: 'brown',
        hexCode: '#8B4513',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        name: 'Tan',
        colorCode: 'tan',
        hexCode: '#D2B48C',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
    ],
    defaultColor: 'Black',
    material: '100% Premium Leather',
    care: ['Polish regularly', 'Use shoe trees', 'Protect from moisture'],
    features: ['Lace-up design', 'Premium insole', 'Durable construction'],
  },
  {
    id: 9,
    name: 'Structured Handbag',
    price: 550,
    category: 'accessories',
    description: 'Sophisticated structured handbag in premium leather.',
    sizes: oneSizeOnly,
    colors: [
      {
        name: 'Black',
        colorCode: 'black',
        hexCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
        ],
      },
      {
        name: 'Cognac',
        colorCode: 'cognac',
        hexCode: '#A0522D',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
        ],
      },
    ],
    defaultColor: 'Black',
    material: '100% Premium Leather',
    care: ['Wipe with soft cloth', 'Condition regularly', 'Store in dust bag'],
    features: ['Structured design', 'Premium leather', 'Spacious interior'],
  },
  {
    id: 10,
    name: 'Charcoal Wool Turtleneck',
    price: 320,
    category: 'clothing',
    description: 'Premium wool turtleneck in charcoal grey for sophisticated layering.',
    sizes: clothingSizes,
    colors: [
      { name: 'Charcoal', colorCode: 'charcoal', hexCode: '#36454F', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp'] },
      { name: 'Black', colorCode: 'black', hexCode: '#000000', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp'] },
      { name: 'Cream', colorCode: 'cream', hexCode: '#F5F1E8', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp'] },
      { name: 'Navy', colorCode: 'navy', hexCode: '#001F3F', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp'] },
    ],
    defaultColor: 'Charcoal',
    material: '100% Premium Wool',
    care: ['Hand wash in cold water', 'Lay flat to dry', 'Avoid bleach'],
    features: ['Turtleneck', 'Premium wool', 'Versatile layering'],
  },
  {
    id: 11,
    name: 'Noir District',
    price: 520,
    category: 'clothing',
    description: 'Contemporary noir-inspired tailored jacket with modern silhouette.',
    sizes: clothingSizes,
    colors: [
      { name: 'Black', colorCode: 'black', hexCode: '#000000', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp'] },
      { name: 'Charcoal', colorCode: 'charcoal', hexCode: '#36454F', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp'] },
      { name: 'Navy', colorCode: 'navy', hexCode: '#001F3F', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp'] },
    ],
    defaultColor: 'Black',
    material: '100% Wool',
    care: ['Dry clean only', 'Professional pressing recommended'],
    features: ['Contemporary fit', 'Modern tailoring', 'Premium construction'],
  },
  {
    id: 12,
    name: 'Obsidian Tailor Set',
    price: 380,
    category: 'clothing',
    description: 'Coordinated tailored set in deep obsidian tones for refined elegance.',
    sizes: clothingSizes,
    colors: [
      { name: 'Black', colorCode: 'black', hexCode: '#000000', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp'] },
      { name: 'Deep Navy', colorCode: 'deep-navy', hexCode: '#001F3F', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp'] },
      { name: 'Charcoal Grey', colorCode: 'charcoal-grey', hexCode: '#36454F', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp'] },
    ],
    defaultColor: 'Black',
    material: '100% Premium Wool',
    care: ['Dry clean only', 'Professional storage recommended'],
    features: ['Tailored set', 'Coordinated pieces', 'Premium tailoring'],
  },
  {
    id: 13,
    name: 'Grey Wool Cardigan',
    price: 380,
    category: 'clothing',
    description: 'Luxurious grey wool cardigan with refined tailoring and comfort.',
    sizes: clothingSizes,
    colors: [
      { name: 'Grey', colorCode: 'grey', hexCode: '#808080', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp'] },
      { name: 'Charcoal', colorCode: 'charcoal', hexCode: '#36454F', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp'] },
      { name: 'Cream', colorCode: 'cream', hexCode: '#F5F1E8', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp'] },
      { name: 'Navy', colorCode: 'navy', hexCode: '#001F3F', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp'] },
    ],
    defaultColor: 'Grey',
    material: '100% Wool',
    care: ['Hand wash or dry clean', 'Lay flat to dry', 'Store in cool place'],
    features: ['Cardigan style', 'Wool comfort', 'Refined tailoring'],
  },
  {
    id: 14,
    name: 'Riviera Drift Set',
    price: 950,
    category: 'clothing',
    description: 'Luxurious riviera-inspired coordinated set with effortless elegance.',
    sizes: clothingSizes,
    colors: [
      { name: 'Cream', colorCode: 'cream', hexCode: '#F5F1E8', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp'] },
      { name: 'Light Blue', colorCode: 'light-blue', hexCode: '#ADD8E6', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp'] },
      { name: 'Sand', colorCode: 'sand', hexCode: '#C2B280', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp'] },
    ],
    defaultColor: 'Cream',
    material: '100% Linen Blend',
    care: ['Hand wash in cool water', 'Hang to dry', 'Iron on low heat'],
    features: ['Coordinated set', 'Linen blend', 'Riviera style'],
  },
  {
    id: 15,
    name: 'Cream Linen Shirt',
    price: 220,
    category: 'clothing',
    description: 'Timeless cream linen shirt perfect for warm weather sophistication.',
    sizes: clothingSizes,
    colors: [
      { name: 'Cream', colorCode: 'cream', hexCode: '#F5F1E8', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp'] },
      { name: 'White', colorCode: 'white', hexCode: '#FFFFFF', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp'] },
      { name: 'Light Blue', colorCode: 'light-blue', hexCode: '#ADD8E6', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp'] },
      { name: 'Sage Green', colorCode: 'sage-green', hexCode: '#9CAF88', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp'] },
    ],
    defaultColor: 'Cream',
    material: '100% Linen',
    care: ['Hand wash in cool water', 'Hang to dry', 'Iron while damp'],
    features: ['Linen fabric', 'Breathable', 'Timeless design'],
  },
  {
    id: 16,
    name: 'Premium Cotton Trousers',
    price: 380,
    category: 'clothing',
    description: 'Versatile premium cotton trousers with impeccable tailoring.',
    sizes: clothingSizes,
    colors: [
      { name: 'Cream', colorCode: 'cream', hexCode: '#F5F1E8', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp'] },
      { name: 'Charcoal', colorCode: 'charcoal', hexCode: '#36454F', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp'] },
      { name: 'Navy', colorCode: 'navy', hexCode: '#001F3F', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp'] },
      { name: 'Brown', colorCode: 'brown', hexCode: '#6B4423', images: ['https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp'] },
    ],
    defaultColor: 'Cream',
    material: '100% Premium Cotton',
    care: ['Dry clean only', 'Iron on low heat', 'Store flat'],
    features: ['Tailored fit', 'Flat front', 'Premium construction'],
  },
];

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getColorByName(product: Product, colorName: string): ColorVariant | undefined {
  return product.colors.find((c) => c.name === colorName);
}
