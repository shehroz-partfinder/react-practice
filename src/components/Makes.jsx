import Make from "./Make";
import { useState, useEffect } from "react";

function Makes() {
  const [makes, setMakes] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/makes')
      .then(response => response.json())
      .then(data => {
        return setMakes(data)
      })
      .catch(error => console.log(error))
  }, [])

  return (
    <>
      <section className="px-5 py-8 bg-[#efefef]">
        <p className="text-center text-2xl font-bold  mb-10">Click on Your Car Make to Find Used Spare Parts</p>
        <div className="grid grid-rows-6 grid-cols-6 gap-y-5">
          {
            makes.map((make) => (
              <Make key={make.brandName} make={make} />
            ))
          }
        </div>
      </section>
    </>
  )
}
export default Makes;
