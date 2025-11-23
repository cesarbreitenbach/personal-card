import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductsSection from './components/ProductSection';
import ServicesSection from './components/ServicesSection';
import { GlobalStyles } from './styles/GlobalStyes';
import ContactSection from './components/ContatctSection';
import ChatController from './components/ChatController';

function App() {
   useEffect(() => {
      AOS.init({
         duration: 800,
         once: true,
         offset: 50,
      });
   }, []);
   return (
      <>
         <GlobalStyles />
         <Header />
         <main>
            <HeroSection />
            <AboutSection />
            <ServicesSection />
            <ProductsSection />
            <ContactSection />
         </main>
         <Footer />
         <ChatController />
      </>
   );
}

export default App;
