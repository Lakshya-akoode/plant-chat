const mongoose = require("mongoose");

const locationHousingSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    country: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Country",
    },
    stateOrProvince: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
    },
    city: {
      type: mongoose.Schema.Types.ObjectId,
      ref:"City"
    },
    zipCode: {
      type: String,
    },
    livingEnvironment: {
      type: String,
      enum: ["Urban", "Suburban", "Rural", "Other"],
    },
    livingEnvironmentOther: {
      type: String,
    },
    housingType: {
      type: String,
      enum: [
        "House",
        "Apartment / Condo",
        "Shared Housing",
        "Transitional / Temporary",
        "Other",
      ],
    },
    housingTypeOther: {
      type: String,
    },
    homeOwnership: {
      type: String,
      enum: ["Own", "Rent", "Living with family / friends (no rent)", "Other"],
    },
    homeOwnershipOther: {
      type: String,
    },
    householdSize: {
      type: Number,
    },
    petsInHousehold: {
      type: String,
      enum: ["Yes", "No"],
    },
    petsDetails: {
      type: String,
      enum: ["Dog", "Cat", "Bird", "Reptile", "Other"],
    },
    petsOther: {
      type: String,
    },
    locationHousingCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("LocationHousing", locationHousingSchema);
