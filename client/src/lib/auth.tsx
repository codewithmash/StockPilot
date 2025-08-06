import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Student } from "@/types/student";

interface AuthContextType {
  student: Student | null;
  login: (student: Student) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    // Check for existing session on mount
    const stored = sessionStorage.getItem('currentStudent');
    if (stored) {
      try {
        setStudent(JSON.parse(stored));
      } catch {
        sessionStorage.removeItem('currentStudent');
      }
    }
  }, []);

  const login = (student: Student) => {
    setStudent(student);
    sessionStorage.setItem('currentStudent', JSON.stringify(student));
  };

  const logout = () => {
    setStudent(null);
    sessionStorage.removeItem('currentStudent');
  };

  return (
    <AuthContext.Provider value={{
      student,
      login,
      logout,
      isAuthenticated: !!student
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
