const express = require("express");
const { registerationFormUser, loginUser, createUser } = require("../controller/authController.js");
const {registerPaymentUser, createRequestMessage} = require("../controller/projectController.js");
const { upload } = require("../utilis/uploadFile.js");
const router = express.Router();







router.get("/registeration-user", registerationFormUser);
router.post("/login-user", loginUser);
router.post("/create-user", createUser);








// payment detail route
router.post("/submit-payment",upload.single('imagePath'), registerPaymentUser);
router.post("/request-message", createRequestMessage);






const axios = require("axios");
const FormData = require("form-data");
const multer = require("multer");

// 🔥 SIMPLE MEMORY STORAGE (IMPORTANT)
const storage = multer.memoryStorage();

const uploadResume = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});


router.post("/upload", uploadResume.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const formData = new FormData();

    formData.append("resume", req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    const response = await axios.post(
      "https://resumate.duckdns.org/api/resumes",
      formData,
      {
        headers: formData.getHeaders(), // ✅ bas itna hi
      }
    );

    return res.json(response.data);

  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({
      error: "Upload failed",
      details: err.response?.data || err.message,
    });
  }
});

router.get("/upload/:jobId", async (req, res) => {
  try {
    const { jobId } = req.params;

    const response = await axios.get(
      `https://resumate.duckdns.org/api/resumes/${jobId}/status`
    );

    console.log("API Response:", response.data);

    // ✅ Sirf ek hi response bhejna hai
    return res.json(response.data);

  } catch (err) {
    console.error(err.response?.data || err.message);

    return res.status(500).json({
      error: "Status fetch failed",
      details: err.response?.data || err.message,
    });
  }
});



module.exports = router;