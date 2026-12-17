import { Link } from "react-router-dom"
const Footer = () => {
  return (
    <section className="px-25 pt-10 pb-3 bg-[#383d44] text-white">
      <div className="grid grid-cols-4 gap-3 border-b border-[#656565] pb-20">
        <div className="col">
          <img className="mb-2" src="../../public/images/pf-pakistan-logo.webp" alt="partfinder pakistan" />
          <p className="text-white italic text-sm">We are car spare parts price comparison website - helping you get the best local deals on used spare parts in Pakistan
          </p>
        </div>
        <div className="col px-4">
          <p className="text-orange-600 mb-3 font-semibold">Informaiton</p>
          <ul className="flex flex-col text-sm gap-2">
            <li>
              <Link to='/about-us'>
                About Us
              </Link>
            </li>
            <li>Terms & Condition</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="col px-4">
          <p className="text-orange-600 mb-3 font-semibold">Quick Links</p>
          <ul className="flex flex-col text-sm gap-2">
            <li>Supplier Login</li>
            <li>Become a Supplier</li>
            <li>Spare Part Shops</li>
            <li>FAQs</li>
            <li>Blog</li>
          </ul>
        </div>
        <div className="col px-4">
          <p className="text-orange-600 mb-3 font-semibold">Need Help?</p>
          <ul className="flex flex-col text-sm gap-2">
            <li>Contact Us</li>
          </ul>
        </div>
      </div>
      <div className="">
        <p className="text-center py-4 text-sm">
          © Copyrights Partfinder Pakistan All Rights Reserved
        </p>
      </div>
    </section>
  )
}

export default Footer