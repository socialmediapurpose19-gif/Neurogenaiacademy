
export type Role = 'ADMIN' | 'STAFF';

export interface User {
  id: string;
  username: string;
  role: Role;
  name: string;
}

export interface Staff {
  id: string;
  name: string;
  phone: string;
  email: string;
  designation: string;
  role: Role;
  username: string;
  password?: string; // Added for login support
  dateJoined: string;
}

export interface Course {
  id: string;
  name: string;
  duration: string;
  baseFee: number;
}

export interface Enquiry {
  id: string;
  enquiryNo: string;
  date: string;
  name: string;
  fatherName: string;
  address: string;
  phone: string;
  course: string;
  duration: string;
  attendedBy: string;
  doj: string;
  timing: string;
}

export interface Student {
  id: string;
  applicationNo: string;
  name: string;
  fatherName: string;
  fatherJob: string;
  dob: string;
  sex: 'Male' | 'Female';
  nationality: string;
  address: string;
  phone: string;
  education: string;
  currentJob: string;
  organization: string;
  course: string;
  duration: string;
  timingPrefer: string;
  totalFee: number;
  dateJoined: string;
}

export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  date: string;
  receivedBy: string;
}

export interface TimechartEntry {
  id: string;
  systemNo: number;
  timeSlot: string; // e.g. "06:00 - 07:00"
  studentName: string;
  course: string;
  staff: string;
}

export enum AppSection {
  DASHBOARD = 'DASHBOARD',
  ENQUIRY = 'ENQUIRY',
  APPLICATION = 'APPLICATION',
  TIMECHART = 'TIMECHART',
  FEES = 'FEES',
  COURSES = 'COURSES',
  STAFF_MANAGEMENT = 'STAFF_MANAGEMENT',
  REPORTS = 'REPORTS'
}
