
import React, { useState } from 'react';
import { Course, Role } from '../types';

interface CourseListProps {
  courses: Course[];
  onAdd: (course: Omit<Course, 'id'>) => void;
  onDelete: (id: string) => void;
  userRole: Role;
}

const CourseList: React.FC<CourseListProps> = ({ courses, onAdd, onDelete, userRole }) => {
  const [formData, setFormData] = useState<Omit<Course, 'id'>>({
    name: '',
    duration: '',
    baseFee: 0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setFormData({ name: '', duration: '', baseFee: 0 });
    alert('Course added to prospectus!');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {userRole === 'ADMIN' && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Course Management</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Course Name</label>
              <input 
                required
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="e.g. AI Product Mgmt"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Duration</label>
              <input 
                required
                value={formData.duration}
                onChange={e => setFormData({...formData, duration: e.target.value})}
                placeholder="e.g. 6 Months"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Base Fees (₹)</label>
              <input 
                required
                type="number"
                value={formData.baseFee}
                onChange={e => setFormData({...formData, baseFee: Number(e.target.value)})}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="md:col-span-3">
              <button 
                type="submit"
                className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
              >
                Add New Course to Portal
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <div key={course.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group hover:border-indigo-300 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-indigo-50 rounded-xl">
                <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.232.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.232.477-4.5 1.253" />
                </svg>
              </div>
              {userRole === 'ADMIN' && (
                <button 
                  onClick={() => confirm(`Delete ${course.name}?`) && onDelete(course.id)}
                  className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              )}
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-1">{course.name}</h3>
            <p className="text-sm font-medium text-slate-500 mb-6">{course.duration}</p>
            <div className="flex items-center justify-between mt-auto">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pricing</span>
              <span className="text-2xl font-black text-indigo-600">₹{course.baseFee.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseList;
