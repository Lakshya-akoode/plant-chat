const Community = require("../../models/community.js");
const Reaction = require("../../models/likeOrDislike.js");

//add comment
const addComment = async (req, res) => {
  try {
    const { userId, comment } = req.body;

    const newComment = await Community.create({
      user: userId,
      comment,
    });

    res.status(201).json({
      status: "success",
      message: "Comment added successfully",
      data: newComment,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

// like or dislike comment
const reactToComment = async (req, res) => {
  try {
    const { userId, type } = req.body;
    const { commentId } = req.params;

    const comment = await Community.findById(commentId);
    if (!comment)
      return res.status(404).json({
        status: "error",
        message: "Comment not found",
        code: 404,
        timestamp: new Date().toISOString,
      });

    const existingReaction = await Reaction.findOne({
      user: userId,
      comment: commentId,
    });

    if (existingReaction) {
      if (existingReaction.type === type) {
        await existingReaction.deleteOne();
        return res.status(200).json({
          status: "success",
          message: `Removed ${type}`,
          timestamp: new Date().toISOString(),
        });
      } else {
        existingReaction.type = type;
        await existingReaction.save();
        return res.status(200).json({
          status: "success",
          message: `Changed reaction to ${type}`,
          timestamp: new Date().toISOString(),
        });
      }
    } else {
      await Reaction.create({ user: userId, comment: commentId, type });
      return res.status(201).json({
        status: "success",
        message: `Added ${type}`,
        timestamp: new Date().toISOString(),
      });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error reacting to comment", error: error.message });
  }
};

//get all
const getAllComments = async (req, res) => {
  try {
    const comments = await Community.find()
      .populate("user", "name")
      .populate({
        path: "likesDislikes",
        populate: {
          path: "user",
          model: "User",
          select: "name",
        },
      });

    res.status(200).json({
      status: "success",
      message: "comments fetched successfully",
      data: comments,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      message: error.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

// const getAllComments = async (req, res) => {
//   try {
//     const loggedInUserId = req.user._id;

//     const comments = await Community.find()
//       .populate("user", "name")
//       .populate({
//         path: "likesDislikes",
//         populate: {
//           path: "user",
//           model: "User",
//           select: "name",
//         },
//       });

//     const commentData = [];

//     for (const comment of comments) {
//       let totalLikes = 0;
//       let totalDislikes = 0;
//       let userReaction = null;
//       const likedUsers = [];
//       const dislikedUsers = [];

//       for (const reaction of comment.likesDislikes) {
//         if (reaction.type === "like") {
//           totalLikes++;
//           if (reaction.user)
//             likedUsers.push({
//               _id: reaction.user._id,
//               name: reaction.user.name,
//             });
//         }
//         if (reaction.type === "dislike") {
//           totalDislikes++;
//           if (reaction.user)
//             dislikedUsers.push({
//               _id: reaction.user._id,
//               name: reaction.user.name,
//             });
//         }

//         if (
//           reaction.user &&
//           reaction.user._id.toString() === loggedInUserId.toString()
//         ) {
//           userReaction = reaction.type;
//         }
//       }

//       commentData.push({
//         _id: comment._id,
//         user: comment.user,
//         comment: comment.comment,
//         createdAt: comment.createdAt,
//         totalLikes,
//         totalDislikes,
//         userReaction,
//         likedUsers,
//         dislikedUsers,
//       });
//     }

//     res.status(200).json({
//       status: "success",
//       message: "comments fetched successfully",
//       data: commentData,
//       timestamp: new Date().toISOString(),
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       status: "error",
//       message: error.message,
//       code: 500,
//       timestamp: new Date().toISOString(),
//     });
//   }
// };

module.exports = {
  addComment,
  reactToComment,
  getAllComments,
};
