const User = require("../model/userModel.js");
const {ErrorHandler} = require("../utilis/ErrorHandler.js");
const generateToken = require("../utilis/generateToken.js");
const {sendResponse} = require("../utilis/sendResponse.js");
const paymentDetailModel=require("../model/paymentDetailModel.js");

const registerPaymentUser=async(req,res,next)=>{
    try{
        const {userId,utr,amount,imagePath}=req.body;
        const checkExistUtr=await paymentDetailModel.findOne({utr:utr});
        if(checkExistUtr){
            return next(new ErrorHandler("UTR already exists",400));
        }
        const user=await User.findById(userId);
        if(!user){
            return next(new ErrorHandler("User not found",400));
        }
        const finalImagePath = req.file ? req.file.path : "";
        const paymentDetail=await paymentDetailModel.create({userId,utr,amount,imagePath:finalImagePath,status:"pending"});
        if(!paymentDetail){
            return next(new ErrorHandler("Payment detail not created",400));
        }
        sendResponse({
            res,
            message: "Payment detail created successfully",
            data: paymentDetail,
          });
    }catch(error){
        console.log("Register Payment User Error:", error);
       return next(new ErrorHandler(error.message, 500));
    }
}


module.exports={
    registerPaymentUser
}