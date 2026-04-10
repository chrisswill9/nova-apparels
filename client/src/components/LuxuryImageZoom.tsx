import React, { useState, useRef, useEffect } from 'react';
import { ZoomIn, X } from 'lucide-react';
import './LuxuryImageZoom.css';

interface LuxuryImageZoomProps {
  src: string;
  alt: string;
  thumbnailSrc?: string;
  highResSrc?: string;
  className?: string;
  onZoomOpen?: () => void;
  onZoomClose?: () => void;
}

export const LuxuryImageZoom: React.FC<LuxuryImageZoomProps> = ({
  src,
  alt,
  thumbnailSrc = src,
  highResSrc = src,
  className = '',
  onZoomOpen,
  onZoomClose,
}) => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [panPos, setPanPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const lightboxImageRef = useRef<HTMLImageElement>(null);
  const [highResLoaded, setHighResLoaded] = useState(false);

  // Handle hover zoom
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || isLightboxOpen) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setMousePos({ x, y });
    setZoomLevel(1.8);
  };

  const handleMouseLeave = () => {
    if (!isLightboxOpen) {
      setZoomLevel(1);
      setMousePos({ x: 50, y: 50 });
    }
  };

  // Handle lightbox open
  const handleImageClick = () => {
    setIsLightboxOpen(true);
    setZoomLevel(1);
    setPanPos({ x: 0, y: 0 });
    onZoomOpen?.();
  };

  // Handle lightbox close
  const handleLightboxClose = () => {
    setIsLightboxOpen(false);
    setZoomLevel(1);
    setPanPos({ x: 0, y: 0 });
    onZoomClose?.();
  };

  // Handle scroll zoom in lightbox
  const handleLightboxScroll = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoomLevel((prev) => Math.max(1, Math.min(4, prev + delta)));
  };

  // Handle double-click zoom
  const handleDoubleClick = () => {
    if (zoomLevel > 1) {
      setZoomLevel(1);
      setPanPos({ x: 0, y: 0 });
    } else {
      setZoomLevel(2.5);
    }
  };

  // Handle drag/pan while zoomed
  const handleLightboxMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (zoomLevel <= 1) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - panPos.x, y: e.clientY - panPos.y });
  };

  const handleLightboxMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !lightboxImageRef.current) return;

    const newX = e.clientX - dragStart.x;
    const newY = e.clientY - dragStart.y;

    const maxPanX = (lightboxImageRef.current.width * (zoomLevel - 1)) / 2;
    const maxPanY = (lightboxImageRef.current.height * (zoomLevel - 1)) / 2;

    setPanPos({
      x: Math.max(-maxPanX, Math.min(maxPanX, newX)),
      y: Math.max(-maxPanY, Math.min(maxPanY, newY)),
    });
  };

  const handleLightboxMouseUp = () => {
    setIsDragging(false);
  };

  // Handle touch gestures for mobile
  const [touchDistance, setTouchDistance] = useState(0);
  const [initialZoom, setInitialZoom] = useState(1);

  const getTouchDistance = (touches: TouchList) => {
    if (touches.length < 2) return 0;
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      setTouchDistance(getTouchDistance(e.touches));
      setInitialZoom(zoomLevel);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && touchDistance > 0) {
      const currentDistance = getTouchDistance(e.touches);
      const scale = currentDistance / touchDistance;
      setZoomLevel((prev) => Math.max(1, Math.min(4, initialZoom * scale)));
    }
  };

  const handleTouchEnd = () => {
    setTouchDistance(0);
  };

  return (
    <>
      {/* Hover Zoom Container */}
      <div
        ref={containerRef}
        className={`luxury-image-zoom-container ${className}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleImageClick}
      >
        <div className="luxury-image-wrapper">
          <img
            src={thumbnailSrc}
            alt={alt}
            className="luxury-image-thumbnail"
            style={{
              transform: `scale(${zoomLevel})`,
              transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
            }}
          />
          <div className="luxury-zoom-indicator">
            <ZoomIn size={20} />
            <span>Click to zoom</span>
          </div>
        </div>
      </div>

      {/* Lightbox Gallery */}
      {isLightboxOpen && (
        <div className="luxury-lightbox-overlay" onClick={handleLightboxClose}>
          <div
            className="luxury-lightbox-container"
            onClick={(e) => e.stopPropagation()}
            onWheel={handleLightboxScroll}
            onMouseDown={handleLightboxMouseDown}
            onMouseMove={handleLightboxMouseMove}
            onMouseUp={handleLightboxMouseUp}
            onMouseLeave={handleLightboxMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Close Button */}
            <button
              className="luxury-lightbox-close"
              onClick={handleLightboxClose}
              aria-label="Close zoom"
            >
              <X size={24} />
            </button>

            {/* Zoom Controls */}
            <div className="luxury-lightbox-controls">
              <button
                className="luxury-zoom-btn"
                onClick={() => setZoomLevel((prev) => Math.max(1, prev - 0.2))}
                aria-label="Zoom out"
              >
                −
              </button>
              <span className="luxury-zoom-level">{Math.round(zoomLevel * 100)}%</span>
              <button
                className="luxury-zoom-btn"
                onClick={() => setZoomLevel((prev) => Math.min(4, prev + 0.2))}
                aria-label="Zoom in"
              >
                +
              </button>
              <button
                className="luxury-zoom-btn"
                onClick={handleDoubleClick}
                aria-label="Reset zoom"
              >
                Reset
              </button>
            </div>

            {/* Image Container */}
            <div className="luxury-lightbox-image-wrapper">
              <img
                ref={lightboxImageRef}
                src={highResLoaded ? highResSrc : src}
                alt={alt}
                className="luxury-lightbox-image"
                style={{
                  transform: `scale(${zoomLevel}) translate(${panPos.x}px, ${panPos.y}px)`,
                  cursor: zoomLevel > 1 ? 'grab' : 'default',
                }}
                onLoad={() => setHighResLoaded(true)}
              />
            </div>

            {/* Instructions */}
            <div className="luxury-lightbox-instructions">
              <p>Scroll to zoom • Double-click to toggle • Drag to pan</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LuxuryImageZoom;
