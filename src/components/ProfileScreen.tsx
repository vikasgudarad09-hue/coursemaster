import React, { useState } from 'react';
import { ArrowLeft, User, Camera, BookOpen, Award, Calendar, Download, CheckCircle } from 'lucide-react';
import { UserState, Course } from '../types';

interface Props {
  userState: UserState;
  course: Course;
  onBack: () => void;
  onUpdateProfile: (name: string, profilePicture: string) => void;
}

export function ProfileScreen({ userState, course, onBack, onUpdateProfile }: Props) {
  const [name, setName] = useState(userState.name || 'Student');
  const [profilePicture, setProfilePicture] = useState(userState.profilePicture || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80');
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    onUpdateProfile(name, profilePicture);
    setIsEditing(false);
  };

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedLessons = Object.values(userState.progress).filter(Boolean).length;
  const isCourseCompleted = totalLessons > 0 && completedLessons === totalLessons;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col py-12 px-6">
      <div className="max-w-4xl mx-auto w-full">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors font-medium mb-8"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Dashboard
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Details Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-6 text-center">
              <div className="relative inline-block mb-4">
                <img 
                  src={profilePicture} 
                  alt="Profile" 
                  className="w-32 h-32 rounded-full object-cover border-4 border-indigo-50 shadow-sm"
                />
                {isEditing && (
                  <button className="absolute bottom-0 right-0 bg-indigo-600 text-white p-2 rounded-full shadow-lg hover:bg-indigo-700 transition-colors">
                    <Camera className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 text-left">Display Name</label>
                    <input 
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="block w-full rounded-xl border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border p-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 text-left">Profile Image URL</label>
                    <input 
                      type="text"
                      value={profilePicture}
                      onChange={(e) => setProfilePicture(e.target.value)}
                      className="block w-full rounded-xl border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border p-2"
                    />
                  </div>
                  <button 
                    onClick={handleSave}
                    className="w-full bg-indigo-600 text-white font-medium py-2 rounded-xl hover:bg-indigo-700 transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-gray-900">{userState.name || 'Student'}</h2>
                  <p className="text-gray-500 mb-6">Student</p>
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="w-full bg-gray-100 text-gray-700 font-medium py-2 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    Edit Profile
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Activity & Milestones */}
          <div className="md:col-span-2 space-y-8">
            {isCourseCompleted && (
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-lg border border-transparent overflow-hidden p-8 text-white relative">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-2 flex items-center">
                    <CheckCircle className="w-8 h-8 mr-3 text-green-300" />
                    Course Completed!
                  </h3>
                  <p className="text-indigo-100 mb-6">
                    Congratulations on completing "{course.title}". Your certificate is ready.
                  </p>
                  <button className="flex items-center bg-white text-indigo-700 hover:bg-gray-50 font-bold py-3 px-6 rounded-xl transition-colors shadow-sm">
                    <Download className="w-5 h-5 mr-2" />
                    Download Certificate
                  </button>
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <BookOpen className="w-6 h-6 mr-3 text-indigo-600" />
                Enrollment History
              </h3>
              <div className="space-y-4">
                {userState.hasPurchased ? (
                  <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                    <div>
                      <h4 className="font-bold text-gray-900">Mastering the Art of Code</h4>
                      <p className="text-sm text-gray-500">Enrolled on {new Date().toLocaleDateString()}</p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">Active</span>
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">No active enrollments yet.</p>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Award className="w-6 h-6 mr-3 text-amber-500" />
                Upcoming Milestones
              </h3>
              <div className="space-y-4">
                <div className="flex items-start p-4 border border-gray-100 rounded-xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 bottom-0 w-1 bg-amber-400"></div>
                  <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                    <Calendar className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Complete Module 1 Quiz</h4>
                    <p className="text-sm text-gray-500 mb-2">Test your knowledge on the fundamentals of the course before moving forward.</p>
                    <span className="text-xs font-semibold text-amber-600 uppercase tracking-wide">Due in 2 days</span>
                  </div>
                </div>

                <div className="flex items-start p-4 border border-gray-100 rounded-xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 bottom-0 w-1 bg-gray-200"></div>
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                    <Calendar className="w-5 h-5 text-gray-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Build Your First Project</h4>
                    <p className="text-sm text-gray-500 mb-2">Apply what you've learned to build a simple interactive application.</p>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Next week</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
