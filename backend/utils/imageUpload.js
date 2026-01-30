const path = require('path');
const { cloudinary } = require('../config/cloudinary');

const buildLocalImageUrl = (req, filename) => {
  return `${req.protocol}://${req.get('host')}/uploads/${filename}`;
};

const streamToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'landing-admin' },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }
        resolve(result);
      }
    );
    stream.end(buffer);
  });
};

const resolveImageUrl = async ({ req, file, cloudinaryEnabled }) => {
  if (!file) {
    throw new Error('Image is required');
  }

  if (cloudinaryEnabled) {
    const result = await streamToCloudinary(file.buffer);
    return result.secure_url;
  }

  return buildLocalImageUrl(req, path.basename(file.path));
};

module.exports = { resolveImageUrl };
