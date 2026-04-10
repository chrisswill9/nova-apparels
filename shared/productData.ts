export interface ProductVariant {
  color: string;
  images: string[];
  colorCode: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: 'clothing' | 'footwear' | 'accessories';
  sizes: string[];
  variants: ProductVariant[];
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Premium Cream Trousers',
    price: 450,
    category: 'clothing',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Elegant tailored trousers in premium fabric with perfect fit and contemporary silhouette.',
    variants: [
      {
        color: 'Cream',
        colorCode: '#F5E6D3',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
        ],
      },
      {
        color: 'Black',
        colorCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
        ],
      },
      {
        color: 'Navy',
        colorCode: '#001F3F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
        ],
      },
      {
        color: 'Beige',
        colorCode: '#D4A574',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
        ],
      },
      {
        color: 'Grey',
        colorCode: '#808080',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
        ],
      },
    ],
  },
  {
    id: 2,
    name: 'Navy Oversized Blazer',
    price: 650,
    category: 'clothing',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Contemporary oversized blazer with architectural silhouette and premium tailoring.',
    variants: [
      {
        color: 'Navy',
        colorCode: '#001F3F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
        ],
      },
      {
        color: 'Black',
        colorCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
        ],
      },
      {
        color: 'Charcoal',
        colorCode: '#36454F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
        ],
      },
      {
        color: 'Beige',
        colorCode: '#D4A574',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
        ],
      },
      {
        color: 'Olive',
        colorCode: '#808000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
        ],
      },
    ],
  },
  {
    id: 3,
    name: 'Camel Long Overcoat',
    price: 1200,
    category: 'clothing',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Luxurious long overcoat in premium camel wool with impeccable tailoring.',
    variants: [
      {
        color: 'Camel',
        colorCode: '#C19A6B',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
        ],
      },
      {
        color: 'Black',
        colorCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
        ],
      },
      {
        color: 'Dark Brown',
        colorCode: '#654321',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
        ],
      },
      {
        color: 'Grey',
        colorCode: '#808080',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
        ],
      },
      {
        color: 'Navy',
        colorCode: '#001F3F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
        ],
      },
    ],
  },
  {
    id: 4,
    name: 'Black Merino Turtleneck',
    price: 280,
    category: 'clothing',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Premium merino wool turtleneck with perfect weight and drape.',
    variants: [
      {
        color: 'Black',
        colorCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
        ],
      },
      {
        color: 'Cream',
        colorCode: '#F5E6D3',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
        ],
      },
      {
        color: 'Burgundy',
        colorCode: '#800020',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
        ],
      },
      {
        color: 'Dark Green',
        colorCode: '#355E3B',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
        ],
      },
      {
        color: 'Grey',
        colorCode: '#808080',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
        ],
      },
    ],
  },
  {
    id: 5,
    name: 'Charcoal Grey Waistcoat',
    price: 400,
    category: 'clothing',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Sophisticated waistcoat in premium charcoal grey with tailored fit.',
    variants: [
      {
        color: 'Charcoal',
        colorCode: '#36454F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
        ],
      },
      {
        color: 'Black',
        colorCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
        ],
      },
      {
        color: 'Navy',
        colorCode: '#001F3F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
        ],
      },
      {
        color: 'Brown',
        colorCode: '#8B4513',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
        ],
      },
      {
        color: 'Light Grey',
        colorCode: '#D3D3D3',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
        ],
      },
    ],
  },
  {
    id: 6,
    name: 'Leather Loafers',
    price: 500,
    category: 'footwear',
    sizes: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    description: 'Premium leather loafers with comfortable fit and timeless design.',
    variants: [
      {
        color: 'Black',
        colorCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        color: 'Dark Brown',
        colorCode: '#654321',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        color: 'Tan',
        colorCode: '#D2B48C',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        color: 'Burgundy',
        colorCode: '#800020',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        color: 'Navy',
        colorCode: '#001F3F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
    ],
  },
  {
    id: 7,
    name: 'Structured Handbag',
    price: 550,
    category: 'accessories',
    sizes: ['One Size'],
    description: 'Elegant structured handbag with premium leather and architectural design.',
    variants: [
      {
        color: 'Black',
        colorCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
        ],
      },
      {
        color: 'Brown',
        colorCode: '#8B4513',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
        ],
      },
      {
        color: 'Tan',
        colorCode: '#D2B48C',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
        ],
      },
      {
        color: 'Cream',
        colorCode: '#F5E6D3',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
        ],
      },
      {
        color: 'Burgundy',
        colorCode: '#800020',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
        ],
      },
    ],
  },
  {
    id: 8,
    name: 'Leather Boots',
    price: 400,
    category: 'footwear',
    sizes: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    description: 'Premium leather boots with comfortable fit and sophisticated style.',
    variants: [
      {
        color: 'Black',
        colorCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        color: 'Brown',
        colorCode: '#8B4513',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        color: 'Tan',
        colorCode: '#D2B48C',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        color: 'Dark Brown',
        colorCode: '#654321',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        color: 'Grey',
        colorCode: '#808080',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
    ],
  },
  {
    id: 9,
    name: 'Dress Shoes',
    price: 350,
    category: 'footwear',
    sizes: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    description: 'Elegant dress shoes with premium leather and refined aesthetic.',
    variants: [
      {
        color: 'Black',
        colorCode: '#000000',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        color: 'Dark Brown',
        colorCode: '#654321',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        color: 'Tan',
        colorCode: '#D2B48C',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        color: 'Burgundy',
        colorCode: '#800020',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
      {
        color: 'Navy',
        colorCode: '#001F3F',
        images: [
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
          'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
        ],
      },
    ],
  },
];
