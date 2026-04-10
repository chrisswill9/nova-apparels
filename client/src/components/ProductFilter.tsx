import { useState, useEffect } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface FilterOptions {
  colors: string[];
  sizes: string[];
  priceRange: [number, number];
  materials: string[];
}

interface ProductFilterProps {
  onFilterChange: (filters: FilterOptions) => void;
  availableColors: string[];
  availableSizes: string[];
  availableMaterials: string[];
  maxPrice: number;
}

export function ProductFilter({
  onFilterChange,
  availableColors,
  availableSizes,
  availableMaterials,
  maxPrice,
}: ProductFilterProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    colors: [],
    sizes: [],
    priceRange: [0, maxPrice],
    materials: [],
  });

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    colors: true,
    sizes: true,
    price: true,
    materials: true,
  });

  useEffect(() => {
    onFilterChange(filters);
  }, [filters]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const toggleColor = (color: string) => {
    setFilters((prev) => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter((c) => c !== color)
        : [...prev.colors, color],
    }));
  };

  const toggleSize = (size: string) => {
    setFilters((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const toggleMaterial = (material: string) => {
    setFilters((prev) => ({
      ...prev,
      materials: prev.materials.includes(material)
        ? prev.materials.filter((m) => m !== material)
        : [...prev.materials, material],
    }));
  };

  const handlePriceChange = (type: 'min' | 'max', value: number) => {
    setFilters((prev) => ({
      ...prev,
      priceRange:
        type === 'min'
          ? [Math.min(value, prev.priceRange[1]), prev.priceRange[1]]
          : [prev.priceRange[0], Math.max(value, prev.priceRange[0])],
    }));
  };

  const clearFilters = () => {
    setFilters({
      colors: [],
      sizes: [],
      priceRange: [0, maxPrice],
      materials: [],
    });
  };

  const activeFilterCount =
    filters.colors.length +
    filters.sizes.length +
    filters.materials.length +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < maxPrice ? 1 : 0);

  return (
    <div className="w-full max-w-xs bg-background border border-border rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Filters</h3>
        {activeFilterCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-xs text-primary hover:text-primary"
          >
            Clear All ({activeFilterCount})
          </Button>
        )}
      </div>

      {/* Color Filter */}
      {availableColors.length > 0 && (
        <div className="border-b border-border pb-6">
          <button
            onClick={() => toggleSection('colors')}
            className="w-full flex items-center justify-between mb-4 hover:text-primary transition-colors"
          >
            <span className="font-semibold text-foreground">Color</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expandedSections.colors ? 'rotate-180' : ''
              }`}
            />
          </button>
          {expandedSections.colors && (
            <div className="space-y-3">
              {availableColors.map((color) => (
                <label key={color} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.colors.includes(color)}
                    onChange={() => toggleColor(color)}
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm text-muted-foreground hover:text-foreground">
                    {color}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Size Filter */}
      {availableSizes.length > 0 && (
        <div className="border-b border-border pb-6">
          <button
            onClick={() => toggleSection('sizes')}
            className="w-full flex items-center justify-between mb-4 hover:text-primary transition-colors"
          >
            <span className="font-semibold text-foreground">Size</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expandedSections.sizes ? 'rotate-180' : ''
              }`}
            />
          </button>
          {expandedSections.sizes && (
            <div className="grid grid-cols-3 gap-2">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`py-2 px-3 rounded border text-sm font-medium transition-all ${
                    filters.sizes.includes(size)
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground hover:border-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Price Filter */}
      <div className="border-b border-border pb-6">
        <button
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between mb-4 hover:text-primary transition-colors"
        >
          <span className="font-semibold text-foreground">Price</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              expandedSections.price ? 'rotate-180' : ''
            }`}
          />
        </button>
        {expandedSections.price && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <label className="text-xs text-muted-foreground block mb-2">Min</label>
                <input
                  type="number"
                  min="0"
                  max={maxPrice}
                  value={filters.priceRange[0]}
                  onChange={(e) => handlePriceChange('min', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-border rounded text-sm"
                />
              </div>
              <span className="text-muted-foreground mt-6">-</span>
              <div className="flex-1">
                <label className="text-xs text-muted-foreground block mb-2">Max</label>
                <input
                  type="number"
                  min="0"
                  max={maxPrice}
                  value={filters.priceRange[1]}
                  onChange={(e) => handlePriceChange('max', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-border rounded text-sm"
                />
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              ${filters.priceRange[0]} - ${filters.priceRange[1]}
            </div>
          </div>
        )}
      </div>

      {/* Material Filter */}
      {availableMaterials.length > 0 && (
        <div>
          <button
            onClick={() => toggleSection('materials')}
            className="w-full flex items-center justify-between mb-4 hover:text-primary transition-colors"
          >
            <span className="font-semibold text-foreground">Material</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expandedSections.materials ? 'rotate-180' : ''
              }`}
            />
          </button>
          {expandedSections.materials && (
            <div className="space-y-3">
              {availableMaterials.map((material) => (
                <label key={material} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.materials.includes(material)}
                    onChange={() => toggleMaterial(material)}
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm text-muted-foreground hover:text-foreground">
                    {material}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
