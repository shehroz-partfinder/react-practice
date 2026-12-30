import Make from "./Make";
import { useState, useEffect } from "react";
import { getMakes } from "../services/makeServices";
import { showDevelopmentErrorMessages } from "../utils/helpers";

function Makes() {
  const [makes, setMakes] = useState([]);

  useEffect(() => {
    getMakes()
      .then(response => {
        return setMakes(response.data)
      })
      .catch(error => {
        showDevelopmentErrorMessages(error)
      })
  }, [])

  return (
    <>
      <section className="px-10 py-8 bg-[#efefef]">
        <p className="text-center text-2xl font-bold  mb-10">Click on Your Car Make to Find Used Spare Parts</p>
        <div className="grid grid-flow-row grid-cols-6 gap-y-5">
          {
            makes && makes.length > 0 ? (
              makes.map((make) => (
                <Make key={make.brandName} make={make} />
              ))
            ) : (
              <div className="text-center col-span-6">No Makes Found!</div>
            )
          }
        </div>
      </section>
    </>
  )
}
export default Makes;
