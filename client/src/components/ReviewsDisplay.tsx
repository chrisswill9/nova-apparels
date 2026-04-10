import { useState } from 'react';
import { ThumbsUp, ThumbsDown, Star } from 'lucide-react';
import { getProductReviews, calculateReviewStats, getReviewsByColor } from '@shared/reviewsSystem';
import { Button } from '@/components/ui/button';

interface ReviewsDisplayProps {
  productId: number;
  selectedColor?: string;
  onAddReviewClick?: () => void;
}

export function ReviewsDisplay({ productId, selectedColor, onAddReviewClick }: ReviewsDisplayProps) {
  const [sortBy, setSortBy] = useState<'helpful' | 'recent' | 'rating'>('helpful');
  const stats = calculateReviewStats(productId);
  const allReviews = getProductReviews(productId, 'approved');
  const filteredReviews = selectedColor ? getReviewsByColor(productId, selectedColor) : allReviews;

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case 'helpful':
        return b.helpful - a.helpful;
      case 'recent':
        return b.createdAt - a.createdAt;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating
                ? 'fill-primary text-primary'
                : 'text-muted-foreground'
            }`}
          />
        ))}
      </div>
    );
  };

  const ratingPercentage = (count: number) => {
    return stats.totalReviews > 0 ? Math.round((count / stats.totalReviews) * 100) : 0;
  };

  return (
    <div className="w-full space-y-8">
      {/* Rating Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Overall Rating */}
        <div className="flex flex-col items-center justify-center p-6 bg-accent/5 rounded-lg">
          <div className="text-4xl font-bold text-foreground mb-2">
            {stats.averageRating.toFixed(1)}
          </div>
          <div className="flex gap-1 mb-2">{renderStars(Math.round(stats.averageRating))}</div>
          <div className="text-sm text-muted-foreground">
            Based on {stats.totalReviews} reviews
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="col-span-1 md:col-span-2 space-y-3">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center gap-3">
              <span className="text-sm font-medium w-12">{rating} star</span>
              <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all"
                  style={{
                    width: `${ratingPercentage(stats.ratingDistribution[rating])}%`,
                  }}
                />
              </div>
              <span className="text-sm text-muted-foreground w-12 text-right">
                {ratingPercentage(stats.ratingDistribution[rating])}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Color-Specific Ratings */}
      {selectedColor && stats.colorRatings[selectedColor] && (
        <div className="p-4 bg-accent/5 rounded-lg">
          <p className="text-sm text-muted-foreground mb-2">
            Ratings for <span className="font-semibold text-foreground">{selectedColor}</span>
          </p>
          <div className="flex items-center gap-3">
            <div className="flex gap-1">{renderStars(Math.round(stats.colorRatings[selectedColor].averageRating))}</div>
            <span className="font-semibold text-foreground">
              {stats.colorRatings[selectedColor].averageRating.toFixed(1)}
            </span>
            <span className="text-sm text-muted-foreground">
              ({stats.colorRatings[selectedColor].count} reviews)
            </span>
          </div>
        </div>
      )}

      {/* Reviews Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Customer Reviews</h3>
          <Button onClick={onAddReviewClick} variant="outline" size="sm">
            Write a Review
          </Button>
        </div>

        {/* Sort Options */}
        {sortedReviews.length > 0 && (
          <div className="flex gap-2">
            {(['helpful', 'recent', 'rating'] as const).map((option) => (
              <button
                key={option}
                onClick={() => setSortBy(option)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  sortBy === option
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-accent/5 text-muted-foreground hover:bg-accent/10'
                }`}
              >
                {option === 'helpful' && 'Most Helpful'}
                {option === 'recent' && 'Most Recent'}
                {option === 'rating' && 'Highest Rated'}
              </button>
            ))}
          </div>
        )}

        {/* Reviews List */}
        {sortedReviews.length > 0 ? (
          <div className="space-y-6">
            {sortedReviews.map((review) => (
              <div key={review.id} className="border border-border rounded-lg p-6">
                {/* Review Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      {renderStars(review.rating)}
                      <h4 className="font-semibold text-foreground">{review.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      by <span className="font-medium">{review.author}</span>
                      {review.verifiedPurchase && (
                        <span className="ml-2 inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                          Verified Purchase
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Review Metadata */}
                {(review.color || review.size) && (
                  <div className="flex gap-4 mb-4 text-sm text-muted-foreground">
                    {review.color && <span>Color: {review.color}</span>}
                    {review.size && <span>Size: {review.size}</span>}
                  </div>
                )}

                {/* Review Content */}
                <p className="text-muted-foreground mb-4">{review.content}</p>

                {/* Review Date */}
                <p className="text-xs text-muted-foreground mb-4">
                  {new Date(review.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>

                {/* Helpful/Unhelpful */}
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <span className="text-xs text-muted-foreground">Was this helpful?</span>
                  <button className="flex items-center gap-2 px-3 py-1 rounded hover:bg-accent/10 transition-colors">
                    <ThumbsUp className="w-4 h-4" />
                    <span className="text-xs">{review.helpful}</span>
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1 rounded hover:bg-accent/10 transition-colors">
                    <ThumbsDown className="w-4 h-4" />
                    <span className="text-xs">{review.unhelpful}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              {selectedColor
                ? `No reviews yet for ${selectedColor}`
                : 'No reviews yet'}
            </p>
            <Button onClick={onAddReviewClick} variant="outline">
              Be the first to review
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
