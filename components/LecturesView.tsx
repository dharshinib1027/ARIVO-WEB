
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserProfile, Lecture } from '../types';
import { MOCK_LECTURES } from '../constants';

interface LecturesViewProps {
  profile: UserProfile;
  onBack: () => void;
}

export const LecturesView: React.FC<LecturesViewProps> = ({ profile, onBack }) => {
  const [selectedSubject, setSelectedSubject] = useState<string | 'All'>('All');
  const [selectedLecture, setSelectedLecture] = useState<Lecture | null>(null);

  const subjects = ['All', ...profile.selectedSubjects];
  const filteredLectures = selectedSubject === 'All' 
    ? MOCK_LECTURES 
    : MOCK_LECTURES.filter(l => l.subject === selectedSubject);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Lectures</h2>
          <p className="text-slate-500 mt-1 text-sm">Explore your subjects and related video content</p>
        </div>
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {subjects.map((subject) => (
            <button
              key={subject}
              onClick={() => setSelectedSubject(subject)}
              className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all whitespace-nowrap ${
                selectedSubject === subject
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-105'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-100'
              }`}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Lecture List */}
        <div className={`${selectedLecture ? 'lg:col-span-5' : 'lg:col-span-12'} space-y-4`}>
          <AnimatePresence mode="popLayout">
            {filteredLectures.map((lecture) => (
              <motion.div
                layout
                key={lecture.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => setSelectedLecture(lecture)}
                className={`group p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                  selectedLecture?.id === lecture.id
                    ? 'bg-indigo-600 border-indigo-600 shadow-lg shadow-indigo-200'
                    : 'bg-white border-slate-100 hover:border-indigo-300 hover:shadow-md hover:shadow-slate-200/50'
                }`}
              >
                <div className="flex items-start justify-between relative z-10">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        selectedLecture?.id === lecture.id ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-600'
                      }`}>
                        {lecture.subject}
                      </span>
                      <span className={`text-[10px] font-medium ${
                        selectedLecture?.id === lecture.id ? 'text-indigo-100' : 'text-slate-400'
                      }`}>
                        {lecture.duration} • {lecture.date}
                      </span>
                    </div>
                    <h3 className={`text-base font-bold leading-tight mb-2 ${
                      selectedLecture?.id === lecture.id ? 'text-white' : 'text-slate-900'
                    }`}>
                      {lecture.title}
                    </h3>
                    <p className={`text-xs line-clamp-2 ${
                      selectedLecture?.id === lecture.id ? 'text-indigo-100' : 'text-slate-500'
                    }`}>
                      {lecture.description}
                    </p>
                  </div>
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ml-4 transition-transform group-hover:scale-110 ${
                    selectedLecture?.id === lecture.id ? 'bg-white/20 text-white' : 'bg-slate-50 text-slate-400'
                  }`}>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                {selectedLecture?.id === lecture.id && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"
                  />
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          
          {filteredLectures.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900">No lectures found</h3>
              <p className="text-sm text-slate-500">Try selecting a different subject or check back later.</p>
            </div>
          )}
        </div>

        {/* Video Player */}
        <AnimatePresence>
          {selectedLecture && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden sticky top-8">
                <div className="aspect-video bg-slate-900 relative group">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${selectedLecture.youtubeId}?autoplay=1`}
                    title={selectedLecture.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0"
                  ></iframe>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-600 rounded-md text-[10px] font-bold uppercase tracking-wider">
                      {selectedLecture.subject}
                    </span>
                    <button 
                      onClick={() => setSelectedLecture(null)}
                      className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                    >
                      <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-3 tracking-tight leading-tight">
                    {selectedLecture.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {selectedLecture.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Duration</p>
                      <p className="text-base font-bold text-slate-900">{selectedLecture.duration}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Published</p>
                      <p className="text-base font-bold text-slate-900">{selectedLecture.date}</p>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold">
                        A
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Arivo AI Assistant</p>
                        <p className="text-xs text-slate-500">Ready to help with this lecture</p>
                      </div>
                    </div>
                    <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
                      Generate Notes
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
