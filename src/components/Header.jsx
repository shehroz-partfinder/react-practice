import { Link } from "react-router-dom";
import { User, ChevronDown } from "lucide-react";
import { useState } from "react";
import { logout } from "../services/auth";
function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('name'));
  const [activeDropdown, setActiveDropdown] = useState(false);
  const signOut = () => {
    logout();
    setIsLoggedIn(false);
  }
  const toggleDropDown = () => {
    setActiveDropdown(!activeDropdown);
  }

  return (
    <>
      <header className="px-12 py-2 flex justify-between items-center">
        <div className="logo">
          <Link to={"/"}>
            <img width={"220px"} height={"46px"} src="../../images/pf-pakistan-logo.webp" alt="partfinder pakistan" />
          </Link>
        </div>
        <div className="btns">
          <nav className=" flex justify-between items-center gap-x-4 ">
            {
              isLoggedIn ? (
                <div
                  onClick={toggleDropDown}
                  className="account relative">
                  <div className="flex justify-between items-center gap-x-1 cursor-pointer">
                    <span className="rounded-full p-2 border-2 border-gray-300 bg-[#dfdfdf] cursor-pointer ">
                      <User size={16} />
                    </span>
                    <span className="text-sm font-medium text-black">Hi, Shehroz</span>
                    <ChevronDown size={16} />
                  </div>
                  {
                    activeDropdown && (
                      <div
                        className="dropdown absolute top-10 mt-2 w-32 rounded-lg bg-white shadow-lg border border-gray-300 p-2 z-50">
                        <button
                          onClick={signOut}
                          className="w-full text-left px-3 py-2 text-sm font-medium hover:bg-gray-100 cursor-pointer rounded-lg">
                          Logout
                        </button>
                        <Link to='/admin' className="w-full text-left px-3 py-2 text-sm font-medium hover:bg-gray-100 cursor-pointer rounded-lg">
                          Dashboard
                        </Link>
                      </div>
                    )
                  }
                </div>
              ) : (
                <>
                  <Link to={'/login'} className="py-1 px-6 rounded-full bg-slate-300 text-black text-sm">
                    Supplier Login
                  </Link>
                  <Link to="/members/signup"
                    className="py-1 px-6 rounded-full bg-orange-600 text-white text-sm">
                    Become a Supplier
                  </Link>
                </>
              )
            }

            <Link to='/about-us' className="py-1 px-6 rounded-full bg-orange-600 text-sm text-white">
              About
            </Link>
          </nav>
        </div >
      </header >
    </>
  )
}

export default Header;