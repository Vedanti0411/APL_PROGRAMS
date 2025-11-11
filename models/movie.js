import mongoose from "mongoose";

const movieSchema = mongoose.Schema({
  title: { type: String, required: true },
  genre: [{ type: mongoose.Schema.Types.ObjectId, ref: "Genre" }],
  image: { type: String },
  rate: { type: Number, required: true, default: 0},
  description: { type: String, required: true },
  trailerLink: { type: String },
  movieLength: { type: String, required: true },
  views: { type: Number, default: 0 },
  averageRating: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 }
}, { timestamps: true });

const Movie = mongoose.model("Movie", movieSchema);
export default Movie;
