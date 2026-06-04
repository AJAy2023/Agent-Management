const express = require("express");
const router = express.Router();

const verifyUser = require("../middleware/verifyUser");
const isAdmin = require("../middleware/isAdmin");
const upload = require("../middleware/upload");

const uploadController = require("../controllers/uploadController");

router.post(
  "/",
  verifyUser,
  isAdmin,
  upload.single("file"),
  uploadController
);

module.exports = router;