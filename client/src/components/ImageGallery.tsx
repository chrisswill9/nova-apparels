import { useState, useRef, useEffect } from 'react';

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [mainImage, setMainImage] = useState(images[0]);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [showZoom, setShowZoom] = useState(false);
  const [lensPosition, setLensPosition] = useState({ x: 0, y: 0 });
  const mainImageRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mainImageRef.current) return;

    const rect = mainImageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate zoom position (for zoomed image)
    const zoomX = (x / rect.width) * 100;
    const zoomY = (y / rect.height) * 100;
    setZoomPosition({ x: zoomX, y: zoomY });

    // Calculate lens position
    const lensSize = 100; // 100px lens
    setLensPosition({
      x: Math.max(0, Math.min(x - lensSize / 2, rect.width - lensSize)),
      y: Math.max(0, Math.min(y - lensSize / 2, rect.height - lensSize)),
    });

    setShowZoom(true);
  };

  const handleMouseLeave = () => {
    setShowZoom(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Image with Zoom */}
      <div
        ref={mainImageRef}
        className="relative w-full aspect-square bg-muted rounded-lg overflow-hidden cursor-zoom-in"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <img
          src={mainImage}
          alt={productName}
          className="w-full h-full object-cover"
        />

        {/* Magnifying Lens */}
        {showZoom && (
          <>
            {/* Lens overlay */}
            <div
              className="absolute w-24 h-24 border-2 border-primary rounded-full pointer-events-none bg-white/10 backdrop-blur-sm"
              style={{
                left: `${lensPosition.x}px`,
                top: `${lensPosition.y}px`,
              }}
            >
              {/* Zoomed image inside lens */}
              <img
                src={mainImage}
                alt={productName}
                className="absolute w-full h-full object-cover rounded-full"
                style={{
                  transform: `scale(2)`,
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                }}
              />
            </div>

            {/* Side zoom panel */}
            <div className="absolute bottom-4 right-4 w-32 h-32 border-2 border-primary rounded-lg overflow-hidden bg-white shadow-lg">
              <img
                src={mainImage}
                alt={productName}
                className="w-full h-full object-cover"
                style={{
                  transform: `scale(2)`,
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                }}
              />
            </div>
          </>
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {images.map((image, idx) => (
          <button
            key={idx}
            onClick={() => setMainImage(image)}
            className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
              mainImage === image
                ? 'border-primary ring-2 ring-primary/50'
                : 'border-border hover:border-primary'
            }`}
          >
            <img
              src={image}
              alt={`${productName} view ${idx + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
