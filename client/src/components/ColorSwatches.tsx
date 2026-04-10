import { ColorVariant } from '@shared/productVariants';

interface ColorSwatchesProps {
  colors: ColorVariant[];
  selectedColor: ColorVariant | null;
  onColorChange: (color: ColorVariant) => void;
}

export function ColorSwatches({ colors, selectedColor, onColorChange }: ColorSwatchesProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-foreground">Color</label>
      <div className="flex flex-wrap gap-3">
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => onColorChange(color)}
            className={`group relative flex flex-col items-center gap-2 transition-all duration-200 ${
              selectedColor?.name === color.name ? 'scale-110' : 'hover:scale-105'
            }`}
            title={color.name}
          >
            {/* Color swatch */}
            <div
              className={`w-12 h-12 rounded-full border-2 transition-all duration-200 shadow-md hover:shadow-lg ${
                selectedColor?.name === color.name
                  ? 'border-primary ring-2 ring-primary ring-offset-2'
                  : 'border-border hover:border-primary'
              }`}
              style={{ backgroundColor: color.hex }}
            />
            {/* Color name tooltip */}
            <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
              {color.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
