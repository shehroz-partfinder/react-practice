
import {
  Search,
  Bell,
  Menu,
} from "lucide-react";
function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-5 md:px-8">
      <div className="flex items-center gap-3">
        <button className="text-gray-600 md:hidden">
          <Menu />
        </button>

        <div className="hidden items-center gap-3 rounded-lg bg-gray-100 px-4 py-2 sm:flex">
          <Search size={18} className="text-gray-400" />
          <input
            placeholder="Search anything..."
            className="w-48 bg-transparent text-sm outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-5">
        <Bell className="text-gray-500" />
        <div className="text-right">
          <p className="text-sm font-semibold">{localStorage.getItem('name')}</p>
          <p className="text-xs text-gray-500">Administrator</p>
        </div>
      </div>
    </header>
  );
}

export default Header;

