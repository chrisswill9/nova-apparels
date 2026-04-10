import { useState, useRef, useEffect } from 'react';

interface OptimizedZoomImageProps {
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
  zoomLevel?: number; // Default 3x zoom
}

export function OptimizedZoomImage({ 
  src, 
  alt, 
  className = '', 
  onClick,
  zoomLevel = 3 
}: OptimizedZoomImageProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [lensPosition, setLensPosition] = useState({ x: 0, y: 0 });
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current || !imageLoaded) return;

    const rect = imageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate zoom position
    const zoomX = (x / rect.width) * 100;
    const zoomY = (y / rect.height) * 100;
    setZoomPosition({ x: zoomX, y: zoomY });

    // Calculate lens position - larger lens for better visibility
    const lensSize = 120; // 120px lens for better detail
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
      className={`relative overflow-hidden cursor-zoom-in group ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        onLoad={() => setImageLoaded(true)}
      />

      {/* Zoom indicator badge */}
      {!isZoomed && (
        <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          🔍 Hover to Zoom
        </div>
      )}

      {/* Magnifying Lens */}
      {isZoomed && imageLoaded && (
        <>
          {/* Lens overlay with premium styling */}
          <div
            className="absolute w-32 h-32 border-4 border-primary rounded-full pointer-events-none bg-white/5 backdrop-blur-sm shadow-2xl"
            style={{
              left: `${lensPosition.x}px`,
              top: `${lensPosition.y}px`,
              boxShadow: '0 0 20px rgba(0,0,0,0.3), inset 0 0 10px rgba(255,255,255,0.1)',
            }}
          >
            {/* Zoomed image inside lens */}
            <img
              src={src}
              alt={alt}
              className="absolute w-full h-full object-cover rounded-full"
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
              }}
            />
          </div>

          {/* Side zoom panel - larger for better detail */}
          <div className="absolute bottom-6 right-6 w-40 h-40 border-4 border-primary rounded-xl overflow-hidden bg-white shadow-2xl"
            style={{
              boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
            }}>
            <img
              src={src}
              alt={alt}
              className="w-full h-full object-cover"
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
              }}
            />
            {/* Zoom level indicator */}
            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded font-semibold">
              {zoomLevel}x
            </div>
          </div>

          {/* Crosshair indicator in lens */}
          <div
            className="absolute w-32 h-32 pointer-events-none"
            style={{
              left: `${lensPosition.x}px`,
              top: `${lensPosition.y}px`,
            }}>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-primary rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-0.5 bg-primary/50"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-6 w-0.5 bg-primary/50"></div>
          </div>
        </>
      )}
    </div>
  );
}
