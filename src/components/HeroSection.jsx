import { Download } from "lucide-react";
import hero from '../assets/hero1.png'
const HeroSection = () => {
    return (
        <div className="relative w-full" data-aos='zoom-in-up'>
            <div className="absolute top-0 inset-x-0  h-64 flex items-start">
                <div className="h-24 w-2/3 bg-linear-to-br from-[#3AAD6D] blur-2xl invisible opacity-40 ">
                </div>
                <div className="h-20 w-3/4 bg-linear-to-r from-[#62C7A5] opacity-40 blur-2xl">
                </div>
            </div>
            <div className="w-full px-5 sm:px-8 md:px-12 lg:px-8 max-w-5xl lg:max-w-7xl mx-auto relative">
                <div className="grid lg:grid-cols-2  gap-10 xl:gap-14 relative pt-24 lg:max-w-none max-w-2xl md:max-w-3xl mx-auto">
                    <div className="lg:py-6 ">
                        <div className="text-center lg:text-left">
                            <h1 className="pt-4 text-white font-bold text-4xl md:text-5xl">
                                Hi, I'm{' '}
                                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-green-600">Md Allama Iqbal</span>
                            </h1>
                        </div>
                        <p className="text-gray-300 pt-8 text-center lg:text-left mx-auto max-w-xl">
                            MERN Stack Developer passionate about building modern full-stack web applications using MongoDB, Express.js, React, Next.js, and Node.js.
                            I love creating responsive, user-friendly, and scalable digital experiences with clean and efficient code.
                            Continuously learning new technologies and improving my skills to grow as a better developer every day.
                        </p>
                        <div className="mt-3 flex items-center gap-3 pt-p flex-col sm:flex-row sm:w-max lg:mx-0">
                            <button className="border border-green-700 px-6 md:px-7 py-3 rounded-full relative group w-full sm:w-max flex justify-center ">
                            <div className="hover:scale-105 transition-all ease-in-out flex justify-center items-center relative">
                                <div className="svg-container flex gap-2 items-center">
                                    <div className="download-loader text-white hidden"></div>
                                    <a href="https://drive.google.com/file/d/1eMfyLjG80NY_deKjRnMmZFMu-zDh2P_0/view?usp=sharing" target="_blank"  className="pl-2 text-lg text-primary ">View my resume</a>
                                </div>
                            </div>
                            </button>
                        </div>
                    </div>
                    <div className="lg:h-full md:flex ">
                        <div className="flex w-full h-96 min-h-96 lg:min-h-[none] lg:w-full lg:h-full items-center relative">
                            <div className=" absolute z-0 top-1/2 -translate-y-1/2 w-5/6 right-0 h-[calc(80%+20px)]  bg-linear-to-r opacity-25 from-[#228B22] to-primary blur-2xl">
                            </div>
                            <div className="absolute h-full z-10 p-2 -translate-y-1/2 top-1/2 lg:right-3 md:right-40 sm:right-16 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] shadow-lg border border-[#228B22] ">
                             <img src={hero} width="500" height="auto" loading="lazy" className="w-full h-full rounded-[30%_70%_70%_30%/30%_30%_70%_70%] object-cover" alt="allama iqbal photo" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;