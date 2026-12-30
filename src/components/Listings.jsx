import Listing from "./Listing";
import { useState, useEffect } from "react";
import { getListings } from "../services/listingServices";
import { showDevelopmentErrorMessages } from "../utils/helpers";

function Listings() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    getListings()
      .then(response => {
        return setListings(response.data)
      })
      .catch(error => {
        showDevelopmentErrorMessages(error)
      })
  }, [])

  return (
    <>
      <section className="px-10 py-6">
        <p className="text-center text-2xl font-bold  mb-10">Discover Best Deals on Used Spare Parts for Sale</p>
        <div className="p-4 flex flex-wrap justify-center gap-5">
          {
            listings && listings.length > 0 ? (listings.map(list => (
              <Listing key={list.id} list={list} />
            ))
            ) :
              (
                <p>No Listings Found!</p>
              )
          }
        </div>
      </section>
    </>
  )
}

export default Listings;