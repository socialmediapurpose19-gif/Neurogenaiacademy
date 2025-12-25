
import React, { useState, useMemo } from 'react';
import { Student, Payment } from '../types';

interface FeesFormProps {
  students: Student[];
  payments: Payment[];
  onSave: (payment: Omit<Payment, 'id' | 'receivedBy'>) => void;
}

const FeesForm: React.FC<FeesFormProps> = ({ students, payments, onSave }) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [amount, setAmount] = useState<number>(0);

  const selectedStudent = useMemo(() => 
    students.find(s => s.id === selectedStudentId), 
  [selectedStudentId, students]);

  const studentPayments = useMemo(() => 
    payments.filter(p => p.studentId === selectedStudentId),
  [selectedStudentId, payments]);

  const totalPaid = useMemo(() => 
    studentPayments.reduce((sum, p) => sum + p.amount, 0),
  [studentPayments]);

  const balance = selectedStudent ? selectedStudent.totalFee - totalPaid : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || amount <= 0) return;
    
    onSave({
      studentId: selectedStudentId,
      amount: amount,
      date: new Date().toISOString().split('T')[0]
    });
    setAmount(0);
    alert('Payment recorded successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Fees Collection</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Select Student</label>
              <select 
                value={selectedStudentId}
                onChange={e => setSelectedStudentId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="">-- Search Student --</option>
                {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.applicationNo})</option>)}
              </select>
            </div>

            {selectedStudent && (
              <div className="p-6 bg-slate-50 rounded-2xl space-y-4 border border-slate-100">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Student Code:</span>
                  <span className="font-mono font-bold text-indigo-600">{selectedStudent.applicationNo}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Course:</span>
                  <span className="font-semibold text-slate-800">{selectedStudent.course}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Duration:</span>
                  <span className="font-semibold text-slate-800">{selectedStudent.duration}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Date Joined:</span>
                  <span className="font-semibold text-slate-800">{selectedStudent.dateJoined}</span>
                </div>
                <hr className="border-slate-200" />
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-bold">Total Fees:</span>
                  <span className="font-bold text-slate-900">₹{selectedStudent.totalFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-bold">Already Paid:</span>
                  <span className="font-bold text-emerald-600">₹{totalPaid.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg pt-2 border-t border-slate-200">
                  <span className="font-black text-slate-800">Balance:</span>
                  <span className="font-black text-red-600">₹{balance.toLocaleString()}</span>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <form onSubmit={handleSubmit} className="p-8 bg-indigo-50 rounded-2xl border border-indigo-100 space-y-6 h-full flex flex-col justify-center">
              <h3 className="text-lg font-bold text-indigo-900">Receive Payment</h3>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-indigo-700">Payment Amount (₹)</label>
                <input 
                  type="number"
                  disabled={!selectedStudent}
                  value={amount}
                  onChange={e => setAmount(Number(e.target.value))}
                  placeholder="Enter amount to pay"
                  className="w-full px-4 py-4 rounded-xl border-2 border-indigo-200 focus:border-indigo-500 outline-none font-black text-2xl text-indigo-900 disabled:opacity-50"
                />
              </div>
              <button 
                type="submit"
                disabled={!selectedStudent || amount <= 0 || amount > balance}
                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 disabled:opacity-50 transition-all uppercase tracking-widest"
              >
                Record Payment
              </button>
              {amount > balance && amount > 0 && <p className="text-xs text-red-500 text-center font-bold">Warning: Amount exceeds total balance!</p>}
            </form>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">Payment History</h3>
          <span className="text-xs font-bold text-slate-400">Showing last 10 transactions</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs font-semibold text-slate-500 uppercase tracking-wider bg-slate-50">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Received By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payments.slice(-10).reverse().map(p => {
                const std = students.find(s => s.id === p.studentId);
                return (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm text-slate-500">{p.date}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-800">{std?.name || 'Unknown'}</td>
                    <td className="px-6 py-4 text-sm font-black text-emerald-600">₹{p.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{p.receivedBy}</td>
                  </tr>
                );
              })}
              {payments.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-400">No payment records.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FeesForm;
