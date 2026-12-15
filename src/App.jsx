import { useState } from 'react';
import ScrollProgress from './components/ScrollProgress/ScrollProgress.jsx';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import WhatsAppFloat from './components/WhatsAppFloat/WhatsAppFloat.jsx';
import Hero from './sections/Hero/Hero.jsx';
import Marquee from './sections/Marquee/Marquee.jsx';
import Products from './sections/Products/Products.jsx';
import WhyUs from './sections/WhyUs/WhyUs.jsx';
import Enquiry from './sections/Enquiry/Enquiry.jsx';
import Contact from './sections/Contact/Contact.jsx';
import { PRODUCTS } from './data/catalog.js';
import { useRevealOnScroll } from './hooks/useRevealOnScroll.js';

export default function App() {
  // Selected product is shared: "Enquire" on a product tile pre-fills the enquiry form.
  const [enquiryProduct, setEnquiryProduct] = useState(PRODUCTS[0].name);
  useRevealOnScroll();

  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Products onEnquire={setEnquiryProduct} />
        <WhyUs />
        <Enquiry product={enquiryProduct} onProductChange={setEnquiryProduct} />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
