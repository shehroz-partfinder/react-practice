
import {
  LayoutDashboard,
  Car,
  Users,
  Truck,
  MessageSquare,
  ChartNoAxesColumn,
  Settings,
  List
} from "lucide-react";
import { FaReact } from "react-icons/fa6";


const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Listings", icon: List },
  { label: "Makes", icon: Car },
  // { label: "Users", icon: Users },
  // { label: "Suppliers", icon: Truck },
  // { label: "Messages", icon: MessageSquare },
  // { label: "Analytics", icon: ChartNoAxesColumn },
  // { label: "Settings", icon: Settings },
];

function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white p-5 md:flex md:flex-col">
      <h1 className="mb-10 text-2xl font-bold text-blue-600 flex items-center gap-2">
        React <FaReact />
      </h1>

      <nav className="space-y-2">
        {navigation.map((item, index) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href="#"
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium ${index === 0
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              <Icon size={19} />
              {item.label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
