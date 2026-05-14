import { useState } from "react";


const Header = () => {
    const [isMenuOpen, setIsMenuOpen]=useState(false);
    const menuItems = [
        {name:'About', href:'#about'},
        {name:'Skills', href:'#skills'},
        {name:'Projects', href:'#projects'},
        {name:'Contact', href:'#contact'},
    ];
    const scrollToSection = (href)=>{
        setIsMenuOpen(false);
        document.querySelector(href)?.scrollIntoView({
            behavior:'smooth'
        })
    }
    return (
       <header className="relative z-50 px-6 py-7">
         <div className="max-w-7xl mx-auto flex justify-between items-center">
            {/*logo*/}
        <div className="text-white text-3xl font-black cursor-pointer"> 
            PORTFOLIO <span className="text-primary">.</span>
            </div>
           
         </div>
       </header>
    );
};

export default Header;