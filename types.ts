export type ViewState = 
  | 'HOME' 
  | 'COURSES' 
  | 'OFFERS' 
  | 'STUDENT_LOGIN' 
  | 'CERTIFICATE_VERIFY' 
  | 'ADMIN_LOGIN' 
  | 'ADMIN_DASHBOARD';

export interface Student {
  regNo: string;
  name: string;
  fatherName: string;
  dob: string;
  course: string;
  qualification: string;
  mobile: string;
  email: string;
  address: string;
  photoUrl?: string;
}

export interface Course {
  id: number;
  title: string;
  duration: string;
  description: string;
  icon: string;
  color: string;
}

export interface AdminCredentials {
  user: string;
  pass: string;
}