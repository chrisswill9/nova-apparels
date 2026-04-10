import { useState, useRef } from 'react';

interface ZoomableImageProps {
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
}

export function ZoomableImage({ src, alt, className = '', onClick }: ZoomableImageProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [lensPosition, setLensPosition] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate zoom position
    const zoomX = (x / rect.width) * 100;
    const zoomY = (y / rect.height) * 100;
    setZoomPosition({ x: zoomX, y: zoomY });

    // Calculate lens position
    const lensSize = 80; // 80px lens
    setLensPosition({
      x: Math.max(0, Math.min(x - lensSize / 2, rect.width - lensSize)),
      y: Math.max(0, Math.min(y - lensSize / 2, rect.height - lensSize)),
    });

    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
  };

  return (
    <div
      ref={imageRef}
      className={`relative overflow-hidden cursor-zoom-in ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
      />

      {/* Magnifying Lens */}
      {isZoomed && (
        <>
          {/* Lens overlay */}
          <div
            className="absolute w-20 h-20 border-2 border-primary rounded-full pointer-events-none bg-white/10 backdrop-blur-sm"
            style={{
              left: `${lensPosition.x}px`,
              top: `${lensPosition.y}px`,
            }}
          >
            {/* Zoomed image inside lens */}
            <img
              src={src}
              alt={alt}
              className="absolute w-full h-full object-cover rounded-full"
              style={{
                transform: `scale(2)`,
                transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
              }}
            />
          </div>

          {/* Side zoom panel */}
          <div className="absolute bottom-4 right-4 w-24 h-24 border-2 border-primary rounded-lg overflow-hidden bg-white shadow-lg">
            <img
              src={src}
              alt={alt}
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
  );
}
