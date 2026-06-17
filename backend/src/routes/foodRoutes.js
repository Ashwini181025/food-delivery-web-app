const express = require("express");
const router = express.Router();
const multer = require("multer");
const { getFoods, createFood } = require("../controllers/foodController");

const storage = multer.diskStorage({
  destination: function (req, file, cb) { cb(null, "../uploads"); },
  filename: function (req, file, cb) { cb(null, Date.now() + "-" + file.originalname); }
});
const upload = multer({ storage });

router.get("/", getFoods);
router.post("/", upload.single("image"), createFood);

module.exports = router;
