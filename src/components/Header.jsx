function Header() {
  return (
    <>
      <header className="px-12 py-2 flex justify-between items-center">
        <div className="logo">
          <a href="https://www.thepartfinder.pk/" target="__blank">
            <img width={"220px"} height={"46px"} src="../../public/images/pf-pakistan-logo.webp" alt="partfinder pakistan" />
          </a>
        </div>
        <div className="btns flex justify-between items-center gap-x-4 ">
          <a href="" className="py-1 px-4 rounded-full bg-slate-300 text-white text-sm">
            Supplier Login
          </a>
          <a href="" className="py-1 px-4 rounded-full bg-orange-800 text-sm text-white">
            Become a Supplier
          </a>
        </div>
      </header>
    </>
  )
}

export default Header;