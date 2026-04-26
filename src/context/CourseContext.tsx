'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface Course {
  _id: string;
  course_id: string;
  title: string;
  description: string;
  category: string;
  instructor: string;
  duration: string;
}

interface Recommendation {
  title: string;
  level: string;
  category: string;
}

interface CourseContextType {
  courses: Course[];
  recommendations: Recommendation[];
  isLoading: boolean;
  fetchCourses: () => Promise<void>;
  searchCourses: (query: string) => Promise<void>;
  getRecommendations: (topics: string[], skillLevel: string) => Promise<void>;
  uploadCSV: (file: File) => Promise<void>;
}

const CourseContext = createContext<CourseContextType | undefined>(undefined);

export const CourseProvider = ({ children }: { children: React.ReactNode }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Client-side caching using localStorage
  useEffect(() => {
    const cachedCourses = localStorage.getItem('courses_cache');
    if (cachedCourses) {
      setCourses(JSON.parse(cachedCourses));
    }
  }, []);

  const fetchCourses = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/courses');
      if (!response.ok) throw new Error('Failed to fetch courses');
      const data = await response.json();
      setCourses(data);
      // Update cache
      localStorage.setItem('courses_cache', JSON.stringify(data));
    } catch (error) {
      console.error('Fetch courses error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const searchCourses = async (query: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/courses/search?q=${query}`);
      if (!response.ok) throw new Error('Search failed');
      const data = await response.json();
      setCourses(data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getRecommendations = async (topics: string[], skillLevel: string) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topics, skillLevel }),
      });
      if (!response.ok) throw new Error('Failed to get recommendations');
      const data = await response.json();
      setRecommendations(data);
    } catch (error) {
      console.error('Recommendations error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const uploadCSV = async (file: File) => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('csvFile', file);

      const response = await fetch('/api/courses/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Upload failed');
      
      // Refresh courses after upload
      await fetchCourses();
    } catch (error) {
      console.error('Upload error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        recommendations,
        isLoading,
        fetchCourses,
        searchCourses,
        getRecommendations,
        uploadCSV,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const useCourses = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourses must be used within a CourseProvider');
  }
  return context;
};
