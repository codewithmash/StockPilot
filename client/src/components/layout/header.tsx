import { GraduationCap } from "lucide-react";

interface HeaderProps {
  currentSection: string;
}

const sectionNames: Record<string, string> = {
  dashboard: "Dashboard",
  admission: "Admission",
  idcard: "Student ID Card",
  examination: "Examination",
  result: "Examinations Result",
};

export default function Header({ currentSection }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-gradient-sunrise rounded-full flex items-center justify-center">
            <GraduationCap className="text-white h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">SUNRISE UNIVERSITY, ALWAR</h1>
            <p className="text-sm text-sunrise-orange font-medium">
              {sectionNames[currentSection] || "Dashboard"}
            </p>
          </div>
        </div>
        <div className="text-right text-sm text-gray-500">
          Activate Windows<br />
          Go to Settings to activate Windows
        </div>
      </div>
    </header>
  );
}
