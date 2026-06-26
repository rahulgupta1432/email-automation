const express = require("express");
const { registerationFormUser } = require("../controller/authController.js");
const router = express.Router();


router.get("/registeration-user", registerationFormUser);


module.exports = router;