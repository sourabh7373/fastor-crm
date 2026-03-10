const Enquiry = require("../models/Enquiry");

exports.createEnquiry = async (req, res) => {
  const { name, email, course } = req.body;
  try {
    const enquiry = await Enquiry.create({ name, email, course });
    res.status(201).json(enquiry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUnclaimedLeads = async (req, res) => {
  try {
    const leads = await Enquiry.find({ claimedBy: null });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.claimLead = async (req, res) => {
  const { id } = req.params;
  try {
    const enquiry = await Enquiry.findOne({ _id: id, claimedBy: null });
    if(!enquiry) return res.status(404).json({ message: "Lead not available" });

    enquiry.claimedBy = req.employee._id;
    await enquiry.save();
    res.json(enquiry);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyLeads = async (req, res) => {
  try {
    const leads = await Enquiry.find({ claimedBy: req.employee._id });
    res.json(leads);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};
