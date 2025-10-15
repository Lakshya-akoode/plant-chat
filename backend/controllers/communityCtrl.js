const Community = require("../models/community");
const LikeOrDislike = require("../models/likeOrDislike");

//create
const createComment = async (req, res) => {
  try {
    const { userId, comment } = req.body;
    if (!userId || !comment) {
      return res.status(400).json({
        status: "error",
        message: "user and comment are required",
        timestamp: new Date().toISOString(),
      });
    }

    const community = await Community.create({
      user: userId,
      comment,
      status: true,
    });
    res.status(201).json({
      status: "success",
      message: "comment added successfully",
      data: community,
      timestamp: new Date().toISOString,
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

//get all community
const getAllCommunity = async (req, res) => {
  try {
    let limit = 10;
    let page = 1;

    if (req.query.limit) limit = parseInt(req.query.limit);
    if (req.query.page) page = parseInt(req.query.page);

    const [communityDocs, totalCount] = await Promise.all([
      Community.find()
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Community.countDocuments(),
    ]);

    for (const comment of communityDocs) {
      comment.likes = await LikeOrDislike.countDocuments({
        comment: comment._id,
        type: "like",
      });

      comment.dislikes = await LikeOrDislike.countDocuments({
        comment: comment._id,
        type: "dislike",
      });
    }

    res.status(200).json({
      status: "success",
      message: "Community fetched successfully",
      items: communityDocs,
      totalCount: totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch community data",
      code: 500,
      errors: e.message,
      timestamp: new Date().toISOString(),
    });
  }
};

//get by id
const getCommunityById = async (req, res) => {
  try {
    const community = await Community.findById(req.params.id);
    if (!community) {
      return res.status(404).json({
        status: "error",
        message: "community not found",
        timestamp: new Date().toISOString(),
      });
    }
    return res.status(200).json({
      status: "success",
      message: "community fetched successfully",
      data: community,
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

//update
const updateCommunity = async (req, res) => {
  try {
    const community = await Community.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!community) {
      return res.status(404).json({
        status: "error",
        message: "community not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }
    return res.status(200).json({
      status: "success",
      message: "community updated successfully",
      data: community,
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

//delete community
const deleteCommunity = async (req, res) => {
  try {
    const community = await Community.findByIdAndDelete(req.params.id);
    if (!community) {
      return res.status(404).json({
        status: "success",
        message: "community not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }
    res.status(200).json({
      status: "success",
      message: "community deleted successfully",
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

module.exports = {
  createComment,
  getAllCommunity,
  getCommunityById,
  updateCommunity,
  deleteCommunity,
};
