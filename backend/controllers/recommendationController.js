// Mock Gemini AI Course Recommendations
exports.getRecommendations = async (req, res) => {
  try {
    const { topics, skillLevel } = req.body;

    // Validate input
    if (!topics || !Array.isArray(topics) || topics.length === 0) {
      return res.status(400).json({ message: 'Topics array is required' });
    }
    
    if (!skillLevel) {
      return res.status(400).json({ message: 'Skill level is required' });
    }

    // In a real implementation, we would call Gemini API here
    // For this assessment, we're returning a mock response
    
    // Mock response based on input
    const mockRecommendations = [
      {
        title: `Advanced ${topics[0]} Development`,
        level: skillLevel,
        category: 'Web Development'
      },
      {
        title: `${topics[0]} Fundamentals for ${skillLevel} Developers`,
        level: skillLevel,
        category: 'Programming'
      },
      {
        title: `Mastering ${topics.length > 1 ? topics[1] : 'Backend'} with ${topics[0]}`,
        level: skillLevel,
        category: 'Software Engineering'
      }
    ];

    res.json(mockRecommendations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};