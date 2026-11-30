import { useState } from 'react';
import { Link } from 'react-router-dom';

import RatingPicker from './RatingPicker';
import StarRating from './StarRating';
import { useAuth } from '../context/AuthContext';
import { formatDate } from '../data/orders';
import {
  deleteReview,
  getProductRating,
  getReviews,
  getUserReview,
  hasPurchased,
  saveReview
} from '../data/reviews';

// Reviews section of the product page.
// Use key={product.id} where it is rendered so the form resets for each product.
function ProductReviews({ product, onChange }) {

  const { user } = useAuth();

  const existing = user ? getUserReview(product.id, user.id) : null;

  const [rating, setRating] = useState(existing ? existing.rating : 0);
  const [comment, setComment] = useState(existing ? existing.comment : '');
  const [message, setMessage] = useState({ type: '', text: '' });

  const reviews = getReviews(product.id);
  const summary = getProductRating(product);

  const isCustomer = user && user.role === 'customer';
  const canReview = isCustomer && hasPurchased(user.id, product.id);

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = saveReview({
      productId: product.id,
      user,
      rating,
      comment
    });

    setMessage(
      result.success
        ? { type: 'success', text: result.updated ? 'Your review was updated.' : 'Thank you! Your review was posted.' }
        : { type: 'error', text: result.message }
    );

    onChange();
  };

  const handleDelete = (review) => {
    if (!window.confirm('Delete this review?')) return;

    const result = deleteReview(review.id, user);

    if (result.success && user && String(review.userId) === String(user.id)) {
      setRating(0);
      setComment('');
    }

    setMessage(
      result.success
        ? { type: 'success', text: 'Review deleted.' }
        : { type: 'error', text: result.message }
    );

    onChange();
  };

  return (
    <section className="reviews-section" id="reviews">

      <h3>Customer Reviews</h3>

      <div className="row g-4">

        {/* Summary and form */}

        <div className="col-lg-4">

          <div className="review-summary">

            {reviews.length > 0 ? (
              <>
                <strong className="review-average">{summary.rating}</strong>
                <StarRating value={summary.rating} />
                <small>Based on {reviews.length} review{reviews.length > 1 ? 's' : ''}</small>
              </>
            ) : (
              <>
                <strong className="review-average">—</strong>
                <small>No reviews yet.</small>
              </>
            )}

          </div>

          <div className="review-form-card">

            <h5>{existing ? 'Edit your review' : 'Write a review'}</h5>

            {!user && (
              <p className="text-muted mb-0">
                Please <Link to="/login">login</Link> to write a review.
              </p>
            )}

            {user && !isCustomer && (
              <p className="text-muted mb-0">
                Only customer accounts can write reviews.
              </p>
            )}

            {isCustomer && !canReview && (
              <p className="text-muted mb-0">
                Only customers who bought this product can review it.
              </p>
            )}

            {canReview && (
              <form onSubmit={handleSubmit}>

                <label>Your rating</label>
                <RatingPicker value={rating} onChange={setRating} />

                <label>Your review</label>
                <textarea
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  placeholder="What did you like or dislike?"
                  rows="4"
                  maxLength={500}
                  required
                />

                <small className="text-muted">{comment.length}/500</small>

                {message.text && (
                  <p className={message.type === 'error' ? 'auth-error mt-2 mb-0' : 'orders-message mt-2 mb-0'}>
                    {message.text}
                  </p>
                )}

                <button type="submit" className="review-submit-btn">
                  {existing ? 'Update Review' : 'Submit Review'}
                </button>

              </form>
            )}

            {!canReview && message.text && (
              <p className={message.type === 'error' ? 'auth-error mt-2 mb-0' : 'orders-message mt-2 mb-0'}>
                {message.text}
              </p>
            )}

          </div>

        </div>

        {/* List */}

        <div className="col-lg-8">

          {reviews.length === 0 ? (

            <p className="text-muted">
              Be the first to review this product after you buy it.
            </p>

          ) : (

            reviews.map(review => (

              <div className="review-item" key={review.id}>

                <div className="review-item-head">

                  <div>
                    <strong>{review.userName}</strong>
                    <span className="verified-badge">Verified purchase</span>
                    <br />
                    <StarRating value={review.rating} />
                    <small className="text-muted"> · {formatDate(review.createdAt)}</small>
                  </div>

                  {user && (String(review.userId) === String(user.id) || user.role === 'admin') && (
                    <button
                      className="order-cancel-btn"
                      onClick={() => handleDelete(review)}
                    >
                      Delete
                    </button>
                  )}

                </div>

                <p>{review.comment}</p>

              </div>

            ))

          )}

        </div>

      </div>

    </section>
  );
}

export default ProductReviews;