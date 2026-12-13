const makes = [
  { brandName: "suzuki", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "toyota", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "honda", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "nissan", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "mitsubishi", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "mazda", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "daihatsu", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "subaru", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "isuzu", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "lexus", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "hyundai", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "kia", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "bmw", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "audi", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "volkswagen", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "ford", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "chevrolet", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "changan", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "mg", logo: "/images/makes/mercedes-benz-logo-1933.png" },
  { brandName: "proton", logo: "/images/makes/mercedes-benz-logo-1933.png" },
];

function Makes() {
  return (
    <>
      <section className="px-5 py-8 bg-[#efefef]">
        <p className="text-center text-2xl font-bold  mb-10">Click on Your Car Make to Find Used Spare Parts</p>
        <div className="grid grid-rows-6 grid-cols-6 gap-y-5">
          {
            makes.map((make) => (
              <div className="make-info text-center px-2">
                <img src={make.logo} alt="mercredes car" />
                <a href="" className="hover:bg-orange-800 hover:text-white rounded-full px-8 py-1 inline-block w-full mt-2 text-sm font-normal border border-gray-300 shadow-sm bg-white">{make.brandName}</a>
              </div>
            ))
          }
        </div>
      </section>
    </>
  )
}
export default Makes;
