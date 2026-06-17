const express = require("express");
const transactionController = require("../controllers/transactionController");
const { isAuthenticated } = require("../middleware/auth");

const router = express.Router();

router.get("/transactions", isAuthenticated, transactionController.getTransactions);

module.exports = router;
