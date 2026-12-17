import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="bg-linear-to-r from-orange-200 via-orange-400 to-orange-500 h-screen w-full pt-10 text-center">
      <h1 className="text-8xl font-bold text-white">404</h1>
      <p className="mt-4 text-xl text-white mb-5">Sorry page not found.</p>
      <Link to="/" className="mt-6 rounded-full bg-black text-white px-6 py-2">
        Go Home
      </Link>
    </section>

  );
};

export default NotFound;