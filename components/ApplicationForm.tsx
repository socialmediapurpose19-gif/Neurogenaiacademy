
import React, { useState } from 'react';
import { Student, Course } from '../types';

interface ApplicationFormProps {
  courses: Course[];
  onSave: (student: Omit<Student, 'id'>) => void;
  students: Student[];
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ courses, onSave, students }) => {
  const [formData, setFormData] = useState<Omit<Student, 'id'>>({
    applicationNo: `APP-${Date.now().toString().slice(-6)}`,
    name: '',
    fatherName: '',
    fatherJob: '',
    dob: '',
    sex: 'Male',
    nationality: 'Indian',
    address: '',
    phone: '',
    education: '',
    currentJob: '',
    organization: '',
    course: '',
    duration: '',
    timingPrefer: '',
    totalFee: 0,
    dateJoined: new Date().toISOString().split('T')[0]
  });

  const handleCourseChange = (courseName: string) => {
    const selectedCourse = courses.find(c => c.name === courseName);
    if (selectedCourse) {
      setFormData({
        ...formData,
        course: courseName,
        duration: selectedCourse.duration,
        totalFee: selectedCourse.baseFee
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setFormData({
      applicationNo: `APP-${Date.now().toString().slice(-6)}`,
      name: '',
      fatherName: '',
      fatherJob: '',
      dob: '',
      sex: 'Male',
      nationality: 'Indian',
      address: '',
      phone: '',
      education: '',
      currentJob: '',
      organization: '',
      course: '',
      duration: '',
      timingPrefer: '',
      totalFee: 0,
      dateJoined: new Date().toISOString().split('T')[0]
    });
    alert('Student enrolled successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100">
        <div className="text-center mb-8 pb-8 border-b border-slate-100">
          <h1 className="text-3xl font-extrabold text-indigo-900 uppercase tracking-tight">NeuroGen AI Academy</h1>
          <p className="text-slate-500 mt-2 font-medium tracking-wide">Student Enrollment Application</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Application No</label>
              <input readOnly value={formData.applicationNo} className="w-full bg-slate-50 font-mono text-indigo-600 px-4 py-3 rounded-xl border border-slate-200" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Joining Date</label>
              <input type="date" value={formData.dateJoined} onChange={e => setFormData({...formData, dateJoined: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Student Name</label>
              <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="FULL NAME" className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Father / Husband Name</label>
              <input required value={formData.fatherName} onChange={e => setFormData({...formData, fatherName: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Guardian Occupation</label>
              <input value={formData.fatherJob} onChange={e => setFormData({...formData, fatherJob: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Date of Birth</label>
              <input type="date" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gender</label>
              <select value={formData.sex} onChange={e => setFormData({...formData, sex: e.target.value as any})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500">
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nationality</label>
              <input value={formData.nationality} onChange={e => setFormData({...formData, nationality: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone Number</label>
              <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Address</label>
              <textarea rows={3} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Qualification</label>
              <input value={formData.education} onChange={e => setFormData({...formData, education: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current Job</label>
              <input value={formData.currentJob} onChange={e => setFormData({...formData, currentJob: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">School / College / Organization</label>
              <input value={formData.organization} onChange={e => setFormData({...formData, organization: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 border border-slate-100">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Selected Course</label>
                <select 
                  required 
                  value={formData.course} 
                  onChange={e => handleCourseChange(e.target.value)} 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select Course</option>
                  {courses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Preferred Timing</label>
                <input value={formData.timingPrefer} onChange={e => setFormData({...formData, timingPrefer: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Duration</label>
                <input readOnly value={formData.duration} className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Course Fees (₹)</label>
                <input type="number" required value={formData.totalFee} onChange={e => setFormData({...formData, totalFee: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 font-bold text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 text-sm text-amber-800 leading-relaxed">
            <h4 className="font-bold mb-2 uppercase tracking-wide">Declaration</h4>
            <p>I hereby agree that, in case I am joined, I will pay the fees prescribed in the latest prospectus and I will not under any circumstances demand for the refund of the fee if any that is paid by me also I obey the terms and conditions of Tamilnadu Computer Park.</p>
          </div>

          <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-2">
            Confirm Admission & Generate Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplicationForm;
