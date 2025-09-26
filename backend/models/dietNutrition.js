const mongoose = require("mongoose");

const dietNutritionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    dietStyle: {
      type: String,
      enum: [
        "Omnivore",
        "Vegetarian",
        "Vegan",
        "Pescatarian",
        "Paleo",
        "Keto",
        "Mediterranean",
        "Gluten-free",
        "Other",
      ],
    },

    dietStyleOther: {
      type: String,
    },

    primaryProteinSources: {
      type: String,
      enum: [
        "Meat",
        "Fish / Seafood",
        "Plant-based (tofu, legumes, soy, seitan)",
        "Mixed",
        "Other",
      ],
    },

    proteinOther: {
      type: String,
    },

    cookingHabits: {
      type: String,
      enum: [
        "Mostly home-cooked",
        "Mostly takeout / restaurant",
        "Balanced mix",
        "Other",
      ],
    },

    cookingOther: {
      type: String,
    },

    caffeineIntake: {
      type: String,
      enum: [
        "None",
        "Occasionally (1-2x/week)",
        "Daily (1-2 cups)",
        "Daily (3+ cups)",
      ],
    },

    waterIntake: {
      type: String,
      enum: ["<1L", "1-2L", "2-3L", "3L+"],
    },

    favoriteFoodCategories: [
      {
        type: String,
        enum: [
          "Fresh fruits",
          "Leafy greens",
          "Grains",
          "Legumes",
          "Meat",
          "Dairy",
          "Sugary snacks",
          "Fried foods",
          "Other",
        ],
      },
    ],

    favoriteFoodOther: {
      type: String,
    },

    supplementUse: {
      type: String,
      enum: ["Yes", "No"],
    },

    supplementTypes: [
      {
        type: String,
        enum: [
          "Multivitamins",
          "Omega-3 / Fish oils",
          "Probiotics",
          "Herbal blends (turmeric, holy basil, etc.)",
          "Adaptogens (ashwagandha, rhodiola, etc.)",
          "Amino acids / Protein powders",
          "CBD / Hemp supplements",
          "Other",
        ],
      },
    ],

    supplementOther: {
      type: String,
    },
    dietNutritionCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("DietNutrition", dietNutritionSchema);
