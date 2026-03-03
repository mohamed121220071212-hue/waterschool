
export type ViewState = 'splash' | 'home' | 'grade' | 'specialization' | 'semester' | 'subject_list' | 'subject_detail' | 'settings' | 'daily_plan' | 'admin_login' | 'admin_dashboard';

export interface Announcement {
  id: string;
  text: string;
  type: 'info' | 'success' | 'warning' | 'error';
  date: string;
}

export enum Grade {
  First = 'الصف الأول',
  Second = 'الصف الثاني',
  Third = 'الصف الثالث'
}

export enum Specialization {
  Labs = 'تخصص المعامل',
  Stations = 'تخصص المحطات',
  Networks = 'تخصص الشبكات',
  General = 'عام'
}

export enum Semester {
  First = 'الترم الأول',
  Second = 'الترم الثاني'
}

export enum SubjectType {
  Cultural = 'المواد الثقافية',
  Technical = 'المواد الفنية'
}

export interface Lecture {
  url: string;
  title?: string;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  type: SubjectType;
  icon: string;
  grade: Grade;
  semester: Semester[]; 
  specialization?: Specialization;
  pdfUrl?: string;
  videoUrls?: string[]; // Keep for backward compatibility or migration
  lectures?: Lecture[];
}

export interface UserSettings {
  studentName: string;
  coins: number;
  theme: 'light' | 'dark';
  fontSize: number;
  elementSize: number;
  primaryColor: string;
}

export interface AppState {
  currentView: ViewState;
  selectedGrade?: Grade;
  selectedSpecialization?: Specialization;
  selectedSemester?: Semester;
  selectedSubjectType?: SubjectType;
  selectedSubject?: Subject;
}
