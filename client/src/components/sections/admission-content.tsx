import { FileText, Calendar, IndianRupee } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdmissionContent() {
  return (
    <Card>
      <CardContent className="p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Admission Portal</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="border-l-4 border-sunrise-orange pl-4">
              <h3 className="font-semibold text-gray-800 mb-2">Undergraduate Programs</h3>
              <p className="text-gray-600">Bachelor's degree programs in various disciplines</p>
            </div>
            
            <div className="border-l-4 border-sunrise-green pl-4">
              <h3 className="font-semibold text-gray-800 mb-2">Postgraduate Programs</h3>
              <p className="text-gray-600">Master's degree programs and research opportunities</p>
            </div>
            
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-semibold text-gray-800 mb-2">Application Process</h3>
              <p className="text-gray-600">Step-by-step guidance for admission applications</p>
            </div>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-4">Quick Links</h3>
            <div className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start bg-white shadow-sm hover:shadow-md"
              >
                <FileText className="mr-3 h-4 w-4 text-sunrise-orange" />
                Application Forms
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start bg-white shadow-sm hover:shadow-md"
              >
                <Calendar className="mr-3 h-4 w-4 text-sunrise-green" />
                Important Dates
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start bg-white shadow-sm hover:shadow-md"
              >
                <IndianRupee className="mr-3 h-4 w-4 text-blue-600" />
                Fee Structure
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
