const express = require("express");
const dashboardController = require("../controllers/dashboardController");
const { isAuthenticated } = require("../middleware/auth");

const router = express.Router();

router.get("/dashboard", isAuthenticated, dashboardController.getDashboard);

module.exports = router;
