
const joi=require("joi");
const registerationFormUserValidation=async(user)=>{
    const schema=joi.object({
        name:joi.string().required(),
        email:joi.string().email().required(),
        phone:joi.string().min(10).max(10).required(),
        address:joi.string().required(),
        indos:joi.string().uppercase().required(),
        passport:joi.string().uppercase().required(),
        passportExpiry:joi.string().required(),
        cdc:joi.string().uppercase().required(),
        cdcExpiry:joi.string().required(),
        sid:joi.string().uppercase().required(),
        sidExpiry:joi.string().required(),
        gprYear:joi.string().required(),
        gprLocation:joi.string().required(),
        gprCertNo:joi.string().required(),
        gprIssueDate:joi.string().required(),
        basicSafetyCertNo:joi.string().required(),
        basicSafetyDate:joi.string().required(),
        basicSafetyLocation:joi.string().required(),
        stsdsdCertNo:joi.string().required(),
        stsdsdDate:joi.string().required(),
        stsdsdLocation:joi.string().required(),
        yellowFeverCertNo:joi.string().required(),
        yellowFeverDate:joi.string().required(),
        covidStatus:joi.string().required(),
        hscYear:joi.string().required(),
        hscPercent:joi.string().required(),
        college:joi.string().required(),
        resumePath:joi.string(),
        rank:joi.string().required(),
    });
    let valid = await schema
    .validateAsync(user, { abortEarly: false })
    .catch((error) => {
        console.log("err 123",error)
      return { error: error };
    });
  if (!valid || (valid && valid.error)) {
    let msg = [];
    for (let i of valid.error.details) {
        console.log(valid.error)
      msg.push(i.message);
    }
    return { error: msg };
  }
  return { data: valid };
};



const verifyOtpValidation=async(user)=>{
  const schema=joi.object({
    email:joi.string().email(),
    mobile:joi.string().min(10).max(10),
    otp:joi.string().min(4).max(4).required()
  })
  let valid = await schema
  .validateAsync(user, { abortEarly: false })
  .catch((error) => {
    return { error };
  });
if (!valid || (valid && valid.error)) {
  let msg = [];
  for (let i of valid.error.details) {
    msg.push(i.message);
  }
  return { error: msg };
}
return { data: valid };
}

const loginValidation=async(user)=>{
    const schema=joi.object({
        email:joi.string().email().required(),
        password:joi.string().required()
    })
    let valid = await schema
    .validateAsync(user, { abortEarly: false })
    .catch((error) => {
      return { error };
    });
  if (!valid || (valid && valid.error)) {
    let msg = [];
    for (let i of valid.error.details) {
      msg.push(i.message);
    }
    return { error: msg };
  }
  return { data: valid };
}




const createUserValidation=async(user)=>{
    const schema=joi.object({
      firstName:joi.string().required(),
      lastName:joi.string().required(),
      email:joi.string().email().required(),
      rank:joi.string().required(),
      password:joi.string().required()
    })
    let valid = await schema
    .validateAsync(user, { abortEarly: false })
    .catch((error) => {
      return { error };
    });
  if (!valid || (valid && valid.error)) {
    let msg = [];
    for (let i of valid.error.details) {
      msg.push(i.message);
    }
    return { error: msg };
  }
  return { data: valid };
}



const resetPasswordValidation=async(user)=>{
    const schema=joi.object({
        otp:joi.string().min(4).max(4).required(),
        password:joi.string().min(8).required()
    })
    let valid = await schema
    .validateAsync(user, { abortEarly: false })
    .catch((error) => {
      return { error };
    });
  if (!valid || (valid && valid.error)) {
    let msg = [];
    for (let i of valid.error.details) {
      msg.push(i.message);
    }
    return { error: msg };
  }
  return { data: valid };
}



module.exports={
  registerationFormUserValidation,loginValidation,verifyOtpValidation,resetPasswordValidation,
  createUserValidation
}