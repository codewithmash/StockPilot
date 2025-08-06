import { Link } from "wouter";
import { 
  LayoutDashboard, 
  UserPlus, 
  IdCard, 
  ClipboardList, 
  BarChart3, 
  LogOut 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

interface SidebarProps {
  currentSection: string;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { id: "admission", label: "Admission", icon: UserPlus, path: "/dashboard/admission" },
  { id: "idcard", label: "ID Card", icon: IdCard, path: "/dashboard/idcard" },
  { id: "examination", label: "Examination", icon: ClipboardList, path: "/dashboard/examination" },
  { id: "result", label: "Result", icon: BarChart3, path: "/dashboard/result" },
];

export default function Sidebar({ currentSection }: SidebarProps) {
  const { logout } = useAuth();
  const { toast } = useToast();

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
  };

  return (
    <aside className="w-60 bg-white shadow-sm min-h-screen">
      <nav className="p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;
            
            return (
              <li key={item.id}>
                <Link href={item.path}>
                  <a
                    className={cn(
                      "flex items-center space-x-3 p-3 rounded-md transition duration-200",
                      isActive
                        ? "bg-red-50 text-sunrise-orange border-l-3 border-sunrise-orange"
                        : "text-gray-700 hover:bg-gray-100"
                    )}
                  >
                    <Icon className={cn(
                      "h-5 w-5",
                      isActive ? "text-sunrise-orange" : "text-gray-500"
                    )} />
                    <span>{item.label}</span>
                  </a>
                </Link>
              </li>
            );
          })}
          
          <li className="pt-4 border-t">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 text-red-600 p-3 rounded-md hover:bg-red-50 transition duration-200 w-full text-left"
            >
              <LogOut className="h-5 w-5" />
              <span>Log out</span>
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
