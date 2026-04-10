import { useState } from 'react';
import { Heart, Share2, Truck, Shield, RotateCcw, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AdvancedSizeSelector } from '@/components/AdvancedSizeSelector';
import { OptimizedZoomImage } from '@/components/OptimizedZoomImage';
import { useCart } from '@/contexts/EnhancedCartContext';
import { toast } from 'sonner';
import { products, getProductById, getColorByName } from '@shared/ecommerceProducts';
import type { Product, ColorVariant } from '@shared/ecommerceProducts';

export default function OptimizedProductPage() {
  const { addItem } = useCart();
  const [selectedProductId, setSelectedProductId] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const product = getProductById(selectedProductId);

  if (!product) {
    return <div className="text-center py-20">Product not found</div>;
  }

  // Set default color on product change
  if (!selectedColor && product.colors.length > 0) {
    const defaultColor = product.colors.find((c) => c.name === product.defaultColor);
    if (defaultColor) {
      setSelectedColor(defaultColor.name);
    }
  }

  const currentColor = getColorByName(product, selectedColor);
  const isOneSize = product.sizes.some((s) => s.size === 'OneSize');
  const isSizeRequired = !isOneSize;
  const isAddToCartDisabled = !selectedColor || (isSizeRequired && !selectedSize);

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
    });

    // Reset form
    setQuantity(1);
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Product Gallery */}
          <div className="space-y-4">
            <div className="relative bg-accent/5 rounded-lg overflow-hidden aspect-square">
              {currentColor && currentColor.images.length > 0 ? (
                <OptimizedZoomImage
                  src={currentColor.images[0]}
                  alt={`${product.name} in ${selectedColor}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  No image available
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {currentColor && currentColor.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {currentColor.images.map((img, idx) => (
                  <button
                    key={idx}
                    className="aspect-square rounded-lg overflow-hidden border-2 border-border hover:border-primary transition-colors"
                  >
                    <img
                      src={img}
                      alt={`View ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <p className="text-sm font-semibold text-primary mb-2">LUXURY COLLECTION</p>
              <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
              <p className="text-2xl font-semibold text-foreground">${product.price}</p>
              <p className="text-muted-foreground mt-3">{product.description}</p>
            </div>

            {/* Color Selection */}
            <div className="space-y-3">
              <label className="text-sm font-semibold">Color</label>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all duration-200 ${
                      selectedColor === color.name
                        ? 'border-primary bg-primary/10 scale-105'
                        : 'border-border hover:border-primary'
                    }`}
                    title={color.name}
                  >
                    <div
                      className="w-6 h-6 rounded-full border border-border"
                      style={{ backgroundColor: color.hexCode }}
                    />
                    <span className="text-sm font-medium">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection with Validation */}
            <div className="space-y-3">
              <AdvancedSizeSelector
                sizes={product.sizes}
                selectedSize={selectedSize}
                onSizeChange={(size) => {
                  setSelectedSize(size);
                  setSizeError(false);
                }}
                category={product.category}
              />

              {/* Size Error Message */}
              {sizeError && isSizeRequired && (
                <div className="flex gap-2 p-3 bg-destructive/10 border border-destructive rounded-lg">
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-destructive font-medium">
                    Please select a size before adding this item to your cart.
                  </p>
                </div>
              )}
            </div>

            {/* Material & Care */}
            {product.material && (
              <div className="space-y-2 p-4 bg-accent/5 rounded-lg border border-border">
                <p className="text-sm font-semibold">Material</p>
                <p className="text-sm text-muted-foreground">{product.material}</p>
                {product.care && product.care.length > 0 && (
                  <>
                    <p className="text-sm font-semibold mt-3">Care Instructions</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {product.care.map((instruction, idx) => (
                        <li key={idx}>• {instruction}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}

            {/* Quantity Selector */}
            <div className="space-y-3">
              <label className="text-sm font-semibold">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors font-semibold"
                >
                  −
                </button>
                <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors font-semibold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart & Wishlist */}
            <div className="flex gap-3">
              <Button
                onClick={handleAddToCart}
                disabled={isAddToCartDisabled}
                className="flex-1 h-12 text-base font-semibold"
              >
                Add to Cart
              </Button>
              <Button
                onClick={handleWishlist}
                variant="outline"
                className="px-6 h-12"
              >
                <Heart
                  className={`w-5 h-5 ${isWishlisted ? 'fill-current text-destructive' : ''}`}
                />
              </Button>
              <Button variant="outline" className="px-6 h-12">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
              <div className="flex gap-3">
                <Truck className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Free Shipping</p>
                  <p className="text-xs text-muted-foreground">On orders over $100</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Shield className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Secure Payment</p>
                  <p className="text-xs text-muted-foreground">SSL encrypted</p>
                </div>
              </div>
              <div className="flex gap-3">
                <RotateCcw className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Easy Returns</p>
                  <p className="text-xs text-muted-foreground">30-day guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
