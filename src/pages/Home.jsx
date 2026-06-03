import { useEffect } from "react";
import BestSeller from "../components/home/BestSeller.jsx";
import FinalCTA from "../components/home/FinalCTA.jsx";
import GalleryPreview from "../components/home/GalleryPreview.jsx";
import Hero from "../components/home/Hero.jsx";
import HowToOrder from "../components/home/HowToOrder.jsx";
import PromoHighlight from "../components/home/PromoHighlight.jsx";
import Testimonials from "../components/home/Testimonials.jsx";
import WhyChooseUs from "../components/home/WhyChooseUs.jsx";
import { setPageTitle } from "../utils/pageTitle.js";

function Home() {
  useEffect(() => {
    setPageTitle();
  }, []);

  return (
    <>
      <Hero />
      <BestSeller />
      <PromoHighlight />
      <WhyChooseUs />
      <HowToOrder />
      <Testimonials />
      <GalleryPreview />
      <FinalCTA />
    </>
  );
}

export default Home;
