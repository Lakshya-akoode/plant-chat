const mongoose = require("mongoose");

const citySchema = new mongoose.Schema(
  {
    id: {
      type: String,
    },
    name: {
      type: String,
    },
    state_id: {
      type: Number,
    },
    state_name: {
      type: String,
    },
    country_id: {
      type: Number,
    },
    country_name: {
      type: String,
    },
    latitude: {
      type: String,
    },
    longitude: {
      type: String,
    },
    status: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("City", citySchema);
