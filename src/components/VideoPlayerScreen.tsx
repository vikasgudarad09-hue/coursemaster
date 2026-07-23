import React, { useState } from 'react';
import { Course, Lesson, Comment } from '../types';
import { ArrowLeft, CheckCircle2, Circle, MessageSquare, Send } from 'lucide-react';

interface Props {
  course: Course;
  currentLesson: Lesson;
  progress: Record<string, boolean>;
  comments: Comment[];
  onBack: () => void;
  onSelectLesson: (lesson: Lesson) => void;
  onToggleComplete: (lessonId: string) => void;
  onAddComment: (lessonId: string, text: string) => void;
}

export function VideoPlayerScreen({ 
  course, 
  currentLesson, 
  progress, 
  comments,
  onBack, 
  onSelectLesson,
  onToggleComplete,
  onAddComment
}: Props) {
  const isCompleted = progress[currentLesson.id];
  const [newComment, setNewComment] = useState('');

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onAddComment(currentLesson.id, newComment.trim());
    setNewComment('');
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-white">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        <div className="p-4 border-b border-gray-200 flex items-center">
          <button 
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Dashboard
          </button>
        </div>
        
        {/* Video Player */}
        <div className="bg-black w-full aspect-video flex-shrink-0 relative">
          <video 
            key={currentLesson.id}
            className="w-full h-full"
            controls
            autoPlay
          >
            <source src={currentLesson.videoUrl} type="video/mp4" />
          </video>
        </div>

        {/* Lesson Details */}
        <div className="p-8 max-w-4xl w-full mx-auto">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{currentLesson.title}</h1>
              <p className="text-gray-500">Duration: {currentLesson.duration}</p>
            </div>
            <button 
              onClick={() => onToggleComplete(currentLesson.id)}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                isCompleted 
                  ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  Completed
                </>
              ) : (
                'Mark as Complete'
              )}
            </button>
          </div>
          
          <div className="prose max-w-none text-gray-600 mb-12">
            <p>
              In this lesson, we will cover {currentLesson.title}. Please make sure to follow along with the examples provided in the video.
            </p>
          </div>

          {/* Comments Section */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <MessageSquare className="w-6 h-6 mr-3 text-indigo-600" />
              Discussion
            </h2>

            {/* Comment Form */}
            <form onSubmit={handleSubmitComment} className="mb-8 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                <span className="text-indigo-600 font-bold text-lg">You</span>
              </div>
              <div className="flex-1">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Ask a question or share your thoughts..."
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none h-24"
                />
                <div className="flex justify-end mt-2">
                  <button
                    type="submit"
                    disabled={!newComment.trim()}
                    className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                      newComment.trim() 
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Post Comment
                  </button>
                </div>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-6">
              {comments.length === 0 ? (
                <p className="text-gray-500 italic">No comments yet. Be the first to start the discussion!</p>
              ) : (
                comments.map(comment => (
                  <div key={comment.id} className="flex gap-4">
                    <img 
                      src={comment.authorAvatar} 
                      alt={comment.authorName} 
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 bg-gray-50 rounded-2xl p-4 border border-gray-100">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-gray-900">{comment.authorName}</h4>
                        <span className="text-xs text-gray-500">{comment.timestamp}</span>
                      </div>
                      <p className="text-gray-700 whitespace-pre-wrap">{comment.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <div className="lg:w-96 border-l border-gray-200 bg-gray-50 flex flex-col h-[50vh] lg:h-full">
        <div className="p-6 border-b border-gray-200 bg-white">
          <h2 className="text-xl font-bold text-gray-900">Course Content</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {course.modules.map(module => (
            <div key={module.id}>
              <h3 className="font-bold text-gray-900 mb-3 px-2 text-sm uppercase tracking-wider">{module.title}</h3>
              <ul className="space-y-1">
                {module.lessons.map(lesson => {
                  const isActive = lesson.id === currentLesson.id;
                  const completed = progress[lesson.id];
                  
                  return (
                    <li key={lesson.id}>
                      <button
                        onClick={() => onSelectLesson(lesson)}
                        className={`w-full text-left px-3 py-3 rounded-xl flex items-start transition-colors ${
                          isActive 
                            ? 'bg-indigo-50 border border-indigo-100' 
                            : 'hover:bg-gray-100 border border-transparent'
                        }`}
                      >
                        <div className="mt-0.5 mr-3 flex-shrink-0">
                          {completed ? (
                            <CheckCircle2 className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-green-500'}`} />
                          ) : (
                            <Circle className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-gray-400'}`} />
                          )}
                        </div>
                        <div>
                          <span className={`block font-medium ${isActive ? 'text-indigo-900' : 'text-gray-700'}`}>
                            {lesson.title}
                          </span>
                          <span className={`text-xs ${isActive ? 'text-indigo-600' : 'text-gray-500'}`}>
                            {lesson.duration}
                          </span>
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
