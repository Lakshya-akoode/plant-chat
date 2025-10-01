const mongoose = require("mongoose");

const countrySchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    phonecode: {
      type: String,
    },
    currency: {
      type: String,
    },
    currency_name: {
      type: String,
    },
    currency_symbol: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Country", countrySchema);
