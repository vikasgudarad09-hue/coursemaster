import React from 'react';
import { Course } from '../types';
import { CheckCircle2 } from 'lucide-react';

interface Props {
  course: Course;
  hasPurchased: boolean;
  onEnroll: () => void;
  onGoToDashboard: () => void;
  onLoginClick: () => void;
}

export function SalesScreen({ course, hasPurchased, onEnroll, onGoToDashboard, onLoginClick }: Props) {
  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <header className="w-full bg-white border-b border-gray-200 py-4 px-6 flex justify-between items-center z-10 relative">
        <div className="font-bold text-xl text-indigo-600 tracking-tight">CourseMaster</div>
        {!hasPurchased && (
          <button 
            onClick={onLoginClick} 
            className="text-gray-600 hover:text-indigo-600 font-medium transition-colors text-sm"
          >
            Student Login
          </button>
        )}
      </header>

      {/* VSL Container */}
      <div className="bg-slate-900 w-full aspect-video relative flex items-center justify-center overflow-hidden">
        <video 
          className="w-full h-full object-cover"
          controls
          poster="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200"
        >
          <source src={course.salesVideoUrl} type="video/mp4" />
        </video>
      </div>

      <div className="max-w-3xl mx-auto px-6 pt-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4">
          {course.headline}
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          {course.description}
        </p>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">What you'll learn</h2>
          <ul className="space-y-4">
            {course.bulletPoints.map((point, index) => (
              <li key={index} className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-indigo-600 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-lg text-gray-700">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="hidden sm:block">
            <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Total Investment</p>
            <p className="text-2xl font-bold text-gray-900">${course.price}</p>
          </div>
          {hasPurchased ? (
            <button 
              onClick={onGoToDashboard}
              className="flex-1 sm:ml-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg text-base transition-colors shadow-lg"
            >
              Go to Dashboard
            </button>
          ) : (
            <button 
              onClick={onEnroll}
              className="flex-1 sm:ml-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg text-base transition-colors shadow-lg"
            >
              Enroll Now - Instant Access
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
