import { Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { showDevelopmentErrorMessages } from "../../../api/helpers";
import { getListings, getMakes } from "../../../api/Api";

function StatCard({ title, value, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>

      <div className="mt-3 flex items-end justify-between">
        <h2 className="text-2xl font-bold text-gray-900">{value}</h2>
      </div>

      <p className="mt-3 text-xs text-gray-400">
        Compared to last month
      </p>
    </div>
  );
}

function RecentListings() {
  const listings = [
    { name: "Oil Filter", vehicle: "Toyota Corolla", price: "$15" },
    { name: "Headlight", vehicle: "Honda Civic", price: "$80" },
    { name: "Brake Disc", vehicle: "Suzuki Swift", price: "$35" },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 p-5">
        <h2 className="font-semibold text-gray-800">Recent Listings</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="p-4">Part</th>
              <th className="p-4">Vehicle</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {listings.map((listing) => (
              <tr key={listing.name} className="border-t border-gray-100">
                <td className="p-4 font-medium">{listing.name}</td>
                <td className="p-4 text-gray-500">{listing.vehicle}</td>
                <td className="p-4">{listing.price}</td>
                <td className="p-4">
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-700">
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function HomePage() {
  const isLoggedIn = localStorage.getItem("name")

  if (!isLoggedIn) {
    return <Navigate to="/login" />
  }


  const [listingsCount, setListingsCount] = useState([]);
  const [makesCount, setMakesCount] = useState([]);

  const stats = [
    { title: "Total Listings", value: listingsCount, color: "blue" },
    { title: "Makes", value: makesCount, color: "purple" },
    { title: "Total Users", value: "8,420", color: "green" },
    { title: "Active Suppliers", value: "856", color: "orange" },
  ];


  useEffect(() => {
    const loadData = async () => {
      try {
        const [listingsRes, makesRes] = await Promise.all([
          getListings(),
          getMakes()
        ])
        setListingsCount(listingsRes.data.length)
        setMakesCount(makesRes.data.length)
      } catch (error) {
        showDevelopmentErrorMessages(error)
      }
    }
    loadData()
  }, [])


  return (
    <section className="p-5 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back!
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Here's what's happening with your platform today.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Main Content */}
      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* <div className="xl:col-span-2">
          <RecentListings />
        </div> */}
        {/* 
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="font-semibold text-gray-800">
            Quick Actions
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button className="rounded-lg bg-blue-50 p-4 text-sm font-medium text-blue-700 hover:bg-blue-100">
              + Add Listing
            </button>

            <button className="rounded-lg bg-purple-50 p-4 text-sm font-medium text-purple-700 hover:bg-purple-100">
              Manage Users
            </button>

            <button className="rounded-lg bg-green-50 p-4 text-sm font-medium text-green-700 hover:bg-green-100">
              View Reports
            </button>

            <button className="rounded-lg bg-orange-50 p-4 text-sm font-medium text-orange-700 hover:bg-orange-100">
              Settings
            </button>
          </div>
        </div> */}
      </div>
    </section>
  );


}

export default HomePage;


