const mongoose = require("mongoose");

const stateSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
    },
    name: {
      type: String,
    },
    country_id: {
      type: Number,
    },
    country_name: {
      type: String,
    },
    status: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true, collection: "states" }
);

module.exports = mongoose.model("State", stateSchema);
