const express = require('express');
const router = express.Router();
const { uploadCourses, getCourses, searchCourses } = require('../controllers/courseController');
const multer = require('multer');

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ storage });

// Course routes
router.post('/upload', upload.single('csvFile'), uploadCourses);
router.get('/', getCourses);
router.get('/search', searchCourses);

module.exports = router;