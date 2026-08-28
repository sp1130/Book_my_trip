const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');



//configure 
cloudinary.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.CLOUD_API_KEY,
    api_secret:process.env.CLOUD_API_SECRET

});

//define strogae
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'BookMyTrip_DEV',
    allowed_formats:["png","jpg","jpeg"],
  },
});

module.exports = {
    cloudinary,
    storage
};