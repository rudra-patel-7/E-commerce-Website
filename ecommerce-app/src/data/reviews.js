// Product reviews (demo mode, localStorage).
// Only customers who ordered a product (and did not cancel it) can review it.

import { ORDER_STATUS, getOrders } from './orders';

export const REVIEWS_KEY = 'shopease-reviews';

const sameId = (a, b) => String(a) === String(b);

const fail = (message) => ({ success: false, message });

const readReviews = () => {
  try {
    const value = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const writeReviews = (reviews) => {
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
};

export const getReviews = (productId) =>
  readReviews()
    .filter(review => sameId(review.productId, productId))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

// Real reviews win. Demo products fall back to their starting rating.
export const getProductRating = (product) => {
  const reviews = getReviews(product.id);

  if (reviews.length > 0) {
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);

    return {
      rating: Math.round((total / reviews.length) * 10) / 10,
      count: reviews.length
    };
  }

  return product.rating ? { rating: product.rating, count: 0 } : null;
};

export const hasPurchased = (userId, productId) =>
  getOrders().some(order =>
    sameId(order.customerId, userId) &&
    order.items.some(item =>
      sameId(item.id, productId) && item.status !== ORDER_STATUS.CANCELLED
    )
  );

export const getUserReview = (productId, userId) =>
  readReviews().find(
    review => sameId(review.productId, productId) && sameId(review.userId, userId)
  ) || null;

// Unique even when two reviews are created in the same millisecond.
const createReviewId = (reviews) => {
  const existing = new Set(reviews.map(review => review.id));
  let id;

  do {
    id = `RV${Date.now()}${Math.floor(Math.random() * 90 + 10)}`;
  } while (existing.has(id));

  return id;
};

// One review per customer per product. Saving again edits the old review.
export const saveReview = ({ productId, user, rating, comment }) => {

  if (!user || user.role !== 'customer') {
    return fail('Only customer accounts can write reviews.');
  }

  if (!hasPurchased(user.id, productId)) {
    return fail('Only customers who bought this product can review it.');
  }

  const stars = Number(rating);

  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    return fail('Please choose a rating from 1 to 5 stars.');
  }

  const text = String(comment || '').trim();

  if (text.length < 10) return fail('Please write at least 10 characters.');
  if (text.length > 500) return fail('Your review is too long (500 characters maximum).');

  const reviews = readReviews();
  const existing = reviews.find(
    review => sameId(review.productId, productId) && sameId(review.userId, user.id)
  );

  if (existing) {
    existing.rating = stars;
    existing.comment = text;
    existing.updatedAt = new Date().toISOString();
  } else {
    reviews.push({
      id: createReviewId(reviews),
      productId,
      userId: user.id,
      userName: user.name,
      rating: stars,
      comment: text,
      createdAt: new Date().toISOString()
    });
  }

  writeReviews(reviews);

  return { success: true, updated: Boolean(existing) };
};

// The writer or an admin can delete a review.
export const deleteReview = (reviewId, user) => {
  const reviews = readReviews();
  const review = reviews.find(item => item.id === reviewId);

  if (!review) return fail('Review not found.');

  const isOwner = user && sameId(review.userId, user.id);
  const isAdmin = user && user.role === 'admin';

  if (!isOwner && !isAdmin) return fail('You cannot delete this review.');

  writeReviews(reviews.filter(item => item.id !== reviewId));

  return { success: true };
};