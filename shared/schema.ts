import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const students = pgTable("students", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: text("user_id").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  enrollment: text("enrollment").notNull().unique(),
  course: text("course").notNull(),
  stream: text("stream").notNull(),
});

export const examResults = pgTable("exam_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").notNull().references(() => students.id),
  examination: text("examination").notNull(),
  yearSem: text("year_sem").notNull(),
  marksObtained: integer("marks_obtained").notNull(),
  maxMarks: integer("max_marks").notNull(),
  result: text("result").notNull(),
  examDate: text("exam_date").notNull(),
});

export const insertStudentSchema = createInsertSchema(students).omit({
  id: true,
});

export const insertExamResultSchema = createInsertSchema(examResults).omit({
  id: true,
});

export type InsertStudent = z.infer<typeof insertStudentSchema>;
export type Student = typeof students.$inferSelect;
export type InsertExamResult = z.infer<typeof insertExamResultSchema>;
export type ExamResult = typeof examResults.$inferSelect;

export const loginSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  password: z.string().min(1, "Password is required"),
});

export type LoginRequest = z.infer<typeof loginSchema>;
