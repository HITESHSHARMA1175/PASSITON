require('dotenv').config({ path: './.env' });
const cloudinary = require('cloudinary').v2;
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

(async () => {
  try {
    console.log('cloud_name present?', !!cloudinary.config().cloud_name);
    const res = await cloudinary.uploader.upload('https://res.cloudinary.com/demo/image/upload/sample.jpg', { folder: 'passiton/test' });
    console.log('upload ok', res.secure_url);
  } catch (err) {
    console.error('test upload error', err);
  }
})();
