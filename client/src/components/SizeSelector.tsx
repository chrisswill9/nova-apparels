interface SizeSelectorProps {
  sizes: string[];
  selectedSize: string | null;
  onSizeChange: (size: string) => void;
  label?: string;
}

export function SizeSelector({ 
  sizes, 
  selectedSize, 
  onSizeChange,
  label = 'Size'
}: SizeSelectorProps) {
  // Check if this is a one-size product
  const isOneSize = sizes.length === 1 && sizes[0] === 'One Size';

  if (isOneSize) {
    return (
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">{label}</label>
        <div className="text-sm text-muted-foreground">One Size Available</div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-foreground">{label}</label>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onSizeChange(size)}
            className={`py-2 px-3 rounded-lg border-2 font-medium text-sm transition-all duration-200 ${
              selectedSize === size
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-background hover:border-primary text-foreground'
            }`}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
