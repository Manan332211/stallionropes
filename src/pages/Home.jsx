import React from "react";
import { Helmet } from "react-helmet-async";
import CaresoulsComponent from "../components/Caresouls";
import Service from "../components/Service";
import RopeCaresouls from "../components/RopeCaresouls";
import IndustryFocus from "../components/IndustryFocus";
import Counter from "../components/Counter";
import ChooseUs from "../components/ChooseUs";
import ContactUs from "../components/ContactUs";
import Header from "../components/Navbar";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
     {/* SEO Meta Tags */}
     <Helmet>
        <title>Stallion Ropes - Premium Ropes, Nets & Cordage Manufacturer</title>
        <meta
          name="description"
          content="Stallion Ropes has been providing world-class ropes, nets, and cordage solutions since 1990. Serving shipping, marine, sports, industrial and aquaculture industries."
        />
        <meta
          name="keywords"
          content="ropes, nets, marine ropes, safety nets, sports nets, fishing nets, aquaculture nets, pp ropes, hdpe ropes, twine, yarn,hdpe bags,braided twine, braided nets, cordage, Stallion Ropes"
        />
            <meta property="og:image" content="/caresouls/Home 1.jpg" />
            <meta property="og:type" content="website" />
            <meta property="og:title" content="Stallion Ropes - Premium Ropes, Nets & Cordage Manufacturer" />
            <meta property="og:description" content="Stallion Ropes has been providing world-class ropes, nets, and cordage solutions since 1990. Serving shipping, marine, sports, industrial and aquaculture industries." />
            <meta property="og:url" content="https://stallionropes.com/" />
      </Helmet>
      <Header />
      <div>
        <CaresoulsComponent />
      </div>
      <div className="p-4 service-responsive">
        <Service />
      </div>
      <RopeCaresouls />
      <div className="industry-responsive">
        <IndustryFocus />
      </div>
      <div className="counter-responsive">
        <Counter />
      </div>
      <div className="choose-responsive">
        <ChooseUs />
      </div>
      <div className="contact-responsive">
        <ContactUs />
      </div>
      <Footer />
    </>
  );
};

export default Home;
