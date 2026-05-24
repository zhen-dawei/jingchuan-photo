import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Portfolio from "./components/Portfolio";
import Packages from "./components/Packages";
import About from "./components/About";
import Photographers from "./components/Photographers";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import { useState } from "react";
import WechatQrModal from "./components/WechatQrModal";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openBookingModal = () => setIsModalOpen(true);

  return (
    <>
      <Navbar onBookingClick={openBookingModal} />
      <Hero onBookingClick={openBookingModal} />

      <WechatQrModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <Features />
      <Portfolio />
      <Packages />
      <About />
      <Photographers />
      <Reviews />
      <Footer />
    </>
  );
}