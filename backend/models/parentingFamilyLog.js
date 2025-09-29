const mongoose = require("mongoose");

const parentingFamilyLogSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    numberOfChildren: {
      type: Number,
    },
    ageRanges: {
      type: String,
      enum: ["0-3", "4-7", "8-12", "teen", "adult child"],
    },
    parentingSpecificNotes: {
      type: String,
    },
    parentingFamilyLogCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ParentingFamilyLog", parentingFamilyLogSchema);
