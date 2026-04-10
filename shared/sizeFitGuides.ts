/**
 * Size Fit Guides for Nova Apparels
 * Comprehensive sizing information for each product
 */

export interface SizeChart {
  size: string;
  waist: string;
  length: string;
  inseam: string;
  fit: string;
}

export interface FitGuide {
  productId: number;
  productName: string;
  category: string;
  description: string;
  sizeChart: SizeChart[];
  fitDescriptions: {
    slim: string;
    regular: string;
    relaxed: string;
    oversized: string;
  };
  measurementTips: string[];
  careInstructions: string[];
}

export const SIZE_FIT_GUIDES: Record<number, FitGuide> = {
  // Premium Cotton Trousers (Product 1)
  1: {
    productId: 1,
    productName: 'Premium Cotton Trousers',
    category: 'Trousers',
    description: 'Luxurious tailored trousers in premium cotton fabric with impeccable construction. These trousers feature a tailored fit with flat front and premium construction.',
    sizeChart: [
      { size: 'XS', waist: '28"', length: '30"', inseam: '29"', fit: 'Slim fit' },
      { size: 'S', waist: '30"', length: '31"', inseam: '30"', fit: 'Slim fit' },
      { size: 'M', waist: '32"', length: '32"', inseam: '31"', fit: 'Regular fit' },
      { size: 'L', waist: '34"', length: '33"', inseam: '32"', fit: 'Regular fit' },
      { size: 'XL', waist: '36"', length: '34"', inseam: '33"', fit: 'Relaxed fit' },
      { size: 'XXL', waist: '38"', length: '35"', inseam: '34"', fit: 'Relaxed fit' },
    ],
    fitDescriptions: {
      slim: 'Tapered leg with a close fit through the thigh. Ideal for a modern, streamlined silhouette.',
      regular: 'Classic tailored fit with moderate room through the thigh. The most versatile option.',
      relaxed: 'Comfortable fit with generous room through the hip and thigh. Perfect for all-day wear.',
      oversized: 'Flowing, wide-leg silhouette for a contemporary fashion-forward look.',
    },
    measurementTips: [
      'Measure waist at the narrowest point, keeping tape measure snug but not tight',
      'Measure length from the top of the hip to the ankle bone',
      'Measure inseam from the inner thigh to the ankle bone while standing barefoot',
      'For best fit, measure while wearing shoes similar to what you\'ll wear with the trousers',
    ],
    careInstructions: [
      'Dry clean only to preserve the premium finish',
      'Iron on low heat to avoid damage to the fabric',
      'Store flat or hang on quality hangers',
      'Avoid excessive washing; spot clean when possible',
    ],
  },

  // Premium Cotton Trousers (Product 16)
  16: {
    productId: 16,
    productName: 'Premium Cotton Trousers',
    category: 'Trousers',
    description: 'Versatile premium cotton trousers with impeccable tailoring. Perfect for both casual and formal occasions.',
    sizeChart: [
      { size: 'XS', waist: '28"', length: '30"', inseam: '29"', fit: 'Slim fit' },
      { size: 'S', waist: '30"', length: '31"', inseam: '30"', fit: 'Slim fit' },
      { size: 'M', waist: '32"', length: '32"', inseam: '31"', fit: 'Regular fit' },
      { size: 'L', waist: '34"', length: '33"', inseam: '32"', fit: 'Regular fit' },
      { size: 'XL', waist: '36"', length: '34"', inseam: '33"', fit: 'Relaxed fit' },
      { size: 'XXL', waist: '38"', length: '35"', inseam: '34"', fit: 'Relaxed fit' },
    ],
    fitDescriptions: {
      slim: 'Tapered leg with a close fit through the thigh. Ideal for a modern, streamlined silhouette.',
      regular: 'Classic tailored fit with moderate room through the thigh. The most versatile option.',
      relaxed: 'Comfortable fit with generous room through the hip and thigh. Perfect for all-day wear.',
      oversized: 'Flowing, wide-leg silhouette for a contemporary fashion-forward look.',
    },
    measurementTips: [
      'Measure waist at the narrowest point, keeping tape measure snug but not tight',
      'Measure length from the top of the hip to the ankle bone',
      'Measure inseam from the inner thigh to the ankle bone while standing barefoot',
      'For best fit, measure while wearing shoes similar to what you\'ll wear with the trousers',
    ],
    careInstructions: [
      'Dry clean only to preserve the premium finish',
      'Iron on low heat to avoid damage to the fabric',
      'Store flat or hang on quality hangers',
      'Avoid excessive washing; spot clean when possible',
    ],
  },

  // Aurelian Wide-Leg Trousers (Product 17)
  17: {
    productId: 17,
    productName: 'Aurelian Wide-Leg Trousers',
    category: 'Trousers',
    description: 'Wide-leg luxury trousers with minimalist tailoring and elegant drape. Features a very wide flowing leg with high waist tailoring.',
    sizeChart: [
      { size: 'XS', waist: '26"', length: '30"', inseam: '29"', fit: 'Wide-leg' },
      { size: 'S', waist: '28"', length: '31"', inseam: '30"', fit: 'Wide-leg' },
      { size: 'M', waist: '30"', length: '32"', inseam: '31"', fit: 'Wide-leg' },
      { size: 'L', waist: '32"', length: '33"', inseam: '32"', fit: 'Wide-leg' },
      { size: 'XL', waist: '34"', length: '34"', inseam: '33"', fit: 'Wide-leg' },
      { size: 'XXL', waist: '36"', length: '35"', inseam: '34"', fit: 'Wide-leg' },
    ],
    fitDescriptions: {
      slim: 'Not available for this style',
      regular: 'Not available for this style',
      relaxed: 'Wide-leg cut with relaxed waistband. Provides comfortable, flowing silhouette.',
      oversized: 'Ultra-wide leg with dramatic drape. Modern minimalist styling for fashion-forward customers.',
    },
    measurementTips: [
      'Measure waist at the narrowest point for high-waist fit',
      'Measure full length from waist to ankle for proper drape',
      'Wide-leg trousers should break slightly at the shoe',
      'Consider the width of your shoes when selecting size',
    ],
    careInstructions: [
      'Dry clean only to maintain the elegant drape',
      'Iron with steam to enhance the flowing silhouette',
      'Hang on quality hangers to preserve shape',
      'Store away from direct sunlight to prevent fading',
    ],
  },

  // Monarch Pleated Trousers (Product 18)
  18: {
    productId: 18,
    productName: 'Monarch Pleated Trousers',
    category: 'Trousers',
    description: 'Tailored pleated trousers with structured front pleats and luxury tailoring. Features double pleated front and structured waistband.',
    sizeChart: [
      { size: 'XS', waist: '28"', length: '30"', inseam: '29"', fit: 'Pleated' },
      { size: 'S', waist: '30"', length: '31"', inseam: '30"', fit: 'Pleated' },
      { size: 'M', waist: '32"', length: '32"', inseam: '31"', fit: 'Pleated' },
      { size: 'L', waist: '34"', length: '33"', inseam: '32"', fit: 'Pleated' },
      { size: 'XL', waist: '36"', length: '34"', inseam: '33"', fit: 'Pleated' },
      { size: 'XXL', waist: '38"', length: '35"', inseam: '34"', fit: 'Pleated' },
    ],
    fitDescriptions: {
      slim: 'Not recommended for pleated trousers',
      regular: 'Classic pleated fit with structured front. Provides elegant volume and sophisticated appearance.',
      relaxed: 'Relaxed pleated fit with generous room. Comfortable for all-day wear with structured styling.',
      oversized: 'Not available for this style',
    },
    measurementTips: [
      'Pleated trousers require slightly larger waist measurement for comfort',
      'Measure waist at natural waistline, not hip',
      'Pleats should hang straight without pulling or bunching',
      'Consider your typical waist measurement plus 1-2 inches for pleated styles',
    ],
    careInstructions: [
      'Dry clean to preserve pleats and structure',
      'Professional pressing recommended to maintain crisp pleats',
      'Hang on quality hangers to preserve shape',
      'Store in cool, dry place away from humidity',
    ],
  },

  // Valen Flow Trousers (Product 19)
  19: {
    productId: 19,
    productName: 'Valen Flow Trousers',
    category: 'Trousers',
    description: 'Ultra-fluid wide-leg trousers with dramatic drape and modern luxury styling. Features flowing silhouette with long wide leg.',
    sizeChart: [
      { size: 'XS', waist: '26"', length: '30"', inseam: '29"', fit: 'Flow' },
      { size: 'S', waist: '28"', length: '31"', inseam: '30"', fit: 'Flow' },
      { size: 'M', waist: '30"', length: '32"', inseam: '31"', fit: 'Flow' },
      { size: 'L', waist: '32"', length: '33"', inseam: '32"', fit: 'Flow' },
      { size: 'XL', waist: '34"', length: '34"', inseam: '33"', fit: 'Flow' },
      { size: 'XXL', waist: '36"', length: '35"', inseam: '34"', fit: 'Flow' },
    ],
    fitDescriptions: {
      slim: 'Not available for this style',
      regular: 'Not available for this style',
      relaxed: 'Flowing silhouette with relaxed waistline. Premium lightweight fabric creates elegant drape.',
      oversized: 'Ultra-fluid with dramatic drape. Perfect for creating a sophisticated, editorial look.',
    },
    measurementTips: [
      'Flow trousers are designed to drape loosely; size down if between sizes',
      'Measure waist at relaxed position for comfort',
      'These trousers should pool slightly at the ankle',
      'Lightweight fabric means less structure; fit is more forgiving',
    ],
    careInstructions: [
      'Hand wash in cool water or dry clean for best results',
      'Lay flat to dry to preserve the drape',
      'Gentle steam pressing to maintain flow',
      'Avoid wringing or twisting the fabric',
    ],
  },
};

export function getSizeFitGuide(productId: number): FitGuide | undefined {
  return SIZE_FIT_GUIDES[productId];
}

export function getAllSizeFitGuides(): FitGuide[] {
  return Object.values(SIZE_FIT_GUIDES);
}
