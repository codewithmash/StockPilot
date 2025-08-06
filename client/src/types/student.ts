export interface Student {
  id: string;
  userId: string;
  name: string;
  enrollment: string;
  course: string;
  stream: string;
}

export interface ExamResult {
  id: string;
  studentId: string;
  examination: string;
  yearSem: string;
  marksObtained: number;
  maxMarks: number;
  result: string;
  examDate: string;
}

export interface LoginResponse {
  message: string;
  student: Student;
}
