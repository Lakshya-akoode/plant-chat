const Community = require("../models/community");

//create
const createComment = async (req, res) => {
  try {
    const { user, comment } = req.body;
    if(!user || !comment){
        return res.status(400).json({
            status:"error"
        })
    }

    const community = await Community.create(req.body);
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

module.exports = {
  createComment,
};
