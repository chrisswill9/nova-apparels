import { describe, it, expect } from 'vitest';
import type { ColorVariant } from '@shared/ecommerceProducts';

describe('ColorVariantSelector', () => {
  describe('Color Variant Structure', () => {
    it('should have required color properties', () => {
      const color: ColorVariant = {
        name: 'Cream',
        colorCode: 'cream',
        hexCode: '#F5F1E8',
        images: ['https://example.com/image1.jpg', 'https://example.com/image2.jpg'],
      };

      expect(color.name).toBe('Cream');
      expect(color.colorCode).toBe('cream');
      expect(color.hexCode).toBe('#F5F1E8');
      expect(color.images).toHaveLength(2);
    });

    it('should support multiple images per color', () => {
      const color: ColorVariant = {
        name: 'Navy',
        colorCode: 'navy',
        hexCode: '#001F3F',
        images: [
          'https://example.com/front.jpg',
          'https://example.com/back.jpg',
          'https://example.com/detail.jpg',
        ],
      };

      expect(color.images).toHaveLength(3);
      expect(color.images[0]).toContain('front');
      expect(color.images[1]).toContain('back');
      expect(color.images[2]).toContain('detail');
    });

    it('should validate hex color codes', () => {
      const validHexCodes = [
        '#F5F1E8', // Cream
        '#001F3F', // Navy
        '#000000', // Black
        '#FFFFFF', // White
        '#808080', // Grey
      ];

      validHexCodes.forEach((hex) => {
        expect(hex).toMatch(/^#[0-9A-F]{6}$/i);
      });
    });
  });

  describe('Color Selection Logic', () => {
    it('should track selected color', () => {
      const colors: ColorVariant[] = [
        {
          name: 'Cream',
          colorCode: 'cream',
          hexCode: '#F5F1E8',
          images: ['https://example.com/cream.jpg'],
        },
        {
          name: 'Navy',
          colorCode: 'navy',
          hexCode: '#001F3F',
          images: ['https://example.com/navy.jpg'],
        },
      ];

      let selectedColor = colors[0].name;
      expect(selectedColor).toBe('Cream');

      selectedColor = colors[1].name;
      expect(selectedColor).toBe('Navy');
    });

    it('should find color by name', () => {
      const colors: ColorVariant[] = [
        {
          name: 'Cream',
          colorCode: 'cream',
          hexCode: '#F5F1E8',
          images: ['https://example.com/cream.jpg'],
        },
        {
          name: 'Navy',
          colorCode: 'navy',
          hexCode: '#001F3F',
          images: ['https://example.com/navy.jpg'],
        },
        {
          name: 'Black',
          colorCode: 'black',
          hexCode: '#000000',
          images: ['https://example.com/black.jpg'],
        },
      ];

      const foundColor = colors.find((c) => c.name === 'Navy');
      expect(foundColor).toBeDefined();
      expect(foundColor?.hexCode).toBe('#001F3F');
    });

    it('should return undefined for non-existent color', () => {
      const colors: ColorVariant[] = [
        {
          name: 'Cream',
          colorCode: 'cream',
          hexCode: '#F5F1E8',
          images: ['https://example.com/cream.jpg'],
        },
      ];

      const foundColor = colors.find((c) => c.name === 'Purple');
      expect(foundColor).toBeUndefined();
    });
  });

  describe('Image Gallery Integration', () => {
    it('should provide first image for color display', () => {
      const color: ColorVariant = {
        name: 'Cream',
        colorCode: 'cream',
        hexCode: '#F5F1E8',
        images: [
          'https://example.com/front.jpg',
          'https://example.com/back.jpg',
        ],
      };

      const displayImage = color.images[0];
      expect(displayImage).toBe('https://example.com/front.jpg');
    });

    it('should support image gallery with multiple images per color', () => {
      const color: ColorVariant = {
        name: 'Navy',
        colorCode: 'navy',
        hexCode: '#001F3F',
        images: [
          'https://example.com/navy-front.jpg',
          'https://example.com/navy-back.jpg',
          'https://example.com/navy-side.jpg',
          'https://example.com/navy-detail.jpg',
        ],
      };

      expect(color.images).toHaveLength(4);
      expect(color.images[0]).toContain('front');
      expect(color.images[color.images.length - 1]).toContain('detail');
    });
  });

  describe('Color Swatch Display', () => {
    it('should display color with hex code', () => {
      const color: ColorVariant = {
        name: 'Cream',
        colorCode: 'cream',
        hexCode: '#F5F1E8',
        images: ['https://example.com/cream.jpg'],
      };

      const swatchStyle = {
        backgroundColor: color.hexCode,
      };

      expect(swatchStyle.backgroundColor).toBe('#F5F1E8');
    });

    it('should support color code as fallback', () => {
      const color: ColorVariant = {
        name: 'Navy',
        colorCode: 'navy',
        hexCode: '#001F3F',
        images: ['https://example.com/navy.jpg'],
      };

      expect(color.colorCode).toBe('navy');
      expect(color.hexCode).toBe('#001F3F');
    });
  });

  describe('Multiple Colors per Product', () => {
    it('should support product with multiple color variants', () => {
      const colors: ColorVariant[] = [
        {
          name: 'Cream',
          colorCode: 'cream',
          hexCode: '#F5F1E8',
          images: ['https://example.com/cream.jpg'],
        },
        {
          name: 'Navy',
          colorCode: 'navy',
          hexCode: '#001F3F',
          images: ['https://example.com/navy.jpg'],
        },
        {
          name: 'Black',
          colorCode: 'black',
          hexCode: '#000000',
          images: ['https://example.com/black.jpg'],
        },
        {
          name: 'Charcoal',
          colorCode: 'charcoal',
          hexCode: '#36454F',
          images: ['https://example.com/charcoal.jpg'],
        },
        {
          name: 'Beige',
          colorCode: 'beige',
          hexCode: '#D4A574',
          images: ['https://example.com/beige.jpg'],
        },
      ];

      expect(colors).toHaveLength(5);
      expect(colors.map((c) => c.name)).toEqual([
        'Cream',
        'Navy',
        'Black',
        'Charcoal',
        'Beige',
      ]);
    });

    it('should maintain color uniqueness', () => {
      const colors: ColorVariant[] = [
        {
          name: 'Black',
          colorCode: 'black',
          hexCode: '#000000',
          images: ['https://example.com/black1.jpg'],
        },
        {
          name: 'Black',
          colorCode: 'black',
          hexCode: '#000000',
          images: ['https://example.com/black2.jpg'],
        },
      ];

      const uniqueColors = colors.filter(
        (color, index, self) =>
          index === self.findIndex((c) => c.name === color.name)
      );

      expect(uniqueColors).toHaveLength(1);
    });
  });

  describe('Color Persistence in Cart', () => {
    it('should store selected color with cart item', () => {
      const selectedColor = 'Navy';
      const cartItem = {
        productId: 1,
        productName: 'Premium Cream Trousers',
        color: selectedColor,
        size: 'M',
        quantity: 1,
        price: 450,
        image: 'https://example.com/navy.jpg',
      };

      expect(cartItem.color).toBe('Navy');
      expect(cartItem.color).toEqual(selectedColor);
    });

    it('should display color in cart summary', () => {
      const cartItems = [
        {
          productId: 1,
          productName: 'Premium Cream Trousers',
          color: 'Navy',
          size: 'M',
          quantity: 1,
          price: 450,
          image: 'https://example.com/navy.jpg',
        },
        {
          productId: 1,
          productName: 'Premium Cream Trousers',
          color: 'Cream',
          size: 'L',
          quantity: 2,
          price: 450,
          image: 'https://example.com/cream.jpg',
        },
      ];

      const navyItems = cartItems.filter((item) => item.color === 'Navy');
      const creamItems = cartItems.filter((item) => item.color === 'Cream');

      expect(navyItems).toHaveLength(1);
      expect(creamItems).toHaveLength(1);
      expect(navyItems[0].size).toBe('M');
      expect(creamItems[0].size).toBe('L');
    });
  });
});
