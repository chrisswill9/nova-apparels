import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { ProductColorSwatch } from '@/components/ProductColorSwatch';
import { getProductColors, type ColorVariant } from '@shared/productColorVariants';

interface TrouserProduct {
  id: number;
  name: string;
  slug: string;
  price: string;
  description: string;
  image: string;
}

const TAILORED_TROUSERS: TrouserProduct[] = [
  {
    id: 17,
    name: 'Aurelian Wide-Leg Trousers',
    slug: 'aurelian-wide-leg-trousers',
    price: '$520',
    description: 'Wide-leg luxury trousers with minimalist tailoring and elegant drape',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/aurelian-cream-trousers-jRrek3ae6x2CqUGuSxSjVD.webp',
  },
  {
    id: 18,
    name: 'Monarch Pleated Trousers',
    slug: 'monarch-pleated-trousers',
    price: '$540',
    description: 'Tailored pleated trousers with structured front pleats and luxury tailoring',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/monarch-ivory-trousers-AKENuzQYeGcsmV8Puw5Q5p.webp',
  },
  {
    id: 19,
    name: 'Valen Flow Trousers',
    slug: 'valen-flow-trousers',
    price: '$510',
    description: 'Ultra-fluid wide-leg trousers with dramatic drape and modern luxury styling',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/valen-cream-trousers-bubYQuNg7pEGqCYW5FBQo4.webp',
  },
];

export function SignatureTailoredTrousers() {
  const [selectedImages, setSelectedImages] = useState<Record<number, string>>({});

  const handleColorChange = (productId: number, newImage: string) => {
    setSelectedImages((prev) => ({
      ...prev,
      [productId]: newImage,
    }));
  };

  const getDisplayImage = (product: TrouserProduct) => {
    return selectedImages[product.id] || product.image;
  };

  return (
    <div className="py-16 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="mb-12">
          <h3 className="text-3xl md:text-4xl font-bold mb-3">Signature Tailored Trousers</h3>
          <p className="text-muted-foreground max-w-2xl">
            Discover our curated collection of premium wide-leg trousers, crafted with precision tailoring and luxury minimalist design. Each piece embodies sophisticated elegance and modern silhouettes.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TAILORED_TROUSERS.map((product) => {
            const colors = getProductColors(product.id);
            const displayImage = getDisplayImage(product);

            return (
              <div key={product.id} className="group">
                {/* Product Image Container */}
                <div className="relative mb-6 overflow-hidden rounded-lg bg-card aspect-[3/4] flex items-center justify-center">
                  <img
                    src={displayImage}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
                </div>

                {/* Product Info */}
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold mb-1">{product.name}</h4>
                    <p className="text-sm text-muted-foreground">{product.description}</p>
                  </div>

                  {/* Price */}
                  <div className="text-xl font-bold">{product.price}</div>

                  {/* Color Swatches */}
                  {colors.length > 0 && (
                    <div className="flex items-center gap-2">
                      {colors.map((color: ColorVariant) => (
                        <button
                          key={color.name}
                          onClick={() => handleColorChange(product.id, color.image)}
                          className="group/swatch relative"
                          title={color.name}
                        >
                          <div
                            className={`w-7 h-7 rounded-full border-2 transition-all duration-300 ${
                              displayImage === color.image
                                ? 'border-foreground ring-2 ring-foreground ring-offset-2'
                                : 'border-border hover:border-foreground'
                            }`}
                            style={{ backgroundColor: color.hex }}
                          />
                          <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs whitespace-nowrap bg-foreground text-background px-2 py-1 rounded opacity-0 group-hover/swatch:opacity-100 transition-opacity duration-200 pointer-events-none">
                            {color.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* View Product Button */}
                  <Button
                    className="w-full gap-2 bg-foreground text-background hover:bg-foreground/90"
                    onClick={() => {
                      // Navigate to product detail page
                      window.location.href = `/product/${product.slug}`;
                    }}
                  >
                    View Product
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
