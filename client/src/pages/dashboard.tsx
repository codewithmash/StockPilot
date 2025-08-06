import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import DashboardContent from "@/components/sections/dashboard-content";
import AdmissionContent from "@/components/sections/admission-content";
import IdCardContent from "@/components/sections/idcard-content";
import ExaminationContent from "@/components/sections/examination-content";
import ResultContent from "@/components/sections/result-content";

interface DashboardProps {
  section?: string;
}

export default function Dashboard({ section = "dashboard" }: DashboardProps) {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/login");
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated) {
    return null;
  }

  const renderContent = () => {
    switch (section) {
      case "admission":
        return <AdmissionContent />;
      case "idcard":
        return <IdCardContent />;
      case "examination":
        return <ExaminationContent />;
      case "result":
        return <ResultContent />;
      default:
        return <DashboardContent />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header currentSection={section} />
      
      <div className="flex">
        <Sidebar currentSection={section} />
        
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t p-4 text-center text-gray-500 text-sm">
        © 2021-2022 Sunrise University
      </footer>
    </div>
  );
}
