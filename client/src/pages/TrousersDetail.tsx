import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Heart, ShoppingCart } from 'lucide-react';
import { getProductColors, type ColorVariant } from '@shared/productColorVariants';
import { useCart } from '@/contexts/EnhancedCartContext';
import { toast } from 'sonner';

interface TrouserProduct {
  id: number;
  name: string;
  slug: string;
  price: string;
  priceNum: number;
  description: string;
  fullDescription: string;
  image: string;
  colors: ColorVariant[];
}

const TROUSERS_DATA: Record<string, TrouserProduct> = {
  'aurelian-wide-leg-trousers': {
    id: 17,
    name: 'Aurelian Wide-Leg Trousers',
    slug: 'aurelian-wide-leg-trousers',
    price: '$520',
    priceNum: 520,
    description: 'Wide-leg luxury trousers with minimalist tailoring and elegant drape',
    fullDescription: `Experience the epitome of modern luxury with the Aurelian Wide-Leg Trousers. Crafted from premium fabrics with meticulous attention to detail, these trousers feature a sophisticated wide-leg silhouette that embodies contemporary elegance.

Key Features:
• Relaxed wide-leg cut for contemporary styling
• High waist tailoring for flattering proportions
• Minimalist design with elegant drape
• Premium fabric with subtle texture
• Precision stitching throughout
• Available in three luxury colorways

Perfect for the discerning individual who appreciates understated luxury and modern design. These trousers transition seamlessly from day to evening wear.`,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/aurelian-cream-trousers-jRrek3ae6x2CqUGuSxSjVD.webp',
    colors: [],
  },
  'monarch-pleated-trousers': {
    id: 18,
    name: 'Monarch Pleated Trousers',
    slug: 'monarch-pleated-trousers',
    price: '$540',
    priceNum: 540,
    description: 'Tailored pleated trousers with structured front pleats and luxury tailoring',
    fullDescription: `The Monarch Pleated Trousers represent the pinnacle of tailored elegance. Featuring expertly executed front pleats and a structured waistband, these trousers showcase traditional craftsmanship combined with modern sensibilities.

Key Features:
• Double pleated front for sophisticated structure
• Structured waistband for perfect fit
• Wide-leg cut with elegant proportions
• Premium tailored construction
• Subtle sheen finish on select colorways
• Versatile styling for formal and smart-casual occasions

Ideal for those who value classic tailoring with a contemporary edge. These trousers elevate any wardrobe with their refined presence.`,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/monarch-ivory-trousers-AKENuzQYeGcsmV8Puw5Q5p.webp',
    colors: [],
  },
  'valen-flow-trousers': {
    id: 19,
    name: 'Valen Flow Trousers',
    slug: 'valen-flow-trousers',
    price: '$510',
    priceNum: 510,
    description: 'Ultra-fluid wide-leg trousers with dramatic drape and modern luxury styling',
    fullDescription: `Introducing the Valen Flow Trousers—where fluidity meets luxury. These ultra-fluid wide-leg trousers feature a dramatic drape and relaxed waistline, creating an effortlessly sophisticated silhouette that captures modern luxury aesthetics.

Key Features:
• Ultra-fluid fabric with natural drape
• Flowing wide-leg silhouette
• Relaxed waistline for comfort
• Premium lightweight fabric
• Dramatic movement and elegance
• Perfect for editorial and everyday styling

The Valen Flow Trousers are perfect for those seeking to make a statement with understated luxury. The flowing silhouette creates an air of sophistication and modernity.`,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/valen-cream-trousers-bubYQuNg7pEGqCYW5FBQo4.webp',
    colors: [],
  },
};

export default function TrousersDetail() {
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState<ColorVariant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedSize, setSelectedSize] = useState('M');

  // Get the slug from URL
  const slug = window.location.pathname.split('/').pop() || '';
  const product = TROUSERS_DATA[slug];

  if (!product) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <Button onClick={() => window.location.href = '/'}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const colors = getProductColors(product.id);
  const displayImage = selectedColor?.image || product.image;

    const handleAddToCart = () => {
    if (!selectedColor) {
      toast.error('Please select a color');
      return;
    }

    addItem({
      productId: product.id,
      productName: product.name,
      price: product.priceNum,
      quantity,
      image: displayImage,
      color: selectedColor.name,
      size: selectedSize,
    });

    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between h-20">
          <h1 className="text-2xl font-bold tracking-tight">NOVA APPARELS</h1>
          <Button variant="ghost" onClick={() => window.location.href = '/'}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </nav>

      {/* Product Detail */}
      <div className="pt-32 pb-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="flex items-center justify-center">
              <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden bg-card">
                <img
                  src={displayImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="absolute top-4 right-4 p-3 bg-background/80 rounded-full hover:bg-background transition-colors"
                >
                  <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
                <p className="text-2xl font-bold text-primary mb-4">{product.price}</p>
                <p className="text-lg text-muted-foreground">{product.description}</p>
              </div>

              {/* Color Selection */}
              {colors.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Select Color</h3>
                  <div className="flex items-center gap-4">
                    {colors.map((color: ColorVariant) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`group relative flex flex-col items-center gap-2 ${
                          selectedColor?.name === color.name ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                        } transition-opacity`}
                      >
                        <div
                          className={`w-12 h-12 rounded-full border-2 transition-all ${
                            selectedColor?.name === color.name
                              ? 'border-foreground ring-2 ring-foreground ring-offset-2'
                              : 'border-border hover:border-foreground'
                          }`}
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className="text-xs font-medium text-center">{color.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Size</h3>
                <div className="flex items-center gap-3">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded transition-all ${
                        selectedSize === size
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border hover:border-foreground'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Quantity</h3>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 border border-border rounded hover:bg-card transition-colors"
                  >
                    −
                  </button>
                  <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 border border-border rounded hover:bg-card transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <Button
                size="lg"
                className="w-full gap-2 bg-foreground text-background hover:bg-foreground/90 py-6 text-lg"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </Button>

              {/* Product Description */}
              <div className="border-t border-border pt-8">
                <h3 className="text-lg font-semibold mb-4">About This Product</h3>
                <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                  {product.fullDescription}
                </p>
              </div>

              {/* Shipping Info */}
              <div className="bg-card p-6 rounded-lg space-y-3">
                <h3 className="font-semibold">Shipping & Returns</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Free shipping on orders over $500</li>
                  <li>• 30-day return policy</li>
                  <li>• Premium packaging included</li>
                  <li>• Secure checkout</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
