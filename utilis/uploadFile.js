const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Function to generate hashed filename
const generateHashedFileName = (fileName, timestamp) => {
  const hash = crypto.createHash('sha256');
  hash.update(fileName + timestamp);
  const hashedFileName = hash.digest('hex');
  const fileExtension = path.extname(fileName);
  return hashedFileName + fileExtension;
};

// Configure multer storage for Cloudinary
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    const timestamp = Date.now().toString();
    const hashedFileName = generateHashedFileName(file.originalname, timestamp);

    return {
      public_id: `seaconnect${hashedFileName}`,
      resource_type: 'auto',
    };
  },
});

// Initialize multer
const upload = multer({ storage });

// Upload function (buffer based)
const uploadFile = async (file) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: 'auto' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );

    uploadStream.end(file.buffer);
  });
};

// Exports
module.exports = {
  upload,
  generateHashedFileName,
  uploadFile,
};