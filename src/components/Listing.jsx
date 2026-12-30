const Listing = ({ list }) => {
  return (
    <>
      <article style={{ width: "220px" }} className="p-2 rounded-sm shadow-xl" >
        <img className="w-full h-25" src={list?.image} alt={list?.description} />
        <p className="text-sm font-semibold my-4">{list?.description}</p>
        <p className="text-sm text-orange-800 font-medium">Click To Request Quote</p>
        <ul className="mt-2 mb-8">
          <li className="flex gap-1">
            <span className="text-start text-sm flex-1 text-black">Availlability: </span>
            <span className="text-start text-sm flex-1 text-gray-500 font-medium">{list?.availability}</span>
          </li>
          <li className="flex gap-1">
            <span className="text-start text-sm flex-1  text-black">Condition: </span>
            <span className="text-start text-sm flex-1  text-gray-500 font-medium">{list?.condition}</span>
          </li>
          <li className="flex gap-1">
            <span className="text-start text-sm flex-1  text-black">Delivery: </span>
            <span className="text-start text-sm flex-1  text-gray-500 font-medium">{list?.delivery}</span>
          </li>
          <li className="flex gap-1">
            <span className="text-start text-sm flex-1  text-black">Warranty: </span>
            <span className="text-start text-sm flex-1  text-gray-500 font-medium">{list?.warranty}</span>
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
    </>
  )
}

export default Listing;
