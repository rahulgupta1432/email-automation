const express = require("express");
const { registerationFormUser, loginUser, createUser } = require("../controller/authController.js");
const router = express.Router();


router.get("/registeration-user", registerationFormUser);
router.post("/login-user", loginUser);
router.post("/create-user", createUser);

module.exports = router;