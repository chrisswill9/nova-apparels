import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart, ChevronDown } from 'lucide-react';
import { COLLECTIONS, COLLECTION_NAMES, PRODUCTS, getProductsByCollection, formatPrice } from '@shared/products';

export default function Collections() {
  const [selectedCollection, setSelectedCollection] = useState<string>(COLLECTIONS.WIDE_TROUSERS);
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 150000]);

  const collectionProducts = getProductsByCollection(selectedCollection);

  const filteredProducts = collectionProducts.filter((p) => {
    const sizeMatch = selectedSizes.length === 0 || p.sizes.some(s => selectedSizes.includes(s));
    const priceMatch = p.price >= priceRange[0] && p.price <= priceRange[1];
    return sizeMatch && priceMatch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const toggleSize = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-40">
        <div className="container flex items-center justify-between h-16">
          <a href="/" className="text-2xl font-bold">NOVA APPARELS</a>
          <div className="flex items-center gap-4">
            <a href="/" className="text-sm hover:text-primary">Home</a>
            <a href="#" className="text-sm hover:text-primary">Contact</a>
          </div>
        </div>
      </nav>

      <div className="container py-12">
        {/* Collection Tabs */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-8">Collections</h1>
          <div className="flex gap-2 overflow-x-auto pb-4">
            {Object.values(COLLECTIONS).map((slug) => (
              <button
                key={slug}
                onClick={() => setSelectedCollection(slug)}
                className={`px-6 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCollection === slug
                    ? 'bg-primary text-background'
                    : 'border border-border hover:border-primary'
                }`}
              >
                {COLLECTION_NAMES[slug]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
            <div className="space-y-6 sticky top-24">
              <div>
                <h3 className="font-semibold mb-4">Sort By</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded bg-background"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Price Range</h3>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="150000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <p className="text-sm text-muted-foreground">
                    ${(priceRange[0] / 100).toFixed(0)} - ${(priceRange[1] / 100).toFixed(0)}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Sizes</h3>
                <div className="space-y-2">
                  {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                    <label key={size} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedSizes.includes(size)}
                        onChange={() => toggleSize(size)}
                        className="rounded"
                      />
                      <span className="text-sm">{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setSelectedSizes([]);
                  setPriceRange([0, 150000]);
                  setSortBy('newest');
                }}
              >
                Clear Filters
              </Button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                Showing {sortedProducts.length} products
              </p>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center gap-2 text-sm"
              >
                Filters <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {sortedProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No products match your filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <a
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="group"
                  >
                    <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition-all">
                      <div className="relative h-80 overflow-hidden bg-muted">
                        <img
                          src={product.thumbnail}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            alert('Added to wishlist!');
                          }}
                          className="absolute top-4 right-4 p-2 bg-background/80 rounded-full hover:bg-background transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Heart className="w-5 h-5" />
                        </button>
                        {product.isNew && (
                          <div className="absolute top-4 left-4 bg-primary text-background px-3 py-1 rounded-full text-xs font-semibold">
                            NEW
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                          {product.name}
                        </h3>
                        <div className="flex justify-between items-center">
                          <p className="text-primary font-semibold">{formatPrice(product.price)}</p>
                          <div className="text-xs text-muted-foreground">
                            {product.rating} ⭐
                          </div>
                        </div>
                      </div>
                    </Card>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
