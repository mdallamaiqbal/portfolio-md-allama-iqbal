import Header from "./components/Header";
import Aos from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from "react";
import HeroSection from "./components/HeroSection";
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
    </div>
  );
};

export default App;