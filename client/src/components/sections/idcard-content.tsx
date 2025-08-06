import { GraduationCap, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

export default function IdCardContent() {
  const { student } = useAuth();
  const { toast } = useToast();

  const handlePrintIdCard = () => {
    toast({
      title: "Print ID Card",
      description: "ID Card printing functionality would be implemented here.",
    });
  };

  return (
    <Card>
      <CardContent className="p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Student ID Card</h2>
        
        <div className="text-center">
          <div className="w-48 h-72 mx-auto mb-8 bg-gradient-sunrise rounded-lg shadow-lg p-4 text-white relative">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 bg-white rounded-full flex items-center justify-center">
                <GraduationCap className="text-sunrise-orange h-6 w-6" />
              </div>
              
              <h4 className="font-bold text-sm mb-2">SUNRISE UNIVERSITY</h4>
              
              <div className="w-20 h-24 mx-auto mb-3 bg-white rounded-md flex items-center justify-center">
                <User className="text-gray-400 h-8 w-8" />
              </div>
              
              <p className="text-xs mb-1">{student?.name || "Student Name"}</p>
              <p className="text-xs mb-1">{student?.enrollment || "SRU22018025"}</p>
              <p className="text-xs">{student?.course || "B.A. Hons."}</p>
            </div>
            
            <div className="absolute bottom-2 left-2 right-2 text-xs">
              <p>Valid till: 2025</p>
            </div>
          </div>
          
          <Button 
            onClick={handlePrintIdCard}
            className="bg-sunrise-blue hover:bg-sunrise-blue text-white px-8 py-3"
          >
            Print ID Card
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
