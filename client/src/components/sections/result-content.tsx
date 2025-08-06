import { useQuery } from "@tanstack/react-query";
import { Search, Printer } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAuth } from "@/lib/auth";
import { ExamResult } from "@/types/student";

export default function ResultContent() {
  const { student } = useAuth();

  const { data: results = [], isLoading } = useQuery({
    queryKey: ["/api/students", student?.id, "results"],
    enabled: !!student?.id,
  });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto mb-4"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold text-gray-800">Examinations Result</h2>
      </div>
      
      {/* Result Summary */}
      <div className="bg-yellow-50 border-b p-4">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-gray-800">Result Summary</h3>
          <span className="text-sm text-gray-600">{results.length} Records Found</span>
        </div>
      </div>

      {/* Results Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead>Examination</TableHead>
              <TableHead>Enrollment</TableHead>
              <TableHead>Course</TableHead>
              <TableHead>Stream</TableHead>
              <TableHead>Year/Sem</TableHead>
              <TableHead>MO/MM</TableHead>
              <TableHead>Result</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {results.map((result: ExamResult) => (
              <TableRow key={result.id}>
                <TableCell>{result.examination}</TableCell>
                <TableCell>{student?.enrollment}</TableCell>
                <TableCell>{student?.course}</TableCell>
                <TableCell>{student?.stream}</TableCell>
                <TableCell>{result.yearSem}</TableCell>
                <TableCell>{result.marksObtained}/{result.maxMarks}</TableCell>
                <TableCell>
                  <Badge 
                    variant={result.result === "Pass" ? "default" : "destructive"}
                    className={result.result === "Pass" ? "bg-green-100 text-green-800" : ""}
                  >
                    {result.result}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-blue-600 hover:text-blue-800"
                      title="View Details"
                    >
                      <Search className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-yellow-600 hover:text-yellow-800"
                      title="Print Result"
                    >
                      <Printer className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
