const mongoose = require("mongoose");

const technologyAndAccessSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mostUsedDevice: {
      type: String,
      enum: ["Phone", "Tablet", "Laptop/Desktop", "Other"],
    },
    internetAccessType: {
      type: String,
      enum: ["Home WiFi", "Mobile only", "Public / Shared", "Other"],
    },
    TechComfortLevel: {
      type: String,
      enum: ["Low", "Moderate", "High"],
    },
    technologyAndAccessCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "TechnologyAndAccess",
  technologyAndAccessSchema
);
