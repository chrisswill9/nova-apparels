import { useState } from 'react';
import { ColorVariant } from '@shared/productColorVariants';

interface ProductColorSwatchProps {
  colors: ColorVariant[];
  onColorSelect: (color: ColorVariant) => void;
  defaultColor?: ColorVariant;
}

export function ProductColorSwatch({
  colors,
  onColorSelect,
  defaultColor,
}: ProductColorSwatchProps) {
  const [selectedColor, setSelectedColor] = useState<ColorVariant>(
    defaultColor || colors[0]
  );

  const handleColorClick = (color: ColorVariant) => {
    setSelectedColor(color);
    onColorSelect(color);
  };

  if (!colors || colors.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {/* Color Swatches */}
      <div className="flex items-center gap-3 flex-wrap">
        {colors.map((color, index) => (
          <button
            key={index}
            onClick={() => handleColorClick(color)}
            className={`relative w-10 h-10 rounded-full transition-all duration-200 ${
              selectedColor.name === color.name
                ? 'ring-2 ring-primary ring-offset-2'
                : 'hover:ring-1 hover:ring-muted-foreground'
            }`}
            style={{ backgroundColor: color.hex }}
            title={color.name}
            aria-label={`Select ${color.name} color`}
          >
            {/* Subtle border for light colors */}
            {['#FFFFFF', '#F5F5DC', '#E0D5C7', '#D4C5B0', '#D2B48C'].includes(
              color.hex
            ) && (
              <div className="absolute inset-0 rounded-full border border-border/30" />
            )}
          </button>
        ))}
      </div>

      {/* Color Info */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">
            {selectedColor.name}
          </p>
          <p className="text-xs text-muted-foreground">
            Available in {colors.length} {colors.length === 1 ? 'color' : 'colors'}
          </p>
        </div>
      </div>
    </div>
  );
}
