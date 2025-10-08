const SocialConsumerSubstanceUse = require("../../models/socialConsumerSubstanceUse");

// create
const createSocialConsumerSubstanceUse = async (req, res) => {
  try {
    console.log("req.body");
    console.log(req.body);
    
    // Parse JSON strings for arrays and objects
    const processedBody = { ...req.body };
    
    try {
      // Handle communityInvolvement field (array)
      if (processedBody.communityInvolvement && typeof processedBody.communityInvolvement === 'string') {
        processedBody.communityInvolvement = JSON.parse(processedBody.communityInvolvement);
      }
      
      // Handle healthProducts field (array)
      if (processedBody.healthProducts && typeof processedBody.healthProducts === 'string') {
        processedBody.healthProducts = JSON.parse(processedBody.healthProducts);
      }
      
      // Handle boolean fields
      if (processedBody.socialConsumerSubstanceUseCompleted !== undefined) {
        processedBody.socialConsumerSubstanceUseCompleted = processedBody.socialConsumerSubstanceUseCompleted === 'true' || processedBody.socialConsumerSubstanceUseCompleted === true;
      }
    } catch (parseError) {
      console.log("JSON Parse Error:", parseError);
      return res.status(400).json({
        status: "error",
        message: "Invalid JSON format in request data",
        code: 400,
        errors: parseError.message,
        timestamp: new Date().toISOString(),
      });
    }
    
    console.log("processedBody after parsing:");
    console.log(processedBody);
    
    const { userId } = processedBody;

    let socialConsumerSubstanceUse = await SocialConsumerSubstanceUse.findOne({
      userId,
    });
    if (socialConsumerSubstanceUse) {
      socialConsumerSubstanceUse =
        await SocialConsumerSubstanceUse.findOneAndUpdate(
          { userId },
          processedBody,
          { new: true }
        );
      return res.status(200).json({
        status: "success",
        message: "Social Consumer Substance Use updated successfully",
        data: socialConsumerSubstanceUse,
        timestamp: new Date().toISOString(),
      });
    }

    socialConsumerSubstanceUse = await SocialConsumerSubstanceUse.create(
      processedBody
    );
    res.status(201).json({
      status: "success",
      message: "Social Consumer Substance Use created successfully",
      data: socialConsumerSubstanceUse,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error creating/updating social consumer substance use:", error);
    res.status(500).json({
      status: "error",
      message: "Invalid request parameters",
      code: 400,
      errors: error.errors || error.message,
      timestamp: new Date().toISOString(),
    });
  }
};

// get by id
const getSocialConsumerSubstanceUseById = async (req, res) => {
  try {
    const { userId } = req.params;
    const socialConsumerSubstanceUse = await SocialConsumerSubstanceUse.findOne(
      { userId }
    );
    if (!socialConsumerSubstanceUse)
      return res.status(404).json({
        status: "error",
        message: "Social Consumer Substance Use not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: socialConsumerSubstanceUse,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error",
      code: 500,
      errors: err.errors,
      timestamp: new Date().toISOString(),
    });
  }
};

// update
const updateSocialConsumerSubstanceUse = async (req, res) => {
  try {
    const socialConsumerSubstanceUse =
      await SocialConsumerSubstanceUse.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
    if (!socialConsumerSubstanceUse)
      return res.status(404).json({
        status: "error",
        message: "Social Consumer Substance Use not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Social Consumer Substance Use updated successfully",
      data: socialConsumerSubstanceUse,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Invalid request parameters",
      code: 400,
      errors: err.errors,
      timestamp: new Date().toISOString(),
    });
  }
};

module.exports = {
  createSocialConsumerSubstanceUse,
  getSocialConsumerSubstanceUseById,
  updateSocialConsumerSubstanceUse,
};
