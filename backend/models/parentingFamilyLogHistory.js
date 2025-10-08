const mongoose = require("mongoose");

const parentingFamilyLogHistorySchema = mongoose.Schema({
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
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model(
  "ParentingFamilyLogHistory",
  parentingFamilyLogHistorySchema
);
