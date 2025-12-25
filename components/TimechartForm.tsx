
import React, { useState } from 'react';
import { TimechartEntry, Student } from '../types';
import { TIME_SLOTS, SYSTEM_COUNT } from '../constants';

interface TimechartFormProps {
  entries: TimechartEntry[];
  students: Student[];
  onSave: (entry: Omit<TimechartEntry, 'id'>) => void;
  onDelete: (id: string) => void;
}

const TimechartForm: React.FC<TimechartFormProps> = ({ entries, students, onSave, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<{systemNo: number, timeSlot: string} | null>(null);
  const [formData, setFormData] = useState({
    studentName: '',
    course: '',
    staff: ''
  });

  const getEntry = (systemNo: number, timeSlot: string) => {
    return entries.find(e => e.systemNo === systemNo && e.timeSlot === timeSlot);
  };

  const handleCellClick = (systemNo: number, timeSlot: string) => {
    const existing = getEntry(systemNo, timeSlot);
    if (existing) {
      if (confirm(`Remove allocation for ${existing.studentName}?`)) {
        onDelete(existing.id);
      }
    } else {
      setSelectedSlot({ systemNo, timeSlot });
      setShowModal(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;
    
    onSave({
      ...selectedSlot,
      ...formData
    });
    setFormData({ studentName: '', course: '', staff: '' });
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-800">Lab Timechart (System Allocation)</h2>
          <div className="flex gap-4 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-indigo-100 rounded"></span> Available</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-indigo-600 rounded"></span> Allocated</span>
          </div>
        </div>
        
        <div className="overflow-auto max-h-[70vh]">
          <table className="w-full border-collapse">
            <thead className="sticky top-0 z-10 bg-slate-50 shadow-sm">
              <tr>
                <th className="p-3 text-xs font-bold text-slate-400 uppercase border border-slate-100 min-w-[120px]">Time / System</th>
                {Array.from({length: SYSTEM_COUNT}).map((_, i) => (
                  <th key={i} className="p-3 text-xs font-bold text-slate-400 uppercase border border-slate-100">Sys {i + 1}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TIME_SLOTS.map((slot) => (
                <tr key={slot}>
                  <td className="p-3 text-xs font-medium text-slate-500 border border-slate-100 bg-slate-50">{slot}</td>
                  {Array.from({length: SYSTEM_COUNT}).map((_, i) => {
                    const systemNo = i + 1;
                    const entry = getEntry(systemNo, slot);
                    return (
                      <td 
                        key={systemNo} 
                        onClick={() => handleCellClick(systemNo, slot)}
                        className={`p-2 border border-slate-100 text-[10px] cursor-pointer transition-all min-w-[100px] h-16 relative group ${
                          entry ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50'
                        }`}
                      >
                        {entry ? (
                          <div className="flex flex-col h-full overflow-hidden">
                            <span className="font-bold truncate">{entry.studentName}</span>
                            <span className="opacity-70 truncate">{entry.course}</span>
                            <span className="mt-auto opacity-50 truncate text-[8px]">{entry.staff}</span>
                          </div>
                        ) : (
                          <div className="opacity-0 group-hover:opacity-100 flex items-center justify-center h-full">
                            <span className="text-indigo-400 font-bold">+</span>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && selectedSlot && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-2xl animate-scaleUp">
            <h3 className="text-xl font-bold text-slate-800 mb-2">Allocate System {selectedSlot.systemNo}</h3>
            <p className="text-sm text-slate-500 mb-6">Slot: {selectedSlot.timeSlot}</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Student Name</label>
                <select 
                  required
                  value={formData.studentName}
                  onChange={e => {
                    const std = students.find(s => s.name === e.target.value);
                    setFormData({...formData, studentName: e.target.value, course: std?.course || ''});
                  }}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select Student</option>
                  {students.map(s => <option key={s.id} value={s.name}>{s.name} ({s.course})</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Course</label>
                <input 
                  readOnly
                  value={formData.course}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Staff Incharge</label>
                <input 
                  required
                  value={formData.staff}
                  onChange={e => setFormData({...formData, staff: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-slate-500 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 px-4 rounded-xl font-bold bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  Allocate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimechartForm;
