const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { createEnquiry, getUnclaimedLeads, claimLead, getMyLeads } = require("../controllers/enquiryController");

router.post("/form", createEnquiry);       // public
router.get("/unclaimed", auth, getUnclaimedLeads);
router.post("/claim/:id", auth, claimLead);
router.get("/my-leads", auth, getMyLeads);

module.exports = router;
