import Header from "./components/Header";
import Aos from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from "react";
import HeroSection from "./components/HeroSection";
import Education from "./components/Education";
import AboutSection from "./components/AboutSection";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
const App = () => {
  useEffect(()=>{
    Aos.init({
      duration:1000,
      once: false,
      offset: 100
    })
  },[]);
  return (
    <div className="bg-[#111827] min-h-screen">
     <Header />
     <HeroSection />
     <Education />
     <Projects />
     <Skills />
     <AboutSection />
     <ContactSection />
     <Footer />
    </div>
  );
};

export default App;