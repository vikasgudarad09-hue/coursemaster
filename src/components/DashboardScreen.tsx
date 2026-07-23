import React from 'react';
import { Course, Lesson } from '../types';
import { PlayCircle, CheckCircle, ArrowLeft } from 'lucide-react';

interface Props {
  course: Course;
  progress: Record<string, boolean>;
  onPlayLesson: (lesson: Lesson) => void;
  onBackToSales: () => void;
  onGoToProfile: () => void;
}

export function DashboardScreen({ course, progress, onPlayLesson, onBackToSales, onGoToProfile }: Props) {
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedLessons = Object.values(progress).filter(Boolean).length;
  const progressPercentage = Math.round((completedLessons / totalLessons) * 100) || 0;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <button 
            onClick={onBackToSales}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Course Info
          </button>
          
          <button 
            onClick={onGoToProfile}
            className="flex items-center bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-200 text-gray-700 hover:text-indigo-600 hover:border-indigo-200 transition-all font-medium"
          >
            My Profile
          </button>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Dashboard</h1>
        <p className="text-gray-600 mb-8">{course.title}</p>

        {/* Progress Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex justify-between items-end mb-2">
            <h2 className="text-lg font-semibold text-gray-900">Course Progress</h2>
            <span className="text-indigo-600 font-bold">{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-indigo-600 h-3 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-500 mt-3">{completedLessons} of {totalLessons} lessons completed</p>
        </div>

        {/* Modules List */}
        <div className="space-y-6">
          {course.modules.map((module) => (
            <div key={module.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                <h3 className="text-xl font-bold text-gray-900">{module.title}</h3>
              </div>
              <ul className="divide-y divide-gray-100">
                {module.lessons.map((lesson) => {
                  const isCompleted = progress[lesson.id];
                  return (
                    <li 
                      key={lesson.id} 
                      onClick={() => onPlayLesson(lesson)}
                      className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 cursor-pointer transition-colors group"
                    >
                      <div className="flex items-center">
                        {isCompleted ? (
                          <CheckCircle className="w-6 h-6 text-green-500 mr-4" />
                        ) : (
                          <PlayCircle className="w-6 h-6 text-gray-400 group-hover:text-indigo-600 mr-4 transition-colors" />
                        )}
                        <span className={`text-lg ${isCompleted ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>
                          {lesson.title}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500">{lesson.duration}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
