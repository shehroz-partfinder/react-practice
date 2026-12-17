import FormButton from "./FormButton";

function Hero() {
  return (
    <>
      <section className="py-2 px-8 text-center bg-[#dfdfdf]">
        <div className="px-8">
          <h1 className="text-3xl font-medium">Compare Prices of Car Parts from Top Sellers in Pakistan
          </h1>
          <div className="flex gap-x-6 justify-center items-center py-2">
            <div className="form border-2 border-orange-600 rounded-sm w-1/2 max-w-xs p-5 bg-white">
              <form action="">
                <p className="text-sm font-semibold">100% FREE</p>
                <p className="text-orange-600 font-bold text-lg mb-3">Search Your Part Here</p>
                <div className="options flex flex-col gap-3">
                  <select name="" id="" className="text-sm font-normal p-2 bg-[#dfdfdf] rounded-sm border-2 border-[#cccccc]">
                    <option value="" className="">Select Your Make</option>
                  </select>
                  <select name="" id="" className="text-sm font-normal py-2 bg-[#dfdfdf] rounded-sm border-2 border-[#cccccc]">
                    <option value="" className="">Select Your Model</option>
                  </select>
                  <select name="" id="" className="text-sm font-normal py-2 bg-[#dfdfdf] rounded-sm border-2 border-[#cccccc]">
                    <option value="" className="">Select Your Model Year</option>
                  </select>

                  <FormButton className="rounded-full text-center py-2 font-semibold text-white bg-orange-600">
                    Find My Part
                  </FormButton>
                </div>
              </form>
            </div>
            <div className="side-image max-w-lg">
              <img src="../../public/images/p-parts (1).webp" alt="partfinder parts" />
            </div>
          </div>
        </div >
      </section >
    </>
  )
}

export default Hero;
