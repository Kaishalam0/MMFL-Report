const express = require("express");
const multer = require("multer");
const uploadController = require("../controllers/uploadController");
const { isAuthenticated } = require("../middleware/auth");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/upload", isAuthenticated, uploadController.getUpload);
router.post("/upload", isAuthenticated, upload.single("file"), uploadController.postUpload);

module.exports = router;