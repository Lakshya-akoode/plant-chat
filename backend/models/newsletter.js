const mongoose = require("mongoose");

const newsletterSchema = mongoose.Schema(
  {
    email: {
      type: String,
    },
    status: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("NewsletterSchema", newsletterSchema);
