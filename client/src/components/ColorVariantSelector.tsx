import React from 'react';
import type { ColorVariant } from '@shared/ecommerceProducts';

interface ColorVariantSelectorProps {
  colors: ColorVariant[];
  selectedColor: string;
  onColorChange: (colorName: string) => void;
}

/**
 * ColorVariantSelector Component
 * 
 * Displays color swatches for product variants with:
 * - Visual color preview with hex codes
 * - Clear selection indicator
 * - Tooltip showing color name
 * - Mobile-friendly touch targets
 * - Smooth transitions between selections
 */
export function ColorVariantSelector({
  colors,
  selectedColor,
  onColorChange,
}: ColorVariantSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold mb-3">
          Color: <span className="text-primary">{selectedColor}</span>
        </label>
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <button
              key={color.name}
              onClick={() => onColorChange(color.name)}
              className={`
                relative group
                w-14 h-14 rounded-lg
                border-2 transition-all duration-200
                hover:scale-110 hover:shadow-lg
                focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                ${
                  selectedColor === color.name
                    ? 'border-primary shadow-lg scale-110'
                    : 'border-border hover:border-primary/50'
                }
              `}
              style={{
                backgroundColor: color.hexCode,
              }}
              title={color.name}
              aria-label={`Select ${color.name} color`}
              aria-pressed={selectedColor === color.name}
            >
              {/* Selection indicator */}
              {selectedColor === color.name && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full shadow-lg" />
                </div>
              )}

              {/* Tooltip on hover */}
              <div
                className={`
                  absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2
                  px-2 py-1 bg-foreground text-background text-xs font-medium
                  rounded whitespace-nowrap pointer-events-none
                  transition-opacity duration-200
                  ${selectedColor === color.name ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
                `}
              >
                {color.name}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-2 border-l-transparent border-r-transparent border-t-foreground" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Color info section */}
      {selectedColor && (
        <div className="mt-4 p-3 bg-accent/10 rounded-lg border border-accent/20">
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold">Selected Color:</span> {selectedColor}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            <span className="font-semibold">Hex Code:</span>{' '}
            <code className="bg-background px-2 py-1 rounded text-foreground">
              {colors.find((c) => c.name === selectedColor)?.hexCode || ''}
            </code>
          </p>
        </div>
      )}
    </div>
  );
}
