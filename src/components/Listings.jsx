const listings = [
  {
    image: "/images/available-for-all-models-of-toyota-2019-city-pre-collision-sensor-used-88181-12030-21832-1.webp",
    description: "Subaru Forester 2014–2015, Xenon HID Headlight Ballast Control Unit Used with Igniter & D4S Bulb, Used 85967-B2040",
  },
  {
    image: "/images/available-for-all-models-of-toyota-2019-city-pre-collision-sensor-used-88181-12030-21832-1.webp",
    description: "Toyota Corolla 2014–2016, Front Bumper Reinforcement Beam Used 52021-02530",
  },
  {
    image: "/images/available-for-all-models-of-toyota-2019-city-pre-collision-sensor-used-88181-12030-21832-1.webp",
    description: "Honda Civic 2016–2018, Left Side Headlight Assembly LED Used 33150-TBA-A11",
  },
  {
    image: "/images/available-for-all-models-of-toyota-2019-city-pre-collision-sensor-used-88181-12030-21832-1.webp",
    description: "Suzuki Cultus 2017–2020, Engine Control Module ECU Used 33920-68R50",
  },
  {
    image: "/images/available-for-all-models-of-toyota-2019-city-pre-collision-sensor-used-88181-12030-21832-1.webp",
    description: "Nissan Dayz 2013–2018, Power Steering Pump Used 49110-6A00A",
  },
  {
    image: "/images/available-for-all-models-of-toyota-2019-city-pre-collision-sensor-used-88181-12030-21832-1.webp",
    description: "Mitsubishi Lancer 2008–2015, Alternator Assembly Used 1800A280",
  },
  {
    image: "/images/available-for-all-models-of-toyota-2019-city-pre-collision-sensor-used-88181-12030-21832-1.webp",
    description: "Hyundai Tucson 2016–2020, Rear Tail Light Left Side Used 92401-D3500",
  },
  {
    image: "/images/available-for-all-models-of-toyota-2019-city-pre-collision-sensor-used-88181-12030-21832-1.webp",
    description: "Kia Sportage 2017–2021, Front Brake Caliper Right Side Used 58110-D9A00",
  },
];

function Listings() {
  return (
    <>
      <section className="px-10 py-6">
        <p className="text-center text-2xl font-bold  mb-10">Discover Best Deals on Used Spare Parts for Sale</p>
        <div className="p-4 flex flex-wrap justify-center gap-5">
          {
            listings.map(list => (
              <article style={{ width: "220px" }} className="p-2 rounded-sm shadow-xl">
                <img className="w-full h-25" src={list.image} alt={list.description} />
                <p className="text-sm font-semibold my-4">{list.description}</p>
                <p className="text-sm text-orange-800 font-medium">Click To Request Quote</p>
                <ul className="mt-2 mb-8">
                  <li className="flex gap-1">
                    <span className="text-start text-sm flex-1 text-black">Availlability: </span>
                    <span className="text-start text-sm flex-1 text-gray-500 font-medium">In Stock:</span>
                  </li>
                  <li className="flex gap-1">
                    <span className="text-start text-sm flex-1  text-black">Condition: </span>
                    <span className="text-start text-sm flex-1  text-gray-500 font-medium">Used:</span>
                  </li>
                  <li className="flex gap-1">
                    <span className="text-start text-sm flex-1  text-black">Delivery: </span>
                    <span className="text-start text-sm flex-1  text-gray-500 font-medium">In Stock:</span>
                  </li>
                  <li className="flex gap-1">
                    <span className="text-start text-sm flex-1  text-black">Warranty: </span>
                    <span className="text-start text-sm flex-1  text-gray-500 font-medium">Ask Supplier:</span>
                  </li>
                </ul>
                <div className="butons flex justify-between gap-2 bg-[#efefef]">
                  <button className="text-sm border rounded-sm w-full p-1 border-green-400">
                    WhattsApp
                  </button>
                  <button className="text-sm border rounded-sm w-full p-1 border-blue-400">
                    Click To Call
                  </button>
                </div>
              </article>
            ))
          }

        </div>
      </section >

    </>
  )
}

export default Listings;