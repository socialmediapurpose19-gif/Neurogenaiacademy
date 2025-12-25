
import React from 'react';
import { Enquiry, Student, Payment, Course, Role, TimechartEntry } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

interface DashboardProps {
  enquiries: Enquiry[];
  students: Student[];
  payments: Payment[];
  courses: Course[];
  timechart?: TimechartEntry[]; // Made optional to avoid breaking existing calls
  userRole: Role;
}

const Dashboard: React.FC<DashboardProps> = ({ enquiries, students, payments, courses, timechart = [], userRole }) => {
  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const conversionRate = enquiries.length > 0 ? (students.length / enquiries.length * 100).toFixed(1) : 0;

  const data = [
    { name: 'Enquiries', value: enquiries.length, color: '#6366f1' },
    { name: 'Students', value: students.length, color: '#10b981' },
    { name: 'Courses', value: courses.length, color: '#f59e0b' },
  ];

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const courseStats = courses.map(c => ({
    name: c.name,
    count: students.filter(s => s.course === c.name).length
  }));

  // CSV Export Utility
  const downloadCSV = (data: any[], filename: string) => {
    if (data.length === 0) {
      alert("No data available to export.");
      return;
    }

    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(fieldName => {
        const value = row[fieldName] === null || row[fieldName] === undefined ? '' : row[fieldName];
        return `"${String(value).replace(/"/g, '""')}"`;
      }).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExport = (type: 'ENQUIRY' | 'STUDENTS' | 'FEES' | 'TIMECHART' | 'COURSES') => {
    switch(type) {
      case 'ENQUIRY':
        downloadCSV(enquiries, 'NeuroGen_Enquiries');
        break;
      case 'STUDENTS':
        downloadCSV(students, 'NeuroGen_Students');
        break;
      case 'FEES':
        const feeReport = payments.map(p => {
          const s = students.find(std => std.id === p.studentId);
          return {
            Date: p.date,
            Student: s?.name || 'Unknown',
            ApplicationNo: s?.applicationNo || 'N/A',
            Amount: p.amount,
            ReceivedBy: p.receivedBy
          };
        });
        downloadCSV(feeReport, 'NeuroGen_Fees_Report');
        break;
      case 'TIMECHART':
        downloadCSV(timechart, 'NeuroGen_Timechart');
        break;
      case 'COURSES':
        downloadCSV(courses, 'NeuroGen_Courses');
        break;
    }
  };

  if (userRole !== 'ADMIN') {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center">
        <div className="bg-indigo-50 border border-indigo-100 p-8 rounded-2xl">
          <h2 className="text-2xl font-bold text-indigo-900 mb-4">Staff Dashboard</h2>
          <p className="text-indigo-600">Please use the sidebar to manage Enquiries, Applications, and Fees.</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <span className="block text-4xl font-bold text-indigo-600">{enquiries.length}</span>
              <span className="text-sm text-slate-500">My Enquiries Today</span>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <span className="block text-4xl font-bold text-emerald-600">{students.length}</span>
              <span className="text-sm text-slate-500">Active Students</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500">Total Enquiries</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{enquiries.length}</p>
          <div className="mt-4 flex items-center text-xs font-semibold text-indigo-600 bg-indigo-50 w-max px-2 py-1 rounded">
            All Time
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500">Active Students</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{students.length}</p>
          <div className="mt-4 flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 w-max px-2 py-1 rounded">
            {conversionRate}% Conversion
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500">Total Revenue</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">₹{totalRevenue.toLocaleString()}</p>
          <div className="mt-4 flex items-center text-xs font-semibold text-amber-600 bg-amber-50 w-max px-2 py-1 rounded">
            Fees Collected
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500">Avg Fee/Student</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">
            ₹{students.length ? (totalRevenue / students.length).toLocaleString(undefined, {maximumFractionDigits: 0}) : 0}
          </p>
          <div className="mt-4 flex items-center text-xs font-semibold text-purple-600 bg-purple-50 w-max px-2 py-1 rounded">
            Value metric
          </div>
        </div>
      </div>

      {/* Reports Export Center */}
      <div className="bg-indigo-900 rounded-3xl p-8 shadow-xl shadow-indigo-100 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-800 rounded-full -mr-20 -mt-20 opacity-50"></div>
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <svg className="w-6 h-6 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Reports & Data Export
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <button 
              onClick={() => handleExport('ENQUIRY')}
              className="bg-indigo-800/50 hover:bg-white hover:text-indigo-900 p-4 rounded-2xl transition-all border border-indigo-700 flex flex-col items-center gap-3 text-sm font-bold group"
            >
              <div className="p-2 bg-indigo-700 rounded-lg group-hover:bg-indigo-100 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
              </div>
              Enquiry Log
            </button>

            <button 
              onClick={() => handleExport('STUDENTS')}
              className="bg-indigo-800/50 hover:bg-white hover:text-indigo-900 p-4 rounded-2xl transition-all border border-indigo-700 flex flex-col items-center gap-3 text-sm font-bold group"
            >
              <div className="p-2 bg-indigo-700 rounded-lg group-hover:bg-indigo-100 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              </div>
              Student Registry
            </button>

            <button 
              onClick={() => handleExport('FEES')}
              className="bg-indigo-800/50 hover:bg-white hover:text-indigo-900 p-4 rounded-2xl transition-all border border-indigo-700 flex flex-col items-center gap-3 text-sm font-bold group"
            >
              <div className="p-2 bg-indigo-700 rounded-lg group-hover:bg-indigo-100 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              Revenue Ledger
            </button>

            <button 
              onClick={() => handleExport('TIMECHART')}
              className="bg-indigo-800/50 hover:bg-white hover:text-indigo-900 p-4 rounded-2xl transition-all border border-indigo-700 flex flex-col items-center gap-3 text-sm font-bold group"
            >
              <div className="p-2 bg-indigo-700 rounded-lg group-hover:bg-indigo-100 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              Lab Schedule
            </button>

            <button 
              onClick={() => handleExport('COURSES')}
              className="bg-indigo-800/50 hover:bg-white hover:text-indigo-900 p-4 rounded-2xl transition-all border border-indigo-700 flex flex-col items-center gap-3 text-sm font-bold group"
            >
              <div className="p-2 bg-indigo-700 rounded-lg group-hover:bg-indigo-100 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.232.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.232.477-4.5 1.253" /></svg>
              </div>
              Prospectus
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Overview Statistics</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Course Enrollment</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={courseStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {courseStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">Recent Applications</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-500 text-xs font-semibold uppercase tracking-wider bg-slate-50">
                <th className="px-6 py-4">App No</th>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Course</th>
                <th className="px-6 py-4">Date Joined</th>
                <th className="px-6 py-4">Total Fee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.slice(-5).reverse().map((s) => (
                <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-indigo-600">{s.applicationNo}</td>
                  <td className="px-6 py-4 text-sm text-slate-800 font-medium">{s.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{s.course}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{s.dateJoined}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">₹{s.totalFee.toLocaleString()}</td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">No applications found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
