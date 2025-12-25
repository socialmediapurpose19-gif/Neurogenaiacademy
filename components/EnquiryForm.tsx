
import React, { useState } from 'react';
import { Enquiry } from '../types';

interface EnquiryFormProps {
  onSave: (enquiry: Omit<Enquiry, 'id'>) => void;
  enquiries: Enquiry[];
}

const EnquiryForm: React.FC<EnquiryFormProps> = ({ onSave, enquiries }) => {
  const [formData, setFormData] = useState<Omit<Enquiry, 'id'>>({
    enquiryNo: `ENQ-${Date.now().toString().slice(-6)}`,
    date: new Date().toISOString().split('T')[0],
    name: '',
    fatherName: '',
    address: '',
    phone: '',
    course: '',
    duration: '',
    attendedBy: '',
    doj: '',
    timing: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setFormData({
      enquiryNo: `ENQ-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString().split('T')[0],
      name: '',
      fatherName: '',
      address: '',
      phone: '',
      course: '',
      duration: '',
      attendedBy: '',
      doj: '',
      timing: ''
    });
    alert('Enquiry saved successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">New Enquiry</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Enquiry Number</label>
            <input 
              readOnly
              value={formData.enquiryNo}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-500 font-mono"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Date</label>
            <input 
              type="date"
              required
              value={formData.date}
              onChange={e => setFormData({...formData, date: e.target.value})}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Student Name</label>
            <input 
              required
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="Full Name"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Father/Husband Name</label>
            <input 
              required
              value={formData.fatherName}
              onChange={e => setFormData({...formData, fatherName: e.target.value})}
              placeholder="Guardian Name"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">Address</label>
            <textarea 
              required
              value={formData.address}
              onChange={e => setFormData({...formData, address: e.target.value})}
              placeholder="Communication address"
              rows={2}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Phone No</label>
            <input 
              required
              type="tel"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
              placeholder="10-digit mobile number"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Course Interested</label>
            <input 
              required
              value={formData.course}
              onChange={e => setFormData({...formData, course: e.target.value})}
              placeholder="e.g. Prompt Engineering"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Duration</label>
            <input 
              value={formData.duration}
              onChange={e => setFormData({...formData, duration: e.target.value})}
              placeholder="e.g. 3 Months"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Timing Preference</label>
            <input 
              value={formData.timing}
              onChange={e => setFormData({...formData, timing: e.target.value})}
              placeholder="e.g. 10AM - 11AM"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Date of Joining (DOJ)</label>
            <input 
              type="date"
              value={formData.doj}
              onChange={e => setFormData({...formData, doj: e.target.value})}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Attended By</label>
            <input 
              required
              value={formData.attendedBy}
              onChange={e => setFormData({...formData, attendedBy: e.target.value})}
              placeholder="Staff Name"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="md:col-span-2 pt-4">
            <button 
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all"
            >
              Submit Enquiry
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h3 className="text-lg font-bold text-slate-800">Recent Enquiries</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs font-semibold text-slate-500 uppercase tracking-wider bg-slate-50">
                <th className="px-6 py-4">No</th>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Course</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Staff</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {enquiries.slice().reverse().map(e => (
                <tr key={e.id} className="hover:bg-indigo-50/50">
                  <td className="px-6 py-4 text-sm font-mono text-indigo-600">{e.enquiryNo}</td>
                  <td className="px-6 py-4 text-sm text-slate-800 font-medium">{e.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{e.course}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{e.phone}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{e.attendedBy}</td>
                </tr>
              ))}
              {enquiries.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-400">No records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EnquiryForm;
