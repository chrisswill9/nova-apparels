import { useState, useEffect } from 'react';
import { Heart, Share2, Truck, Shield, RotateCcw, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AdvancedSizeSelector } from '@/components/AdvancedSizeSelector';
import { ColorVariantSelector } from '@/components/ColorVariantSelector';
import { ProductImageGallery } from '@/components/ProductImageGallery';
import { useCart } from '@/contexts/EnhancedCartContext';
import { toast } from 'sonner';
import { products, getProductById, getColorByName } from '@shared/ecommerceProducts';
import type { Product, ColorVariant } from '@shared/ecommerceProducts';

/**
 * OptimizedProductPageV2
 * 
 * Refactored product page with true color variants:
 * - Single product page with multiple color options
 * - Images update when color changes (no page reload)
 * - Size selection with validation
 * - Cart integration with variant tracking
 * - Mobile-responsive design
 */
export default function OptimizedProductPageV2() {
  const { addItem } = useCart();
  const [selectedProductId, setSelectedProductId] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const product = getProductById(selectedProductId);

  // Initialize default color when product changes
  useEffect(() => {
    if (product && !selectedColor) {
      const defaultColor = product.colors.find((c) => c.name === product.defaultColor);
      if (defaultColor) {
        setSelectedColor(defaultColor.name);
      } else if (product.colors.length > 0) {
        setSelectedColor(product.colors[0].name);
      }
    }
  }, [product, selectedColor]);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-destructive" />
          <p className="text-lg font-semibold">Product not found</p>
        </div>
      </div>
    );
  }

  const currentColor = getColorByName(product, selectedColor);
  const isOneSize = product.sizes.some((s) => s.size === 'OneSize');
  const isSizeRequired = !isOneSize;
  const isAddToCartDisabled = !selectedColor || (isSizeRequired && !selectedSize);

  const handleColorChange = (colorName: string) => {
    setSelectedColor(colorName);
    setSizeError(false);
  };

  const handleAddToCart = () => {
    // Validate size selection
    if (isSizeRequired && !selectedSize) {
      setSizeError(true);
      toast.error('Please select a size before adding this item to your cart.');
      return;
    }

    setSizeError(false);

    const cartItem = {
      productId: product.id,
      productName: product.name,
      color: selectedColor,
      size: selectedSize || 'One Size',
      quantity,
      price: product.price,
      image: currentColor?.images[0] || '',
    };

    addItem(cartItem);

    toast.success(`${product.name} added to cart!`, {
      description: `${selectedColor} | Size: ${selectedSize || 'One Size'} | Qty: ${quantity}`,
      duration: 3000,
    });

    // Reset form
    setQuantity(1);
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist', {
      duration: 2000,
    });
  };

  const handleProductChange = (newProductId: number) => {
    setSelectedProductId(newProductId);
    setSelectedColor('');
    setSelectedSize('');
    setSizeError(false);
    setQuantity(1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Product Selector */}
      <div className="bg-accent/5 border-b border-border sticky top-0 z-40">
        <div className="container py-4">
          <label className="text-sm font-semibold">Select Product:</label>
          <select
            value={selectedProductId}
            onChange={(e) => handleProductChange(Number(e.target.value))}
            className="mt-2 w-full sm:w-64 px-4 py-2 border border-border rounded-lg bg-background text-foreground"
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} - ${p.price}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Image Gallery with Color Variants */}
          <div className="space-y-6">
            {/* Product Image Gallery */}
            {currentColor && (
              <ProductImageGallery
                images={currentColor.images}
                productName={product.name}
                colorName={selectedColor}
              />
            )}

            {/* Color Variant Selector */}
            <ColorVariantSelector
              colors={product.colors}
              selectedColor={selectedColor}
              onColorChange={handleColorChange}
            />

            {/* Product Features */}
            {product.features && product.features.length > 0 && (
              <div className="bg-accent/5 p-6 rounded-lg border border-accent/20">
                <h3 className="font-semibold mb-4">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-primary font-bold">✓</span>
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: Product Details & Add to Cart */}
          <div className="space-y-8">
            {/* Product Header */}
            <div>
              <p className="text-sm font-semibold text-primary mb-2 tracking-widest">
                {product.category.toUpperCase()}
              </p>
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
              <p className="text-3xl font-bold text-primary mb-6">${product.price}</p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Size Selector */}
            {isSizeRequired && (
              <div>
                <AdvancedSizeSelector
                  sizes={product.sizes}
                  selectedSize={selectedSize || null}
                  onSizeChange={setSelectedSize}
                  category={product.category}
                />
                {sizeError && (
                  <p className="text-destructive text-sm mt-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    Please select a size before adding to cart
                  </p>
                )}
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <label className="block text-sm font-semibold mb-3">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
                >
                  −
                </button>
                <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart & Wishlist Buttons */}
            <div className="space-y-3">
              <Button
                size="lg"
                className="w-full"
                onClick={handleAddToCart}
                disabled={isAddToCartDisabled}
              >
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full"
                onClick={handleWishlist}
              >
                <Heart
                  className={`w-5 h-5 mr-2 ${isWishlisted ? 'fill-current' : ''}`}
                />
                {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </Button>
            </div>

            {/* Product Info Sections */}
            <div className="space-y-4 pt-6 border-t border-border">
              {/* Material */}
              {product.material && (
                <div className="flex items-start gap-4">
                  <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-sm">Material</p>
                    <p className="text-sm text-muted-foreground">{product.material}</p>
                  </div>
                </div>
              )}

              {/* Care Instructions */}
              {product.care && product.care.length > 0 && (
                <div className="flex items-start gap-4">
                  <RotateCcw className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-sm">Care Instructions</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {product.care.map((instruction, idx) => (
                        <li key={idx}>• {instruction}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Shipping */}
              <div className="flex items-start gap-4">
                <Truck className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-sm">Free Shipping</p>
                  <p className="text-sm text-muted-foreground">On orders over $100</p>
                </div>
              </div>

              {/* Share */}
              <button className="flex items-center gap-2 text-primary hover:underline mt-4">
                <Share2 className="w-4 h-4" />
                <span className="text-sm font-semibold">Share Product</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
