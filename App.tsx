
import React, { useState, useEffect } from 'react';
import { User, AppSection, Enquiry, Student, Course, Payment, TimechartEntry, Role, Staff } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import EnquiryForm from './components/EnquiryForm';
import ApplicationForm from './components/ApplicationForm';
import TimechartForm from './components/TimechartForm';
import FeesForm from './components/FeesForm';
import CourseList from './components/CourseList';
import LoginForm from './components/LoginForm';
import StaffManagement from './components/StaffManagement';

const App: React.FC = () => {
  // Persistence for the current login session
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('academy_session');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.DASHBOARD);
  
  // Persistence using LocalStorage
  const [enquiries, setEnquiries] = useState<Enquiry[]>(() => {
    const saved = localStorage.getItem('academy_enquiries');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('academy_students');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('academy_courses');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'Prompt Engineering', duration: '3 Months', baseFee: 15000 },
      { id: '2', name: 'Machine Learning', duration: '6 Months', baseFee: 45000 },
      { id: '3', name: 'Data Science with AI', duration: '1 Year', baseFee: 90000 }
    ];
  });
  
  const [payments, setPayments] = useState<Payment[]>(() => {
    const saved = localStorage.getItem('academy_payments');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [timechart, setTimechart] = useState<TimechartEntry[]>(() => {
    const saved = localStorage.getItem('academy_timechart');
    return saved ? JSON.parse(saved) : [];
  });

  const [staffList, setStaffList] = useState<Staff[]>(() => {
    const saved = localStorage.getItem('academy_staff');
    if (saved) return JSON.parse(saved);
    
    // Default initial staff members as requested
    return [
      { id: 's1', name: 'Vinoth', phone: '-', email: 'vinoth@neurogen.ai', designation: 'Staff', role: 'STAFF', username: 'vinoth', password: 'vinoth90&', dateJoined: '2024-01-01' },
      { id: 's2', name: 'Asma', phone: '-', email: 'asma@neurogen.ai', designation: 'Staff', role: 'STAFF', username: 'asma', password: 'asma33^', dateJoined: '2024-01-01' },
      { id: 's3', name: 'Jegan', phone: '-', email: 'jegan@neurogen.ai', designation: 'Staff', role: 'STAFF', username: 'jegan', password: 'jegan56*', dateJoined: '2024-01-01' },
      { id: 's4', name: 'RP', phone: '-', email: 'rp@neurogen.ai', designation: 'Staff', role: 'STAFF', username: 'rp', password: 'rp93$', dateJoined: '2024-01-01' }
    ];
  });

  // Effect to save session
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('academy_session', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('academy_session');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('academy_enquiries', JSON.stringify(enquiries));
  }, [enquiries]);

  useEffect(() => {
    localStorage.setItem('academy_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('academy_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('academy_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('academy_timechart', JSON.stringify(timechart));
  }, [timechart]);

  useEffect(() => {
    localStorage.setItem('academy_staff', JSON.stringify(staffList));
  }, [staffList]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActiveSection(AppSection.DASHBOARD);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('academy_session');
  };

  if (!currentUser) {
    return <LoginForm onLogin={handleLogin} staffList={staffList} />;
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar 
        activeSection={activeSection} 
        onNavigate={setActiveSection} 
        userRole={currentUser.role}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={currentUser} onLogout={handleLogout} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {activeSection === AppSection.DASHBOARD && (
            <Dashboard 
              enquiries={enquiries} 
              students={students} 
              payments={payments} 
              courses={courses}
              timechart={timechart}
              userRole={currentUser.role}
            />
          )}
          
          {activeSection === AppSection.ENQUIRY && (
            <EnquiryForm 
              onSave={(e) => setEnquiries([...enquiries, { ...e, id: Date.now().toString() }])}
              enquiries={enquiries}
            />
          )}
          
          {activeSection === AppSection.APPLICATION && (
            <ApplicationForm 
              courses={courses}
              onSave={(s) => setStudents([...students, { ...s, id: Date.now().toString() }])}
              students={students}
            />
          )}
          
          {activeSection === AppSection.TIMECHART && (
            <TimechartForm 
              entries={timechart}
              students={students}
              onSave={(entry) => setTimechart([...timechart, { ...entry, id: Date.now().toString() }])}
              onDelete={(id) => setTimechart(timechart.filter(t => t.id !== id))}
            />
          )}
          
          {activeSection === AppSection.FEES && (
            <FeesForm 
              students={students}
              payments={payments}
              onSave={(p) => setPayments([...payments, { ...p, id: Date.now().toString(), receivedBy: currentUser.name }])}
            />
          )}
          
          {activeSection === AppSection.COURSES && (
            <CourseList 
              courses={courses}
              onAdd={(c) => setCourses([...courses, { ...c, id: Date.now().toString() }])}
              onDelete={(id) => setCourses(courses.filter(c => c.id !== id))}
              userRole={currentUser.role}
            />
          )}

          {activeSection === AppSection.STAFF_MANAGEMENT && (
            <StaffManagement 
              staffList={staffList}
              onAdd={(s) => setStaffList([...staffList, { ...s, id: Date.now().toString() }])}
              onUpdate={(updatedStaff) => setStaffList(staffList.map(s => s.id === updatedStaff.id ? updatedStaff : s))}
              onDelete={(id) => setStaffList(staffList.filter(s => s.id !== id))}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
