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


module.exports = router;