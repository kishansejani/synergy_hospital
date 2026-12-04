const multer = require('multer');

const memoryStorage = multer.memoryStorage();
const maxSize = 5 * 1024 * 1024; 

const fileFilter = (req, file, cb) => {
  const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, JPG, PNG, WEBP allowed'), false);
  }
};

const upload = multer({
  storage: memoryStorage,
  limits: { fileSize: maxSize },
  fileFilter,
});

module.exports = { upload };
