import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    password: { type: String, required: true, minLength: 6 },
    favouriteMovies: [{ type: mongoose.Schema.Types.ObjectId, ref: "Movie" }],
    watchlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Movie" }],
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    firstName: { type: String },
    lastName: { type: String },
    otp: { type: String },
    otpExpires: { type: Date },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (this.isNew || this.isModified("password"))
    this.password = await bcrypt.hash(this.password, 10);
  next();
});

const User = mongoose.model("User", userSchema);
export default User;
