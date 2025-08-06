import { type Student, type InsertStudent, type ExamResult, type InsertExamResult } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getStudent(id: string): Promise<Student | undefined>;
  getStudentByUserId(userId: string): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  getExamResultsByStudentId(studentId: string): Promise<ExamResult[]>;
  createExamResult(result: InsertExamResult): Promise<ExamResult>;
}

export class MemStorage implements IStorage {
  private students: Map<string, Student>;
  private examResults: Map<string, ExamResult>;

  constructor() {
    this.students = new Map();
    this.examResults = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize hardcoded students
    const hardcodedStudents = [
      {
        userId: 'surj4257',
        password: 'pas4257',
        name: 'Student One',
        enrollment: 'SRU22018025',
        course: 'B.A. Hons.',
        stream: 'History (NEP)'
      },
      {
        userId: 'surj4265',
        password: 'pas4265',
        name: 'Student Two',
        enrollment: 'SRU22018026',
        course: 'B.A. Hons.',
        stream: 'History (NEP)'
      },
      {
        userId: 'surj4255',
        password: 'pas4255',
        name: 'Student Three',
        enrollment: 'SRU22018027',
        course: 'B.A. Hons.',
        stream: 'History (NEP)'
      }
    ];

    hardcodedStudents.forEach(studentData => {
      const student = this.createStudentSync(studentData);
      
      // Add exam results for the first student
      if (studentData.userId === 'surj4257') {
        this.createExamResultSync({
          studentId: student.id,
          examination: 'December-2022',
          yearSem: '1 Sem',
          marksObtained: 210,
          maxMarks: 300,
          result: 'Pass',
          examDate: 'December 2022'
        });
        
        this.createExamResultSync({
          studentId: student.id,
          examination: 'May-2023',
          yearSem: '2 Sem',
          marksObtained: 219,
          maxMarks: 300,
          result: 'Pass',
          examDate: 'May 2023'
        });
      }
    });
  }

  private createStudentSync(insertStudent: InsertStudent): Student {
    const id = randomUUID();
    const student: Student = { ...insertStudent, id };
    this.students.set(id, student);
    return student;
  }

  private createExamResultSync(insertResult: InsertExamResult): ExamResult {
    const id = randomUUID();
    const result: ExamResult = { ...insertResult, id };
    this.examResults.set(id, result);
    return result;
  }

  async getStudent(id: string): Promise<Student | undefined> {
    return this.students.get(id);
  }

  async getStudentByUserId(userId: string): Promise<Student | undefined> {
    return Array.from(this.students.values()).find(
      (student) => student.userId === userId,
    );
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    return this.createStudentSync(insertStudent);
  }

  async getExamResultsByStudentId(studentId: string): Promise<ExamResult[]> {
    return Array.from(this.examResults.values()).filter(
      (result) => result.studentId === studentId,
    );
  }

  async createExamResult(insertResult: InsertExamResult): Promise<ExamResult> {
    return this.createExamResultSync(insertResult);
  }
}

export const storage = new MemStorage();
