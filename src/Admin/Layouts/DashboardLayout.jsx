import Sidebar from "../../Admin/Partials/Sidebar";
import Header from "../Partials/Header";
import { Outlet } from "react-router-dom";


function DashboardLayout() {

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Header />
        {/* Dashboard Content */}
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
