const mongoose = require("mongoose");

const socialConsumerSubstanceUseSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    supportSystemStrength: {
      type: String,
      enum: ["Strong", "None"],
    },
    religiousAffiliation: {
      type: String,
      enum: [
        "None",
        "Christian",
        "Jewish",
        "Muslim",
        "Hindu",
        "Buddhist",
        "Spiritual but not religious",
        "Other",
      ],
    },
    religiousOther: {
      type: String,
    },
    primaryTransportation: {
      type: String,
      enum: ["Car", "Transit", "Walking", "Cycling", "Other"],
    },
    transportOther: {
      type: String,
    },
    accessToNature: {
      type: String,
      enum: ["Daily", "Rarely"],
    },
    communityInvolvement: [
      {
        type: String,
        enum: [
          "Clubs",
          "Volunteering",
          "Faith groups",
          "Online",
          "None",
          "Other",
        ],
      },
    ],
    communityOther: {
      type: String,
    },
    shopsHealthProducts: {
      type: String,
      enum: ["Yes", "No"],
    },
    healthProducts: [
      {
        type: String,
        enum: [
          "Vitamins / Supplements",
          "Herbal products",
          "Cannabis or hemp products",
          "Essential oils",
          "Fitness gear / equipment",
          "Organic / health foods",
          "Skincare / body care",
          "Other",
        ],
      },
    ],
    healthProductOther: {
      type: String,
    },
    tobaccoUse: {
      type: String,
      enum: ["Daily", "Occasionally", "Past user", "Never"],
    },
    caffeineUse: {
      type: String,
    },
    alcoholUse: {
      type: String,
      enum: ["None", "Social", "Regularly", "Daily", "Past user"],
    },
    recoveringAlcoholic: {
      type: String,
      enum: ["Yes current", "Yes past", "No"],
    },
    illicitDrugUse: {
      type: String,
      enum: ["Yes current", "Yes past", "No"],
    },
    pharmaceuticalsUse: {
      type: String,
      enum: ["Yes", "No"],
    },
    pharmaceuticalDependence: {
      type: String,
      enum: ["Yes current", "Yes past", "No"],
    },
    addictionHistory: {
      type: String,
      enum: ["Yes current", "Yes past", "No"],
    },
    cannabisUse: {
      type: String,
      enum: [
        "Yes, recreational use",
        "Yes, have MMJ card (medical cannabis patient)",
        "No",
      ],
    },
    socialConsumerSubstanceUseCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "SocialConsumerSubstanceUse",
  socialConsumerSubstanceUseSchema
);
