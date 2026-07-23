/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { courseData } from './data';
import { SalesScreen } from './components/SalesScreen';
import { CheckoutScreen } from './components/CheckoutScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { VideoPlayerScreen } from './components/VideoPlayerScreen';
import { LoginScreen } from './components/LoginScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { Lesson, UserState, Comment } from './types';

type ViewState = 'sales' | 'checkout' | 'dashboard' | 'player' | 'login' | 'profile';

export default function App() {
  const [view, setView] = useState<ViewState>('sales');
  const [userState, setUserState] = useState<UserState>({
    hasPurchased: false,
    progress: {},
    isLoggedIn: false
  });
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [comments, setComments] = useState<Record<string, Comment[]>>({
    'l1': [
      { id: '1', authorName: 'Alex Smith', authorAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', text: 'This introduction was really helpful! Any recommendations on books to read alongside this course?', timestamp: '2 days ago' },
      { id: '2', authorName: 'Sarah Johnson', authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', text: 'Clean Code by Robert C. Martin is a great follow-up.', timestamp: '1 day ago' }
    ]
  });

  const handleEnroll = () => {
    if (userState.hasPurchased) {
      setView('dashboard');
    } else {
      setView('checkout');
    }
  };

  const handlePurchaseComplete = () => {
    setUserState(prev => ({ ...prev, hasPurchased: true, isLoggedIn: true }));
    setView('dashboard');
  };

  const handleLoginSuccess = () => {
    // For this prototype, logging in grants access to the course dashboard
    setUserState(prev => ({ ...prev, hasPurchased: true, isLoggedIn: true }));
    setView('dashboard');
  };

  const handleUpdateProfile = (name: string, profilePicture: string) => {
    setUserState(prev => ({ ...prev, name, profilePicture }));
  };

  const handlePlayLesson = (lesson: Lesson) => {
    setCurrentLesson(lesson);
    setView('player');
  };

  const handleBackToDashboard = () => {
    setView('dashboard');
    setCurrentLesson(null);
  };

  const handleToggleComplete = (lessonId: string) => {
    setUserState(prev => ({
      ...prev,
      progress: {
        ...prev.progress,
        [lessonId]: !prev.progress[lessonId]
      }
    }));
  };

  const handleAddComment = (lessonId: string, text: string) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      authorName: userState.name || 'Student',
      authorAvatar: userState.profilePicture || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      text,
      timestamp: 'Just now'
    };
    setComments(prev => ({
      ...prev,
      [lessonId]: [...(prev[lessonId] || []), newComment]
    }));
  };

  return (
    <div className="font-sans antialiased text-gray-900">
      {view === 'sales' && (
        <SalesScreen 
          course={courseData}
          hasPurchased={userState.hasPurchased}
          onEnroll={handleEnroll}
          onGoToDashboard={() => setView('dashboard')}
          onLoginClick={() => setView('login')}
        />
      )}

      {view === 'login' && !userState.isLoggedIn && (
        <LoginScreen 
          onBack={() => setView('sales')}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {view === 'checkout' && !userState.hasPurchased && (
        <CheckoutScreen 
          course={courseData}
          onBack={() => setView('sales')}
          onPurchaseComplete={handlePurchaseComplete}
        />
      )}

      {view === 'dashboard' && userState.hasPurchased && (
        <DashboardScreen 
          course={courseData} 
          progress={userState.progress}
          onPlayLesson={handlePlayLesson}
          onBackToSales={() => setView('sales')}
          onGoToProfile={() => setView('profile')}
        />
      )}

      {view === 'profile' && userState.hasPurchased && (
        <ProfileScreen 
          userState={userState}
          course={courseData}
          onBack={() => setView('dashboard')}
          onUpdateProfile={handleUpdateProfile}
        />
      )}

      {view === 'player' && userState.hasPurchased && currentLesson && (
        <VideoPlayerScreen 
          course={courseData}
          currentLesson={currentLesson}
          progress={userState.progress}
          comments={comments[currentLesson.id] || []}
          onBack={handleBackToDashboard}
          onSelectLesson={handlePlayLesson}
          onToggleComplete={handleToggleComplete}
          onAddComment={handleAddComment}
        />
      )}
    </div>
  );
}
