const Faq = require("../../models/faq");

//get all
const getAllFaqs = async (req, res) => {
  try {
    const faqs = await Faq.find({ status: true }).lean();
    res.status(200).json({
      status: "success",
      message: "FAQs fetched successfully",
        data: faqs,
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
  getAllFaqs,
};