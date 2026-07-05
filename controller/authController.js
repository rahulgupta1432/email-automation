const { loginValidation, registerationFormUserValidation, verifyOtpValidation, createUserValidation } = require("../helper/validation.js");
// import { loginValidation, registerationFormUserValidation, registerUserValidation, verifyOtpValidation } from "../helper/validation.js";
const User = require("../model/userModel.js");
const {ErrorHandler} = require("../utilis/ErrorHandler.js");
const generateToken = require("../utilis/generateToken.js");
const {sendResponse} = require("../utilis/sendResponse.js");
const bcrypt = require("bcrypt");



const loginUser=async(req,res,next)=>{
    try {
        const { email,password } = req.body;
        const valid=await loginValidation(req.body);
        if(!valid||(valid&&valid.error)){
            return next(new ErrorHandler(valid.error,400));
        }
        const user=await User.findOne({email:email});
        if(!user){
            return next(new ErrorHandler("User not found",400));
        }
        const checkPassword=await bcrypt.compare(password,user.password);
        if(!checkPassword){
            return next(new ErrorHandler("Password Is Incorrect",400));
        }
        const token=await generateToken(user.id,user.role,user.tokenVersion);
        user.password=undefined;
        const data={...user.toObject(),token}
        sendResponse({
            res,
            message: "User Login Successfully",
            data: data,
          });
    }catch(error){
      console.log("Login Error:", error);
        return next(new ErrorHandler(error.message,500));
    }
}



const createUser=async(req,res,next)=>{
    try {
        const { firstName, lastName,email,rank,password } = req.body;
        const valid=await createUserValidation(req.body);
        if(!valid||(valid&&valid.error)){
            return next(new ErrorHandler(valid.error,400));
        }
        const checkExistUser=await User.findOne({email:email});
        if(checkExistUser){
          return next(new ErrorHandler("User already exists",400));
        }
        const checkPassword=await bcrypt.hash(password,10);
        if(!checkPassword){
          return next(new ErrorHandler("Password Is Incorrect",400));
        }
        const user=await User.create({firstName,lastName,email,rank,password:checkPassword});
        const token=await generateToken(user.id,user.role,user.tokenVersion);
        user.password=undefined;
        const data={...user.toObject(),token}
        sendResponse({
            res,
            message: "User Create Successfully",
            data: data,
          });
    }catch(error){
        return next(new ErrorHandler(error.message,500));
    }
}



const registerationFormUser = async (req, res, next) => {
  try {
    const {
      name,
      email,
      phone,
      address,

      indos,
      passport,
      passportExpiry,

      cdc,
      cdcExpiry,

      sid,
      sidExpiry,

      gprYear,
      gprLocation,
      gprCertNo,
      gprIssueDate,

      basicSafetyCertNo,
      basicSafetyDate,
      basicSafetyLocation,

      stsdsdCertNo,
      stsdsdDate,
      stsdsdLocation,

      yellowFeverDate,
      covidStatus,

      hscYear,
      hscPercent,
      college,

      resumePath,
      rank
    } = req.body;

    // ✅ VALIDATION
    const valid = await registerationFormUserValidation(req.body);

    if (!valid || valid.error) {
      return next(new ErrorHandler(valid.error, 400));
    }

    // ✅ DUPLICATE CHECK
    const existingUser = await User.findOne({
      $or: [
        { email: email || null },
        { phone: phone || null }
      ]
    });

    if (existingUser) {
      return next(new ErrorHandler("User already exists", 400));
    }

    // ✅ CREATE USER
    const user = await User.create({
      name,
      email,
      phone,
      address,

      indos,
      passport,
      passportExpiry,

      cdc,
      cdcExpiry,

      sid,
      sidExpiry,

      gprYear,
      gprLocation,
      gprCertNo,
      gprIssueDate,

      basicSafetyCertNo,
      basicSafetyDate,
      basicSafetyLocation,

      stsdsdCertNo,
      stsdsdDate,
      stsdsdLocation,

      yellowFeverDate,
      covidStatus,

      hscYear,
      hscPercent,
      college,

      resumePath,
    rank
    });
    if (!user) {
        return next(new ErrorHandler("Failed to create user", 500));
    }

    sendResponse({
      res,
      message: "User Registered Successfully",
      data: user
    });

  } catch (error) {
    console.log("Register Error:", error);
    return next(new ErrorHandler(error.message, 500));
  }
};


module.exports = {  
    loginUser,
    registerationFormUser,
    createUser
}