import { Calendar, Download, ClipboardList, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ExaminationContent() {
  return (
    <Card>
      <CardContent className="p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Examination Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <Calendar className="text-blue-600 h-8 w-8 mb-3" />
            <h3 className="font-semibold text-gray-800 mb-2">Exam Schedule</h3>
            <p className="text-sm text-gray-600 mb-4">View upcoming examination dates and timetables</p>
            <Button variant="link" className="text-blue-600 font-medium hover:text-blue-800 p-0">
              View Schedule →
            </Button>
          </div>
          
          <div className="bg-green-50 p-6 rounded-lg">
            <Download className="text-green-600 h-8 w-8 mb-3" />
            <h3 className="font-semibold text-gray-800 mb-2">Admit Card</h3>
            <p className="text-sm text-gray-600 mb-4">Download your examination admit card</p>
            <Button variant="link" className="text-green-600 font-medium hover:text-green-800 p-0">
              Download →
            </Button>
          </div>
          
          <div className="bg-orange-50 p-6 rounded-lg">
            <ClipboardList className="text-orange-600 h-8 w-8 mb-3" />
            <h3 className="font-semibold text-gray-800 mb-2">Exam Forms</h3>
            <p className="text-sm text-gray-600 mb-4">Fill and submit examination application forms</p>
            <Button variant="link" className="text-orange-600 font-medium hover:text-orange-800 p-0">
              Apply →
            </Button>
          </div>
        </div>
        
        <Alert className="mt-8 bg-yellow-50 border-yellow-200">
          <AlertTriangle className="h-4 w-4 text-yellow-600" />
          <AlertDescription className="text-gray-700">
            <h4 className="font-semibold mb-2">Important Notice</h4>
            Students must carry valid ID proof and admit card to the examination hall. Late entries will not be permitted.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
