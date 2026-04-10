import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { SizeOption } from '@shared/ecommerceProducts';

interface AdvancedSizeSelectorProps {
  sizes: SizeOption[];
  selectedSize: string | null;
  onSizeChange: (size: string) => void;
  category: 'clothing' | 'footwear' | 'accessories';
}

const sizeGuides = {
  clothing: {
    title: 'Clothing Size Guide',
    description: 'Find your perfect fit',
    measurements: [
      { size: 'XS', chest: '32-34"', waist: '24-26"', length: '26"' },
      { size: 'S', chest: '34-36"', waist: '26-28"', length: '27"' },
      { size: 'M', chest: '38-40"', waist: '30-32"', length: '28"' },
      { size: 'L', chest: '42-44"', waist: '34-36"', length: '29"' },
      { size: 'XL', chest: '46-48"', waist: '38-40"', length: '30"' },
    ],
  },
  footwear: {
    title: 'Shoe Size Guide',
    description: 'European sizing',
    measurements: [
      { size: 'EU39', us: '6', cm: '24.5' },
      { size: 'EU40', us: '7', cm: '25' },
      { size: 'EU41', us: '8', cm: '25.5' },
      { size: 'EU42', us: '9', cm: '26' },
      { size: 'EU43', us: '10', cm: '26.5' },
      { size: 'EU44', us: '11', cm: '27' },
      { size: 'EU45', us: '12', cm: '27.5' },
    ],
  },
  accessories: {
    title: 'Accessories',
    description: 'One size fits all',
    measurements: [{ size: 'OneSize', fit: 'Universal' }],
  },
};

export function AdvancedSizeSelector({
  sizes,
  selectedSize,
  onSizeChange,
  category,
}: AdvancedSizeSelectorProps) {
  const [showGuide, setShowGuide] = useState(false);
  const guide = sizeGuides[category];
  const isOneSize = sizes.length === 1 && sizes[0].size === 'OneSize';

  if (isOneSize) {
    return (
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Size</label>
        <div className="text-sm text-muted-foreground">One Size Available</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-foreground">Size</label>
        <button
          onClick={() => setShowGuide(!showGuide)}
          className="text-xs text-primary hover:underline transition-colors"
        >
          {showGuide ? 'Hide' : 'Size Guide'}
        </button>
      </div>

      {/* Size Buttons Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
        {sizes.map((size) => (
          <button
            key={size.size}
            onClick={() => onSizeChange(size.size)}
            className={`py-2 px-3 rounded-lg border-2 font-medium text-sm transition-all duration-200 ${
              selectedSize === size.size
                ? 'border-primary bg-primary text-primary-foreground shadow-lg scale-105'
                : 'border-border bg-background hover:border-primary text-foreground hover:scale-105'
            }`}
            title={size.label}
          >
            {size.size}
          </button>
        ))}
      </div>

      {/* Size Guide Dropdown */}
      {showGuide && (
        <div className="mt-4 p-4 bg-accent/10 rounded-lg border border-border">
          <h3 className="font-semibold text-sm mb-3">{guide.title}</h3>
          <p className="text-xs text-muted-foreground mb-3">{guide.description}</p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  {category === 'clothing' && (
                    <>
                      <th className="text-left py-2 px-2">Size</th>
                      <th className="text-left py-2 px-2">Chest</th>
                      <th className="text-left py-2 px-2">Waist</th>
                      <th className="text-left py-2 px-2">Length</th>
                    </>
                  )}
                  {category === 'footwear' && (
                    <>
                      <th className="text-left py-2 px-2">EU</th>
                      <th className="text-left py-2 px-2">US</th>
                      <th className="text-left py-2 px-2">CM</th>
                    </>
                  )}
                  {category === 'accessories' && (
                    <>
                      <th className="text-left py-2 px-2">Size</th>
                      <th className="text-left py-2 px-2">Fit</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {guide.measurements.map((measurement: any, idx) => (
                  <tr key={idx} className="border-b border-border/50">
                    {category === 'clothing' && (
                      <>
                        <td className="py-2 px-2 font-medium">{measurement.size}</td>
                        <td className="py-2 px-2">{measurement.chest}</td>
                        <td className="py-2 px-2">{measurement.waist}</td>
                        <td className="py-2 px-2">{measurement.length}</td>
                      </>
                    )}
                    {category === 'footwear' && (
                      <>
                        <td className="py-2 px-2 font-medium">{measurement.size}</td>
                        <td className="py-2 px-2">{measurement.us}</td>
                        <td className="py-2 px-2">{measurement.cm}</td>
                      </>
                    )}
                    {category === 'accessories' && (
                      <>
                        <td className="py-2 px-2 font-medium">{measurement.size}</td>
                        <td className="py-2 px-2">{measurement.fit}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
