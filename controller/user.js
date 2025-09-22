import User from "../models/user.js";
import Movie from "../models/movie.js";
import express from "express";
const router = express.Router();

// Get all users (admin only)
router.get("/all", async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ err: `Something went wrong: ${err}` });
  }
});

/**
 * Update a user by their ID.
 * @route PATCH /api/users/:userId
 * @param {string} userId - The ID of the user to update.
 * @returns {object} A success message and the updated user object.
 * @throws {Error} If the user is not found, an error occurs while updating them, or validation fails.
 */
router.patch("/:userId", async (req, res) => {
  try {
    const updateUser = await User.findByIdAndUpdate(
      { _id: req.params.userId },
      req.body,
      { new: true }
    );
    res.status(200).json({ msg: "User updated successfully", updateUser });
  } catch (err) {
    res.status(500).json({ err: `Something went wrong: ${err}` });
  }
});

/**
 * Delete a user by their ID.
 * @route DELETE /api/users/:userId
 * @param {string} userId - The ID of the user to delete.
 * @returns {object} A success message and the deleted user object.
 * @throws {Error} If the user is not found or an error occurs while deleting them.
 */
router.delete("/:userId", async (req, res) => {
  try {
    const deleteUser = await User.findByIdAndDelete(req.params.userId);
    res.status(200).json({ msg: "User deleted successfully", deleteUser });
  } catch (err) {
    res.status(500).json({ err: `Something went wrong: ${err}` });
  }
});

// Get user profile
router.get("/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId)
      .populate({
        path: "favouriteMovies",
        populate: { path: "genre", select: "name" }
      })
      .populate({
        path: "watchlist",
        populate: { path: "genre", select: "name" }
      })
      .select("-password");
    
    if (!user) {
      return res.status(404).json({ err: "User not found" });
    }
    
    // Ensure arrays exist
    user.favouriteMovies = user.favouriteMovies || [];
    user.watchlist = user.watchlist || [];
    
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ err: `Something went wrong: ${err}` });
  }
});

// Add to favorites
router.post("/:userId/favorites/:movieId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ err: "User not found" });
    }
    if (!user.favouriteMovies) {
      user.favouriteMovies = [];
    }
    if (!user.favouriteMovies.includes(req.params.movieId)) {
      user.favouriteMovies.push(req.params.movieId);
      await user.save();
    }
    res.status(200).json({ msg: "Added to favorites" });
  } catch (err) {
    res.status(500).json({ err: `Something went wrong: ${err}` });
  }
});

// Remove from favorites
router.delete("/:userId/favorites/:movieId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    user.favouriteMovies = user.favouriteMovies.filter(id => id.toString() !== req.params.movieId);
    await user.save();
    res.status(200).json({ msg: "Removed from favorites" });
  } catch (err) {
    res.status(500).json({ err: `Something went wrong: ${err}` });
  }
});

// Add to watchlist
router.post("/:userId/watchlist/:movieId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ err: "User not found" });
    }
    if (!user.watchlist) {
      user.watchlist = [];
    }
    if (!user.watchlist.includes(req.params.movieId)) {
      user.watchlist.push(req.params.movieId);
      await user.save();
    }
    res.status(200).json({ msg: "Added to watchlist" });
  } catch (err) {
    res.status(500).json({ err: `Something went wrong: ${err}` });
  }
});

// Remove from watchlist
router.delete("/:userId/watchlist/:movieId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    user.watchlist = user.watchlist.filter(id => id.toString() !== req.params.movieId);
    await user.save();
    res.status(200).json({ msg: "Removed from watchlist" });
  } catch (err) {
    res.status(500).json({ err: `Something went wrong: ${err}` });
  }
});

export default router;
