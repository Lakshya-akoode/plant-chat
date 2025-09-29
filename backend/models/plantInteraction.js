const mongoose = require("mongoose");

const plantInteractionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    growPlants: {
      type: String,
      enum: ["Yes", "No"],
    },
    plantTypes: [
      {
        type: String,
        enum: ["Cannabis", "Vegetables", "Fruits", "Herbs", "Flowers", "Other"],
      },
    ],
    plantOther: {
      type: String,
    },

    usePlantExtracts: {
      type: String,
      enum: ["Yes", "No"],
    },
    extractTypes: [
      {
        type: String,
        enum: [
          "Cannabis oils",
          "Essential oils",
          "Herbal tinctures",
          "Mushroom extracts",
          "Other",
        ],
      },
    ],
    extractOther: {
      type: String,
    },
    therapeuticUse: {
      type: String,
      enum: ["Yes", "No"],
    },
    therapeuticFocus: {
      type: String,
      enum: [
        "General wellness",
        "Stress management",
        "Sleep support",
        "Energy & focus",
        "Recovery (exercise, illness, pain)",
        "Immune support",
        "Other",
      ],
    },
    therapeuticOther: {
      type: String,
    },
    recreationalUse: {
      type: String,
      enum: ["Yes", "No"],
    },
    recreationalType: {
      type: String,
      enum: [
        "Cannabis (flower, concentrates, edibles)",
        "Alcohol (plant-derived, e.g., wine, beer)",
        "Other",
      ],
    },
    recreationalOther: {
      type: String,
    },
    frequencyOfUse: {
      type: String,
      enum: ["Daily", "Rarely"],
    },
    methodsOfUse: [
      {
        type: String,
        enum: [
          "Ingestion (capsules, teas, tinctures, edibles)",
          "Inhalation (smoking, vaping)",
          "Topical (lotions, creams, balms)",
          "Aromatherapy (diffuser, scent)",
          "Other",
        ],
      },
    ],
    methodOther: {
      type: String,
    },
    sourceOfExtracts: {
      type: String,
      enum: [
        "Self-grown / self-made",
        "Purchased (dispensary, herbalist, health store)",
        "Gifted / shared",
        "Other",
      ],
    },
    sourceOther: {
      type: String,
    },
    plantInteractionCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("PlantInteraction", plantInteractionSchema);
