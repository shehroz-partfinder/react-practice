import { Link } from "react-router-dom";

function Header() {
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
            <Link to={'/supplier-login'} className="py-1 px-6 rounded-full bg-slate-300 text-black text-sm">
              Supplier Login
            </Link>
            <Link to={'/about-us'} className="py-1 px-6 rounded-full bg-orange-800 text-sm text-white">
              About
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Header;