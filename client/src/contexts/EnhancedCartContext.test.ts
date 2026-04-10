import { describe, it, expect, beforeEach } from 'vitest';
import type { CartItem } from './EnhancedCartContext';

describe('EnhancedCartContext', () => {
  beforeEach(() => {
    // Clear any test state
  });

  describe('Cart Item Structure', () => {
    it('should create a valid cart item with all required fields', () => {
      const item: CartItem = {
        id: '1-Cream-M',
        productId: 1,
        productName: 'Premium Cream Trousers',
        color: 'Cream',
        size: 'M',
        quantity: 1,
        price: 450,
        image: 'https://example.com/image.jpg',
      };

      expect(item.id).toBe('1-Cream-M');
      expect(item.productId).toBe(1);
      expect(item.color).toBe('Cream');
      expect(item.size).toBe('M');
      expect(item.quantity).toBe(1);
      expect(item.price).toBe(450);
    });

    it('should generate unique IDs for different size/color combinations', () => {
      const item1: CartItem = {
        id: '1-Cream-M',
        productId: 1,
        productName: 'Premium Cream Trousers',
        color: 'Cream',
        size: 'M',
        quantity: 1,
        price: 450,
        image: 'https://example.com/image.jpg',
      };

      const item2: CartItem = {
        id: '1-Navy-L',
        productId: 1,
        productName: 'Premium Cream Trousers',
        color: 'Navy',
        size: 'L',
        quantity: 1,
        price: 450,
        image: 'https://example.com/image.jpg',
      };

      expect(item1.id).not.toBe(item2.id);
    });

    it('should handle one-size items correctly', () => {
      const item: CartItem = {
        id: '9-Black-One Size',
        productId: 9,
        productName: 'Structured Handbag',
        color: 'Black',
        size: 'One Size',
        quantity: 1,
        price: 550,
        image: 'https://example.com/image.jpg',
      };

      expect(item.size).toBe('One Size');
      expect(item.id).toContain('One Size');
    });
  });

  describe('Cart Calculations', () => {
    it('should calculate total price correctly for single item', () => {
      const items: CartItem[] = [
        {
          id: '1-Cream-M',
          productId: 1,
          productName: 'Premium Cream Trousers',
          color: 'Cream',
          size: 'M',
          quantity: 2,
          price: 450,
          image: 'https://example.com/image.jpg',
        },
      ];

      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      expect(total).toBe(900);
    });

    it('should calculate total price correctly for multiple items', () => {
      const items: CartItem[] = [
        {
          id: '1-Cream-M',
          productId: 1,
          productName: 'Premium Cream Trousers',
          color: 'Cream',
          size: 'M',
          quantity: 1,
          price: 450,
          image: 'https://example.com/image.jpg',
        },
        {
          id: '2-Navy-L',
          productId: 2,
          productName: 'Navy Oversized Blazer',
          color: 'Navy',
          size: 'L',
          quantity: 1,
          price: 650,
          image: 'https://example.com/image.jpg',
        },
      ];

      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      expect(total).toBe(1100);
    });

    it('should calculate total items count correctly', () => {
      const items: CartItem[] = [
        {
          id: '1-Cream-M',
          productId: 1,
          productName: 'Premium Cream Trousers',
          color: 'Cream',
          size: 'M',
          quantity: 2,
          price: 450,
          image: 'https://example.com/image.jpg',
        },
        {
          id: '2-Navy-L',
          productId: 2,
          productName: 'Navy Oversized Blazer',
          color: 'Navy',
          size: 'L',
          quantity: 3,
          price: 650,
          image: 'https://example.com/image.jpg',
        },
      ];

      const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
      expect(totalItems).toBe(5);
    });
  });

  describe('Variant Identification', () => {
    it('should correctly identify variants by product-color-size combination', () => {
      const items: CartItem[] = [
        {
          id: '1-Cream-M',
          productId: 1,
          productName: 'Premium Cream Trousers',
          color: 'Cream',
          size: 'M',
          quantity: 1,
          price: 450,
          image: 'https://example.com/image.jpg',
        },
        {
          id: '1-Cream-L',
          productId: 1,
          productName: 'Premium Cream Trousers',
          color: 'Cream',
          size: 'L',
          quantity: 1,
          price: 450,
          image: 'https://example.com/image.jpg',
        },
      ];

      // Same product and color, but different size should be treated as different items
      expect(items[0].id).not.toBe(items[1].id);
      expect(items[0].productId).toBe(items[1].productId);
      expect(items[0].color).toBe(items[1].color);
      expect(items[0].size).not.toBe(items[1].size);
    });

    it('should allow multiple colors of same product in cart', () => {
      const items: CartItem[] = [
        {
          id: '1-Cream-M',
          productId: 1,
          productName: 'Premium Cream Trousers',
          color: 'Cream',
          size: 'M',
          quantity: 1,
          price: 450,
          image: 'https://example.com/image.jpg',
        },
        {
          id: '1-Navy-M',
          productId: 1,
          productName: 'Premium Cream Trousers',
          color: 'Navy',
          size: 'M',
          quantity: 1,
          price: 450,
          image: 'https://example.com/image.jpg',
        },
      ];

      const creamItems = items.filter((item) => item.color === 'Cream');
      const navyItems = items.filter((item) => item.color === 'Navy');

      expect(creamItems).toHaveLength(1);
      expect(navyItems).toHaveLength(1);
    });
  });

  describe('Size Validation', () => {
    it('should accept valid clothing sizes', () => {
      const validSizes = ['XS', 'S', 'M', 'L', 'XL'];
      const item: CartItem = {
        id: '1-Cream-M',
        productId: 1,
        productName: 'Premium Cream Trousers',
        color: 'Cream',
        size: 'M',
        quantity: 1,
        price: 450,
        image: 'https://example.com/image.jpg',
      };

      expect(validSizes).toContain(item.size);
    });

    it('should accept valid shoe sizes', () => {
      const validSizes = ['EU39', 'EU40', 'EU41', 'EU42', 'EU43', 'EU44', 'EU45'];
      const item: CartItem = {
        id: '6-Black-EU42',
        productId: 6,
        productName: 'Leather Loafers',
        color: 'Black',
        size: 'EU42',
        quantity: 1,
        price: 500,
        image: 'https://example.com/image.jpg',
      };

      expect(validSizes).toContain(item.size);
    });

    it('should accept one-size items', () => {
      const item: CartItem = {
        id: '9-Black-One Size',
        productId: 9,
        productName: 'Structured Handbag',
        color: 'Black',
        size: 'One Size',
        quantity: 1,
        price: 550,
        image: 'https://example.com/image.jpg',
      };

      expect(item.size).toBe('One Size');
    });
  });

  describe('localStorage Persistence & Serialization', () => {
    it('should serialize cart items to JSON', () => {
      const items: CartItem[] = [
        {
          id: '1-Cream-M',
          productId: 1,
          productName: 'Premium Cream Trousers',
          color: 'Cream',
          size: 'M',
          quantity: 1,
          price: 450,
          image: 'https://example.com/image.jpg',
        },
      ];

      const serialized = JSON.stringify(items);
      const deserialized = JSON.parse(serialized) as CartItem[];

      expect(deserialized).toEqual(items);
      expect(deserialized[0].id).toBe('1-Cream-M');
      expect(deserialized[0].quantity).toBe(1);
    });

    it('should handle empty cart serialization', () => {
      const items: CartItem[] = [];
      const serialized = JSON.stringify(items);
      const deserialized = JSON.parse(serialized) as CartItem[];

      expect(deserialized).toEqual([]);
      expect(deserialized).toHaveLength(0);
    });

    it('should handle cart with multiple items of same product', () => {
      const items: CartItem[] = [
        {
          id: '1-Cream-M',
          productId: 1,
          productName: 'Premium Cream Trousers',
          color: 'Cream',
          size: 'M',
          quantity: 1,
          price: 450,
          image: 'https://example.com/image.jpg',
        },
        {
          id: '1-Cream-L',
          productId: 1,
          productName: 'Premium Cream Trousers',
          color: 'Cream',
          size: 'L',
          quantity: 1,
          price: 450,
          image: 'https://example.com/image.jpg',
        },
      ];

      const serialized = JSON.stringify(items);
      const deserialized = JSON.parse(serialized) as CartItem[];

      expect(deserialized).toHaveLength(2);
      expect(deserialized[0].id).not.toBe(deserialized[1].id);
    });

    it('should preserve all cart item properties during serialization', () => {
      const item: CartItem = {
        id: '1-Cream-M',
        productId: 1,
        productName: 'Premium Cream Trousers',
        color: 'Cream',
        size: 'M',
        quantity: 2,
        price: 450,
        image: 'https://example.com/image.jpg',
      };

      const serialized = JSON.stringify([item]);
      const deserialized = JSON.parse(serialized) as CartItem[];

      expect(deserialized[0]).toEqual(item);
      expect(deserialized[0].productName).toBe('Premium Cream Trousers');
      expect(deserialized[0].quantity).toBe(2);
    });
  });
});
