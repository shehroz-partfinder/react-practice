import Listing from "./Listing";
import { useState, useEffect } from "react";

function Listings() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/listings')
      .then(response => response.json())
      .then(data => {
        return setListings(data);
      })
      .catch(error => console.log(error))
  }, [])
  return (
    <>
      <section className="px-10 py-6">
        <p className="text-center text-2xl font-bold  mb-10">Discover Best Deals on Used Spare Parts for Sale</p>
        <div className="p-4 flex flex-wrap justify-center gap-5">
          {
            listings.map(list => (
              <Listing key={list.id} list={list} />
            ))
          }

        </div>
      </section >

    </>
  )
}

export default Listings;