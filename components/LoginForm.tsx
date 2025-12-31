
import React, { useState } from 'react';
import { User, Role, Staff } from '../types';

interface LoginFormProps {
  onLogin: (user: User) => void;
  staffList: Staff[];
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, staffList }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('ADMIN');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Strict credential check as requested
    let validUser: Partial<User> | null = null;

    if (role === 'ADMIN') {
      if (username === 'Admin' && password === 'Ngaramraj20**') {
        validUser = { username: 'Admin', name: 'Administrator', role: 'ADMIN' };
      }
    } else {
      // Staff validation
      const staffCredentials: Record<string, string> = {
        'vinoth': 'vinoth90&',
        'asma': 'asma33^',
        'jegan': 'jegan56*',
        'rp': 'rp93$'
      };

      if (staffCredentials[username] === password) {
        // Find if they exist in the directory to get their display name
        const profile = staffList.find(s => s.username === username);
        validUser = { 
          username: username, 
          name: profile?.name || username.charAt(0).toUpperCase() + username.slice(1), 
          role: 'STAFF' 
        };
      }
    }

    if (validUser) {
      onLogin({
        id: Math.random().toString(),
        username: validUser.username!,
        name: validUser.name!,
        role: validUser.role!
      });
    } else {
      setError('Incorrect Id or password');
    }
  };

  return (
    <div className="min-h-screen bg-indigo-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 -left-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 -right-20 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl"></div>
      
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden relative z-10 p-8 md:p-12">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-xl shadow-indigo-200">
             <span className="text-white text-2xl font-black italic">NG</span>
          </div>
          <h1 className="text-3xl font-black text-indigo-950 tracking-tight mb-2">NeuroGen AI Academy</h1>
          <p className="text-slate-500 font-medium">Administration Portal Access</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Account Role</label>
            <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
              <button 
                type="button"
                onClick={() => { setRole('ADMIN'); setError(null); }}
                className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                  role === 'ADMIN' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Administrator
              </button>
              <button 
                type="button"
                onClick={() => { setRole('STAFF'); setError(null); }}
                className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                  role === 'STAFF' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Academy Staff
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Username</label>
            <input 
              required
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className={`w-full px-6 py-4 rounded-2xl border bg-slate-50 outline-none focus:ring-4 transition-all font-medium ${
                error ? 'border-red-300 focus:ring-red-500/10 focus:border-red-500' : 'border-slate-200 focus:ring-indigo-500/10 focus:border-indigo-600'
              }`}
              placeholder={role === 'ADMIN' ? "Admin Username" : "Staff Username"}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Access Key</label>
            <input 
              required
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={`w-full px-6 py-4 rounded-2xl border bg-slate-50 outline-none focus:ring-4 transition-all font-medium ${
                error ? 'border-red-300 focus:ring-red-500/10 focus:border-red-500' : 'border-slate-200 focus:ring-indigo-500/10 focus:border-indigo-600'
              }`}
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 text-sm font-bold bg-red-50 p-4 rounded-xl border border-red-100 animate-shake">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all mt-4 active:scale-[0.98]"
          >
            Authenticate Access
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-xs text-slate-400 font-medium">Secured by NeuroGen AI Global Security</p>
        </div>
      </div>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}</style>
    </div>
  );
};

export default LoginForm;
