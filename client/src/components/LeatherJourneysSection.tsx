import { Button } from '@/components/ui/button';
import { LuxuryImageZoom } from '@/components/LuxuryImageZoom';
import { ChevronRight } from 'lucide-react';

interface LeatherProduct {
  id: string;
  name: string;
  description: string;
  image: string;
  alt: string;
  route: string;
}

const leatherProducts: LeatherProduct[] = [
  {
    id: 'weekender',
    name: 'Weekender Bag',
    description: 'Crafted for timeless getaways',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/weekender-bag-luxury-4P6GYJfQ56c5m39gYQ2pBJ.webp',
    alt: 'Premium dark brown leather weekender bag with handles and strap, resting on coastal rocks near the ocean',
    route: '/products/weekender-bag'
  },
  {
    id: 'briefcase',
    name: 'Leather Briefcase',
    description: 'Style for business and beyond',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/leather-briefcase-professional-BrfvDJu3UxaxQR9oXuY4Xh.webp',
    alt: 'Elegant brown leather briefcase on wooden desk with books and pen, professional office setting',
    route: '/products/leather-briefcase'
  },
  {
    id: 'dopp-kit',
    name: 'Travel Dopp Kit',
    description: 'Necessities in elegant form',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/travel-dopp-kit-luxury-KGGSUXT2pbuUMYFZgrB9nL.webp',
    alt: 'Brown leather travel dopp kit open on white marble bathroom counter with organized grooming items',
    route: '/products/travel-dopp-kit'
  }
];

export function LeatherJourneysSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        {/* Section Title */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 tracking-tight">
            Discover Our Catalog of Leather Journeys
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collection of premium leather accessories, each crafted to accompany your most important moments.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {leatherProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col h-full"
            >
              {/* Product Image with Zoom */}
              <div className="mb-6 overflow-hidden rounded-lg bg-gradient-to-br from-background to-accent/5">
                <LuxuryImageZoom
                  src={product.image}
                  alt={product.alt}
                  className="w-full h-80 object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-1">
                  {product.description}
                </p>

                {/* View Product Button */}
                <Button
                  variant="outline"
                  className="w-full group/btn"
                  onClick={() => window.location.href = product.route}
                >
                  <span>View Product</span>
                  <ChevronRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
