import { Course } from './types';

export const courseData: Course = {
  title: "Mastering the Art of Code",
  headline: "Unlock your full potential as a developer.",
  description: "A comprehensive journey from beginner to advanced concepts.",
  salesVideoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  bulletPoints: [
    "Build real-world projects from scratch",
    "Master advanced state management",
    "Deploy scalable applications",
    "Lifetime access and updates"
  ],
  price: 99,
  modules: [
    {
      id: "m1",
      title: "Module 1: The Fundamentals",
      lessons: [
        { id: "l1", title: "Introduction to the Course", videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", duration: "5:00" },
        { id: "l2", title: "Setting up your Environment", videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", duration: "12:30" }
      ]
    },
    {
      id: "m2",
      title: "Module 2: Advanced Techniques",
      lessons: [
        { id: "l3", title: "Deep Dive into Hooks", videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", duration: "18:45" },
        { id: "l4", title: "Performance Optimization", videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4", duration: "22:10" }
      ]
    }
  ]
};
