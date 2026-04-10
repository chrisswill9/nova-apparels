import { useState } from 'react';
import { useRoute, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Heart, ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';
import { LuxuryImageZoom } from '@/components/LuxuryImageZoom';
import { useCart } from '@/contexts/EnhancedCartContext';
import { toast } from 'sonner';

interface LeatherProductData {
  id: string;
  name: string;
  price: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  alt: string;
  features: string[];
  material: string;
  dimensions?: string;
  weight?: string;
  careInstructions: string[];
}

const leatherProductsData: Record<string, LeatherProductData> = {
  'weekender-bag': {
    id: 'weekender',
    name: 'Weekender Bag',
    price: '$895',
    description: 'Crafted for timeless getaways',
    longDescription: 'Our signature Weekender Bag is meticulously crafted from premium cognac leather with structured design. This weekender bag epitomizes sophisticated business travel with large capacity, detachable strap, and architectural tailoring that makes it the perfect companion for the discerning traveler.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/weekender-bag-luxury-4P6GYJfQ56c5m39gYQ2pBJ.webp',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/weekender-bag-luxury-4P6GYJfQ56c5m39gYQ2pBJ.webp',
    ],
    alt: 'Premium dark brown leather weekender bag with handles and strap, resting on coastal rocks near the ocean',
    features: [
      'Premium cognac leather with visible grain texture',
      'Large travel capacity with organized compartments',
      'Detachable shoulder strap for versatility',
      'Reinforced handles for durability',
      'Interior zippered pockets for valuables',
      'Architectural tailoring and precision stitching',
    ],
    material: 'Premium Cognac Leather',
    dimensions: '20" W x 12" H x 10" D',
    weight: '3.5 lbs',
    careInstructions: [
      'Clean with soft, dry cloth',
      'Condition leather every 6-12 months',
      'Store in cool, dry place away from direct sunlight',
      'Avoid excessive moisture and heat',
    ],
  },
  'leather-briefcase': {
    id: 'briefcase',
    name: 'Leather Briefcase',
    price: '$750',
    description: 'Style for business and beyond',
    longDescription: 'Elevate your professional presence with our Leather Briefcase. Crafted from premium leather with meticulous attention to detail, this briefcase combines sophisticated design with practical functionality. Perfect for the modern executive who demands both style and substance.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/leather-briefcase-professional-BrfvDJu3UxaxQR9oXuY4Xh.webp',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/leather-briefcase-professional-BrfvDJu3UxaxQR9oXuY4Xh.webp',
    ],
    alt: 'Elegant brown leather briefcase on wooden desk with books and pen, professional office setting',
    features: [
      'Premium leather construction',
      'Laptop compartment (fits up to 15" laptops)',
      'Multiple organizational pockets',
      'Adjustable shoulder strap',
      'Brass hardware and quality zippers',
      'Professional aesthetic with modern functionality',
    ],
    material: 'Premium Brown Leather',
    dimensions: '18" W x 13" H x 5" D',
    weight: '2.8 lbs',
    careInstructions: [
      'Wipe clean with soft cloth',
      'Apply leather conditioner monthly',
      'Keep away from heat sources',
      'Store in protective dust bag when not in use',
    ],
  },
  'travel-dopp-kit': {
    id: 'dopp-kit',
    name: 'Travel Dopp Kit',
    price: '$325',
    description: 'Necessities in elegant form',
    longDescription: 'Organize your grooming essentials in style with our Travel Dopp Kit. Handcrafted from premium leather, this compact yet spacious kit keeps your toiletries organized and protected during travel. The perfect accessory for the man who refuses to compromise on quality.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/travel-dopp-kit-luxury-KGGSUXT2pbuUMYFZgrB9nL.webp',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/travel-dopp-kit-luxury-KGGSUXT2pbuUMYFZgrB9nL.webp',
    ],
    alt: 'Brown leather travel dopp kit open on white marble bathroom counter with organized grooming items',
    features: [
      'Premium leather exterior',
      'Waterproof interior lining',
      'Multiple compartments for organization',
      'Compact yet spacious design',
      'Durable metal zipper',
      'Ideal for travel and daily use',
    ],
    material: 'Premium Brown Leather with Waterproof Lining',
    dimensions: '10" W x 6" H x 4" D',
    weight: '0.8 lbs',
    careInstructions: [
      'Wipe exterior with soft cloth',
      'Air dry after use',
      'Store in cool, dry location',
      'Condition leather quarterly',
    ],
  },
};

export default function LeatherProductDetail() {
  const [, params] = useRoute('/products/:slug');
  const [, navigate] = useLocation();
  const slug = params?.slug as string;
  const product = leatherProductsData[slug];
  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-2xl font-bold mb-4">Product not found</p>
          <Button onClick={() => navigate('/')}>Return to Home</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      productId: 999, // Leather products use fixed IDs
      productName: product.name,
      price: parseFloat(product.price.replace('$', '')),
      size: selectedSize || 'One Size',
      color: 'Brown',
      quantity,
      image: product.image,
    });
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-40">
        <div className="container flex items-center justify-between h-16">
          <a href="/" className="text-2xl font-bold tracking-tight">NOVA APPARELS</a>
          <div className="flex items-center gap-4">
            <a href="/" className="text-sm hover:text-primary transition-colors">Home</a>
            <a href="/#leather-journeys" className="text-sm hover:text-primary transition-colors">Collections</a>
          </div>
        </div>
      </nav>

      {/* Product Section */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative h-96 md:h-[600px] bg-muted rounded-lg overflow-hidden">
                <LuxuryImageZoom
                  src={product.images[currentImageIndex]}
                  alt={product.alt}
                  className="w-full h-full object-cover"
                />
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 p-2 rounded-full hover:bg-background transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev + 1) % product.images.length)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 p-2 rounded-full hover:bg-background transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-2">{product.name}</h1>
                <p className="text-2xl font-semibold text-primary mb-4">{product.price}</p>
                <p className="text-lg text-muted-foreground">{product.longDescription}</p>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-primary font-bold mt-1">✓</span>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Product Details */}
              <div className="space-y-3 p-4 bg-accent/5 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Material</p>
                  <p className="font-semibold">{product.material}</p>
                </div>
                {product.dimensions && (
                  <div>
                    <p className="text-sm text-muted-foreground">Dimensions</p>
                    <p className="font-semibold">{product.dimensions}</p>
                  </div>
                )}
                {product.weight && (
                  <div>
                    <p className="text-sm text-muted-foreground">Weight</p>
                    <p className="font-semibold">{product.weight}</p>
                  </div>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <label className="text-sm font-semibold">Quantity:</label>
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 hover:bg-accent transition-colors"
                  >
                    −
                  </button>
                  <span className="px-4 py-2 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 hover:bg-accent transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="flex-1 gap-2"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current text-primary' : ''}`} />
                </Button>
              </div>

              {/* Care Instructions */}
              <div className="border-t border-border pt-8">
                <h3 className="text-lg font-semibold mb-4">Care Instructions</h3>
                <ul className="space-y-2">
                  {product.careInstructions.map((instruction, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-accent/5 py-12">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2026 NOVA APPARELS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
