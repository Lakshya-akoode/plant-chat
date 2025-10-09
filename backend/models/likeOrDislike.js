const mongoose = require("mongoose");

const likeOrDislikeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    comment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Community",
    },
    type: {
      type: String,
      enum: ["like", "dislike"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("LikeOrDislike", likeOrDislikeSchema);
