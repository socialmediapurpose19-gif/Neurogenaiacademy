
import React from 'react';
import { AppSection, Role } from '../types';
import { ICONS } from '../constants';

interface SidebarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  userRole: Role;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, onNavigate, userRole }) => {
  const menuItems = [
    { id: AppSection.DASHBOARD, label: 'Dashboard', icon: ICONS.Dashboard, roles: ['ADMIN', 'STAFF'] },
    { id: AppSection.ENQUIRY, label: 'Enquiry Form', icon: ICONS.Enquiry, roles: ['ADMIN', 'STAFF'] },
    { id: AppSection.APPLICATION, label: 'Application Form', icon: ICONS.Application, roles: ['ADMIN', 'STAFF'] },
    { id: AppSection.TIMECHART, label: 'Student Timechart', icon: ICONS.Timechart, roles: ['ADMIN', 'STAFF'] },
    { id: AppSection.FEES, label: 'Fees Collection', icon: ICONS.Fees, roles: ['ADMIN', 'STAFF'] },
    { id: AppSection.COURSES, label: 'Course List', icon: ICONS.Courses, roles: ['ADMIN'] },
    { id: AppSection.STAFF_MANAGEMENT, label: 'Staff Management', icon: ICONS.Staff, roles: ['ADMIN'] },
  ];

  return (
    <div className="w-64 bg-indigo-900 text-white flex flex-col shadow-xl">
      <div className="p-6 border-b border-indigo-800">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-xs">NG</div>
          NeuroGen AI
        </h1>
        <p className="text-xs text-indigo-400 mt-1">Management Portal</p>
      </div>
      
      <nav className="flex-1 mt-6 px-3 space-y-1">
        {menuItems.map((item) => {
          if (!item.roles.includes(userRole)) return null;
          
          const isActive = activeSection === item.id;
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                isActive 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : 'text-indigo-300 hover:bg-indigo-800/50 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
      
      <div className="p-6 text-xs text-indigo-400 border-t border-indigo-800">
        © 2024 NeuroGen AI Academy
      </div>
    </div>
  );
};

export default Sidebar;
