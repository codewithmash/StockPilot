import { GraduationCap, University, ClipboardCheck, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardContent() {
  return (
    <Card>
      <CardContent className="p-8 text-center">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-sunrise rounded-full flex items-center justify-center">
          <GraduationCap className="text-white h-12 w-12" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Welcome to Sunrise University Portal
        </h2>
        
        <p className="text-gray-600 mb-8">
          Access your academic information, examination results, and student services.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <University className="text-blue-600 h-8 w-8 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-800">Student Services</h3>
            <p className="text-sm text-gray-600">Access ID cards and academic records</p>
          </div>
          
          <div className="bg-green-50 p-6 rounded-lg">
            <ClipboardCheck className="text-green-600 h-8 w-8 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-800">Examinations</h3>
            <p className="text-sm text-gray-600">View exam schedules and results</p>
          </div>
          
          <div className="bg-orange-50 p-6 rounded-lg">
            <Users className="text-orange-600 h-8 w-8 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-800">Admissions</h3>
            <p className="text-sm text-gray-600">Admission processes and requirements</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
