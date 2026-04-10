import { useState, useEffect } from 'react';
import { PRODUCTS, Product } from '@shared/productData';
import { ImageGallery } from '@/components/ImageGallery';
import { ColorSwatches } from '@/components/ColorSwatches';
import { SizeSelector } from '@/components/SizeSelector';
import { CartDrawer } from '@/components/CartDrawer';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Heart, Minus, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '@/contexts/CartContext';

export default function AdvancedProductPage() {
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);
  const [quantity, setQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const { items: cartItems, addItem } = useCart();

  const product = PRODUCTS.find((p) => p.id === selectedProductId)!;
  const [selectedColor, setSelectedColor] = useState<string>(product.variants[0].color);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Update selected color and size when product changes
  useEffect(() => {
    setSelectedColor(product.variants[0].color);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
  }, [selectedProductId, product]);

  const selectedVariant = product.variants.find((v) => v.color === selectedColor);
  const images = selectedVariant?.images || product.variants[0].images;

  const handleAddToCart = () => {
    const cartItem = {
      id: `${product.id}-${selectedColor}-${selectedSize}`,
      productId: product.id,
      name: product.name,
      color: selectedColor,
      size: selectedSize,
      price: product.price,
      quantity,
      image: images[0],
    };

    addItem(cartItem);
    toast.success(`${product.name} added to cart!`);
    setQuantity(1);
    setCartOpen(true);
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(
      isWishlisted ? 'Removed from wishlist' : 'Added to wishlist'
    );
  };

  const handleCartClick = () => {
    setCartOpen(!cartOpen);
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container">
        {/* Product Selector */}
        <div className="mb-8">
          <label className="text-sm font-semibold mb-3 block">
            Select Product
          </label>
          <select
            value={selectedProductId}
            onChange={(e) => setSelectedProductId(Number(e.target.value))}
            className="w-full md:w-64 px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} - ${p.price}
              </option>
            ))}
          </select>
        </div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <ImageGallery images={images} productName={product.name} />
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Title and Price */}
            <div>
              <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
              <p className="text-2xl font-semibold text-primary">
                ${product.price}
              </p>
              <p className="text-muted-foreground mt-4">{product.description}</p>
            </div>

            {/* Color Selection */}
            <div className="space-y-3">
              <label className="text-sm font-semibold">Color</label>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((variant) => (
                  <button
                    key={variant.color}
                    onClick={() => setSelectedColor(variant.color)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all duration-200 ${
                      selectedColor === variant.color
                        ? 'border-primary bg-primary/10 scale-105'
                        : 'border-border hover:border-primary'
                    }`}
                    title={variant.color}
                  >
                    <div
                      className="w-6 h-6 rounded-full border border-border"
                      style={{ backgroundColor: variant.colorCode }}
                    />
                    <span className="text-sm font-medium">{variant.color}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <SizeSelector
              sizes={product.sizes}
              selectedSize={selectedSize}
              onSizeChange={setSelectedSize}
            />

            {/* Quantity Selector */}
            <div className="space-y-3">
              <label className="text-sm font-semibold">Quantity</label>
              <div className="flex items-center gap-4 w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 rounded-lg border border-border hover:bg-muted transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-lg font-semibold w-8 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 rounded-lg border border-border hover:bg-muted transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="flex-1 gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </Button>
              {cartItems.length > 0 && (
                <Button
                  onClick={handleCartClick}
                  variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Cart ({cartItems.length})
                </Button>
              )}
              <Button
                onClick={handleWishlist}
                variant={isWishlisted ? 'default' : 'outline'}
                size="lg"
                className="gap-2"
              >
                <Heart
                  className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`}
                />
              </Button>
            </div>

            {/* Product Info */}
            <div className="border-t border-border pt-6 space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Product Details</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>✓ Premium quality materials</li>
                  <li>✓ Handcrafted with precision</li>
                  <li>✓ Free shipping on orders over $500</li>
                  <li>✓ 30-day return policy</li>
                  <li>✓ Lifetime warranty on select items</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cart Drawer */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
