import about from '../assets/hero1.png'

const AboutSection = () => {
    return (
        <section className="text-white mt-16 relative overflow-hidden" id="about">
         <div className="max-w-7xl mx-auto px-4 md:grid md:grid-cols-2 gap-12 items-center py-16 xl:px-16 relative z-10">
            <div data-aos='fade-right'>
                <h2 className="text-white text-4xl md:text-5xl font-extrabold mb-6">More 
                <span className="text-primary"> About </span> Me
                </h2>
                <p className="text-gray-400 text-base lg:text-lg mb-10 leading-relaxed">
                    Driven by curiosity and creativity, I enjoy building modern web applications that combine clean design with smooth user experience. <br /> <br /> My journey in web development continues through constant learning, real-world projects, and exploring new technologies in the MERN ecosystem.
                </p>
            </div>
            <div className="mt-16 md:mt-0 flex justify-center items-center lg:justify-end relative" data-aos='fade-left'>
              <div className="relative w-64 h-64 md:w-96 md:h-96">
                <div className="absolute inset-0 z-0 rounded-full shadow-lg border border-green-300 translate-x-4 translate-y-4 "> </div>
                <div className="relative z-10 w-full h-full bg-[#111a3e] rounded-full overflow-hidden border border-[#1f1641]">
                    <img src={about} className='w-full h-full object-cover transition-transform duration-300 hover:scale-110 ' alt="about" />
                </div>
              </div>
            </div>
         </div>
        </section>
    );
};

export default AboutSection;