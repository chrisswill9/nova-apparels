/**
 * Customer Reviews System for Nova Apparels
 * Manages product reviews with ratings, color variants, and helpful votes
 */

export interface CustomerReview {
  id: string;
  productId: number;
  color?: string;
  size?: string;
  rating: number; // 1-5 stars
  title: string;
  content: string;
  author: string;
  email: string;
  verifiedPurchase: boolean;
  helpful: number;
  unhelpful: number;
  createdAt: number; // timestamp
  status: 'pending' | 'approved' | 'rejected';
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: {
    [key: number]: number; // rating -> count
  };
  colorRatings: {
    [color: string]: {
      averageRating: number;
      count: number;
    };
  };
}

// In-memory storage (in production, this would be a database)
const reviews: Map<string, CustomerReview> = new Map();
let reviewIdCounter = 1;

export function addReview(review: Omit<CustomerReview, 'id' | 'createdAt'>): CustomerReview {
  const id = `review-${reviewIdCounter++}`;
  const newReview: CustomerReview = {
    ...review,
    id,
    createdAt: Date.now(),
  };
  reviews.set(id, newReview);
  return newReview;
}

export function getProductReviews(productId: number, status: 'approved' | 'all' = 'approved'): CustomerReview[] {
  return Array.from(reviews.values()).filter((review) => {
    if (review.productId !== productId) return false;
    if (status === 'approved' && review.status !== 'approved') return false;
    return true;
  });
}

export function getReviewsByColor(productId: number, color: string): CustomerReview[] {
  return getProductReviews(productId, 'approved').filter((review) => review.color === color);
}

export function calculateReviewStats(productId: number): ReviewStats {
  const productReviews = getProductReviews(productId, 'approved');

  if (productReviews.length === 0) {
    return {
      averageRating: 0,
      totalReviews: 0,
      ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      colorRatings: {},
    };
  }

  const ratingDistribution: { [key: number]: number } = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const colorRatings: { [color: string]: { ratings: number[]; count: number } } = {};

  let totalRating = 0;

  productReviews.forEach((review) => {
    ratingDistribution[review.rating]++;
    totalRating += review.rating;

    if (review.color) {
      if (!colorRatings[review.color]) {
        colorRatings[review.color] = { ratings: [], count: 0 };
      }
      colorRatings[review.color].ratings.push(review.rating);
      colorRatings[review.color].count++;
    }
  });

  const colorRatingsFormatted: { [color: string]: { averageRating: number; count: number } } = {};
  Object.entries(colorRatings).forEach(([color, data]) => {
    const avg = data.ratings.reduce((a, b) => a + b, 0) / data.ratings.length;
    colorRatingsFormatted[color] = {
      averageRating: Math.round(avg * 10) / 10,
      count: data.count,
    };
  });

  return {
    averageRating: Math.round((totalRating / productReviews.length) * 10) / 10,
    totalReviews: productReviews.length,
    ratingDistribution,
    colorRatings: colorRatingsFormatted,
  };
}

export function updateReviewHelpful(reviewId: string, isHelpful: boolean): void {
  const review = reviews.get(reviewId);
  if (review) {
    if (isHelpful) {
      review.helpful++;
    } else {
      review.unhelpful++;
    }
  }
}

export function approveReview(reviewId: string): void {
  const review = reviews.get(reviewId);
  if (review) {
    review.status = 'approved';
  }
}

export function rejectReview(reviewId: string): void {
  const review = reviews.get(reviewId);
  if (review) {
    review.status = 'rejected';
  }
}

export function deleteReview(reviewId: string): void {
  reviews.delete(reviewId);
}

// Sample reviews for demonstration
export function initializeSampleReviews(): void {
  const sampleReviews: Omit<CustomerReview, 'id' | 'createdAt'>[] = [
    {
      productId: 1,
      color: 'Cream',
      size: 'M',
      rating: 5,
      title: 'Perfect fit and quality!',
      content: 'These trousers are absolutely fantastic. The fabric is premium and the tailoring is impeccable. Highly recommend!',
      author: 'James M.',
      email: 'james@example.com',
      verifiedPurchase: true,
      helpful: 12,
      unhelpful: 0,
      status: 'approved',
    },
    {
      productId: 1,
      color: 'Charcoal',
      size: 'L',
      rating: 4,
      title: 'Great trousers, runs small',
      content: 'Love the color and fit, but they run a bit small. I had to size up. Still very happy with the purchase.',
      author: 'Michael T.',
      email: 'michael@example.com',
      verifiedPurchase: true,
      helpful: 8,
      unhelpful: 1,
      status: 'approved',
    },
    {
      productId: 1,
      color: 'Navy',
      size: 'S',
      rating: 5,
      title: 'Luxury at its finest',
      content: 'The craftsmanship is evident in every stitch. These are investment pieces that will last for years.',
      author: 'David L.',
      email: 'david@example.com',
      verifiedPurchase: true,
      helpful: 15,
      unhelpful: 0,
      status: 'approved',
    },
    {
      productId: 17,
      color: 'Cream',
      size: 'M',
      rating: 5,
      title: 'Elegant and comfortable',
      content: 'The wide-leg cut is so flattering and the cream color is beautiful. Perfect for both casual and formal occasions.',
      author: 'Sarah K.',
      email: 'sarah@example.com',
      verifiedPurchase: true,
      helpful: 10,
      unhelpful: 0,
      status: 'approved',
    },
    {
      productId: 18,
      color: 'Navy',
      size: 'L',
      rating: 4,
      title: 'Structured and stylish',
      content: 'Love the pleated front detail. These are perfect for a polished look. Minor issue with the waistband being slightly tight.',
      author: 'Robert P.',
      email: 'robert@example.com',
      verifiedPurchase: true,
      helpful: 6,
      unhelpful: 1,
      status: 'approved',
    },
  ];

  sampleReviews.forEach((review) => {
    addReview(review);
  });
}
