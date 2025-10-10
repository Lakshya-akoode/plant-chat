const mongoose = require("mongoose");

const communitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    comment: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: Boolean,
      deafult: true,
    },
  },
  { timestamps: true }
);

communitySchema.virtual("likesDislikes", {
  ref: "LikeOrDislike",
  localField: "_id",
  foreignField: "comment",
});

communitySchema.set("toJSON", { virtuals: true });
communitySchema.set("toObject", { virtuals: true });

module.exports = mongoose.model("Community", communitySchema);
