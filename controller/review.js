import Review from "../models/review.js";
import Movie from "../models/movie.js";
import express from "express";
const router = express.Router();

// Get reviews for a movie
router.get("/movie/:movieId", async (req, res) => {
  try {
    const reviews = await Review.find({ movie: req.params.movieId })
      .populate("user", "firstName lastName email")
      .sort({ createdAt: -1 });
    res.status(200).json(reviews);
  } catch (err) {
    res.status(500).json({ err: `Something went wrong: ${err}` });
  }
});

// Add review
router.post("/", async (req, res) => {
  try {
    const { movieId, rating, comment } = req.body;
    const userId = req.user.id;
    
    const review = new Review({
      movie: movieId,
      user: userId,
      rating,
      comment
    });
    
    await review.save();
    
    // Update movie average rating
    const reviews = await Review.find({ movie: movieId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    
    await Movie.findByIdAndUpdate(movieId, {
      averageRating: avgRating,
      totalReviews: reviews.length
    });
    
    const populatedReview = await Review.findById(review._id)
      .populate("user", "firstName lastName email");
    
    res.status(201).json(populatedReview);
  } catch (err) {
    res.status(500).json({ err: `Something went wrong: ${err}` });
  }
});

// Like review
router.post("/:reviewId/like", async (req, res) => {
  try {
    const userId = req.user.id;
    const review = await Review.findById(req.params.reviewId);
    
    if (review.likes.includes(userId)) {
      review.likes = review.likes.filter(id => id.toString() !== userId);
    } else {
      review.likes.push(userId);
      review.dislikes = review.dislikes.filter(id => id.toString() !== userId);
    }
    
    await review.save();
    res.status(200).json({ likes: review.likes.length, dislikes: review.dislikes.length });
  } catch (err) {
    res.status(500).json({ err: `Something went wrong: ${err}` });
  }
});

// Dislike review
router.post("/:reviewId/dislike", async (req, res) => {
  try {
    const userId = req.user.id;
    const review = await Review.findById(req.params.reviewId);
    
    if (review.dislikes.includes(userId)) {
      review.dislikes = review.dislikes.filter(id => id.toString() !== userId);
    } else {
      review.dislikes.push(userId);
      review.likes = review.likes.filter(id => id.toString() !== userId);
    }
    
    await review.save();
    res.status(200).json({ likes: review.likes.length, dislikes: review.dislikes.length });
  } catch (err) {
    res.status(500).json({ err: `Something went wrong: ${err}` });
  }
});

export default router;