const Course = require('../models/Course');
const { getRedisClient } = require('../config/redis');
const { parseCSV } = require('../utils/csvParser');
const fs = require('fs');

// Upload courses from CSV
exports.uploadCourses = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const results = await parseCSV(req.file.path);
    
    try {
      // Insert all courses
      await Course.insertMany(results);
      
      // Clear cache since we have new data
      const redisClient = getRedisClient();
      if (redisClient) {
        await redisClient.del('courses_all');
      }
      
      // Remove uploaded file
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      
      res.status(201).json({ 
        message: 'Courses uploaded successfully',
        count: results.length
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error saving courses' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error processing file' });
  }
};

// Get all courses with Redis caching
exports.getCourses = async (req, res) => {
  try {
    const redisClient = getRedisClient();
    
    // Check cache first if Redis is available
    if (redisClient) {
      const cachedCourses = await redisClient.get('courses_all');
      if (cachedCourses) {
        return res.json(JSON.parse(cachedCourses));
      }
    }
    
    // If not in cache or Redis not available, get from database
    const courses = await Course.find();
    
    // Store in Redis with expiry (1 hour) if available
    if (redisClient) {
      await redisClient.setEx('courses_all', 3600, JSON.stringify(courses));
    }
    
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Search courses with Redis caching
exports.searchCourses = async (req, res) => {
  try {
    const query = req.query.q?.toLowerCase().trim() || '';
    if (!query) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const redisClient = getRedisClient();
    const cacheKey = `courses_search_${query}`;
    
    // Check cache first if Redis is available
    if (redisClient) {
      const cachedResults = await redisClient.get(cacheKey);
      if (cachedResults) {
        return res.json(JSON.parse(cachedResults));
      }
    }
    
    // If not in cache or Redis not available, search database
    const courses = await Course.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { category: { $regex: query, $options: 'i' } },
        { instructor: { $regex: query, $options: 'i' } }
      ]
    });
    
    // Store in Redis with expiry (1 hour) if available
    if (redisClient) {
      await redisClient.setEx(cacheKey, 3600, JSON.stringify(courses));
    }
    
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};