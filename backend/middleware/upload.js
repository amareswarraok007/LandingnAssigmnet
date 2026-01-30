const multer = require('multer');
const path = require('path');
const { configureCloudinary } = require('../config/cloudinary');

const cloudinaryEnabled = configureCloudinary();

const storage = cloudinaryEnabled
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '..', 'uploads'));
      },
      filename: (req, file, cb) => {
        const timestamp = Date.now();
        const ext = path.extname(file.originalname);
        cb(null, `${timestamp}-${file.fieldname}${ext}`);
      }
    });

const fileFilter = (req, file, cb) => {
  if (!file.mimetype.startsWith('image/')) {
    return cb(new Error('Only image uploads are allowed'), false);
  }
  return cb(null, true);
};

const upload = multer({ storage, fileFilter });

module.exports = { upload, cloudinaryEnabled };
