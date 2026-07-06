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

    // Step 1: Upload
    const formData = new FormData();
    formData.append("resume", req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    const uploadResponse = await axios.post(
      "https://resumate.duckdns.org/api/resumes",
      formData,
      {
        headers: formData.getHeaders(),
      }
    );

    console.log("Upload Response:", uploadResponse.data);

    const jobId = uploadResponse.data.jobId;
    console.log("Job ID:", jobId);

    // Step 2: Wait + Poll (simple version)
    let result = null;

    for (let i = 0; i < 10; i++) { // max 10 tries
      await new Promise(resolve => setTimeout(resolve, 2000)); // 2 sec wait

      const statusResponse = await axios.get(
        `https://resumate.duckdns.org/api/resumes/${jobId}/status`
      );

      if (statusResponse.data.status === "completed") {
        result = statusResponse.data;
        break;
      }
    }
    console.log("Final Result:", result);

    // Step 3: Response
    return res.json({
      jobId,
      result: result || "Still processing"
    });

  } catch (err) {
    console.log(err.response?.data || err.message);

    return res.status(500).json({
      error: "Upload failed",
      details: err.response?.data || err.message,
    });
  }
});

module.exports = router;