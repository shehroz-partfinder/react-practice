import Faqs from "../components/Faqs";
import Hero from "../components/Hero";
import Listings from "../components/Listings";
import Makes from "../components/Makes";

const HomePage = () => {
  return (
    <>
      <Hero />
      <Listings />
      <Makes />
      <Faqs />
    </>
  );
};

export default HomePage;
