const mongoose = require("mongoose");

const basicIdentitySchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // fullName: {
    //   type: String,
    // },
    dateOfBirth: {
      type: Date,
    },
    genderIdentity: {
      type: String,
      enum: ["Male", "female", "Non-binary", "Prefer not to say", "Other"],
    },
    genderOther: {
      type: String,
    },
    ethnicity: [
      {
        type: String,
        enum: [
          "White",
          "Black / African descent",
          "Hispanic / Latino",
          "Asian / Pacific Islander",
          "Native American / Indigenous",
          "Middle Eastern / North African",
          "Mixed race",
          "Other",
        ],
      },
    ],
    ethinicityOther: {
      type: String,
    },
    maritalStatus: {
      type: String,
      enum: [
        "Single",
        "Married",
        "Domestic Partnership",
        "Divorced",
        "Widowed",
        "other",
      ],
    },
    maritalStatusOther: {
      type: String,
    },
    numberOfChildren: {
      type: String,
      enum: ["None", "1", "2", "3", "4", "5+"],
    },
    agesOfchildren: [
      {
        type: String,
        enum: ["Infant (0-2)", "Child (3-12)", "Teen (13-19)", "Adult (18+)"],
      },
    ],
    basicIdentityCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BasicIdentity", basicIdentitySchema);
