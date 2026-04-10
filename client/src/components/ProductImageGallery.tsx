import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { OptimizedZoomImage } from './OptimizedZoomImage';

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
  colorName: string;
}

/**
 * ProductImageGallery Component
 * 
 * Displays a gallery of product images with:
 * - Main image display with zoom capability
 * - Thumbnail navigation
 * - Smooth transitions between images
 * - Mobile-friendly controls
 * - Keyboard navigation support
 */
export function ProductImageGallery({
  images,
  productName,
  colorName,
}: ProductImageGalleryProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="w-full aspect-square bg-muted rounded-lg flex items-center justify-center">
        <p className="text-muted-foreground">No images available</p>
      </div>
    );
  }

  const goToPrevious = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  const currentImage = images[currentImageIndex];

  return (
    <div className="space-y-4">
      {/* Main Image Display */}
      <div className="relative w-full aspect-square bg-muted rounded-lg overflow-hidden group">
        <OptimizedZoomImage
          src={currentImage}
          alt={`${productName} - ${colorName}`}
          className="w-full h-full object-cover"
        />

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-background/80 hover:bg-background p-2 rounded-full transition-all opacity-0 group-hover:opacity-100"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-background/80 hover:bg-background p-2 rounded-full transition-all opacity-0 group-hover:opacity-100"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 bg-background/80 px-3 py-1 rounded-full text-xs font-medium">
            {currentImageIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnail Navigation */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`
                flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden
                border-2 transition-all duration-200
                ${
                  currentImageIndex === index
                    ? 'border-primary shadow-lg'
                    : 'border-border hover:border-primary/50'
                }
              `}
              aria-label={`View image ${index + 1}`}
              aria-current={currentImageIndex === index}
            >
              <img
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
