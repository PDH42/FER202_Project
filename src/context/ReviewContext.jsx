import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const ReviewContext = createContext();

export const ReviewProvider = ({ children }) => {
  const [reviews, setReviews] = useState(() => {
    return database.reviews || [];
  });

  const [reviewReplies, setReviewReplies] = useState(() => {
    return database.reviewReplies || [];
  });

  const getReviewsByProductId = useCallback((productId) => {
    return reviews
      .filter(r => r.productId === productId && r.status === 'visible')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [reviews]);

  const getAverageRating = useCallback((productId) => {
    const productReviews = reviews.filter(r => r.productId === productId && r.status === 'visible');
    if (productReviews.length === 0) return 0;
    const sum = productReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / productReviews.length).toFixed(1);
  }, [reviews]);

  const getRatingDistribution = useCallback((productId) => {
    const productReviews = reviews.filter(r => r.productId === productId && r.status === 'visible');
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    productReviews.forEach(r => {
      if (distribution[r.rating] !== undefined) {
        distribution[r.rating]++;
      }
    });
    return distribution;
  }, [reviews]);

  const addReview = useCallback((userId, reviewData) => {
    const newId = Math.max(...reviews.map(r => r.id), 0) + 1;
    const newReview = {
      id: newId,
      userId,
      productId: reviewData.productId,
      orderId: reviewData.orderId || null,
      rating: reviewData.rating,
      title: reviewData.title,
      comment: reviewData.comment,
      status: 'visible',
      isVerifiedPurchase: !!reviewData.orderId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setReviews(prev => [...prev, newReview]);
    return newReview;
  }, [reviews]);

  const updateReview = useCallback((reviewId, reviewData) => {
    setReviews(prev => prev.map(r =>
      r.id === reviewId ? {
        ...r,
        ...reviewData,
        updatedAt: new Date().toISOString()
      } : r
    ));
  }, []);

  const deleteReview = useCallback((reviewId) => {
    setReviews(prev => prev.filter(r => r.id !== reviewId));
  }, []);

  const hideReview = useCallback((reviewId) => {
    setReviews(prev => prev.map(r =>
      r.id === reviewId ? { ...r, status: 'hidden' } : r
    ));
  }, []);

  const addReply = useCallback((reviewId, staffId, message) => {
    const newId = Math.max(...reviewReplies.map(r => r.id), 0) + 1;
    const newReply = {
      id: newId,
      reviewId,
      staffId,
      message,
      createdAt: new Date().toISOString()
    };
    setReviewReplies(prev => [...prev, newReply]);
    return newReply;
  }, [reviewReplies]);

  const getRepliesByReviewId = useCallback((reviewId) => {
    return reviewReplies.filter(r => r.reviewId === reviewId);
  }, [reviewReplies]);

  return (
    <ReviewContext.Provider value={{
      reviews,
      reviewReplies,
      getReviewsByProductId,
      getAverageRating,
      getRatingDistribution,
      addReview,
      updateReview,
      deleteReview,
      hideReview,
      addReply,
      getRepliesByReviewId
    }}>
      {children}
    </ReviewContext.Provider>
  );
};

export const useReview = () => {
  const context = useContext(ReviewContext);
  if (!context) {
    throw new Error('useReview must be used within ReviewProvider');
  }
  return context;
};
