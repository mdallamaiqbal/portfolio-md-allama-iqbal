// import {
//   Layout,
//   FileCode,
//   Braces,
//   Atom,
//   Wind,
//   Server,
//   Database,
//    Github,
// } from "lucide-react";

import { Atom, Braces, Database, FileCode, GitBranch, Layout, Server, Wind } from "lucide-react";


const Skills = () => {
    const SkillsData = [
  {
    id: 1,
    name: "HTML & CSS",
    width: "95%",
    icon: Layout,
  },
  {
    id: 2,
    name: "JavaScript",
    width: "85%",
    icon: FileCode,
  },
  {
    id: 3,
    name: "Tailwind CSS",
    width: "90%",
    icon: Wind,
  },
  {
    id: 4,
    name: "React.js",
    width: "88%",
    icon: Atom,
  },
  {
    id: 5,
    name: "Next.js",
    width: "80%",
    icon: Braces,
  },
  {
    id: 6,
    name: "Node.js",
    width: "75%",
    icon: Server,
  },
  {
    id: 7,
    name: "Express.js",
    width: "72%",
    icon: Server,
  },
  {
    id: 8,
    name: "MongoDB",
    width: "78%",
    icon: Database,
  },
  {
    id: 9,
    name: "Git & GitHub",
    width: "82%",
    icon: GitBranch ,
  },
];
    return (
        <section className="text-white pt-16 relative overflow-hidden" id='skills'>
           <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">
              <div data-aos='fade-right'>
                <h2 className="text-4xl md:text-5xl font-extrabold mb-12">
                  Technical <span className="text-primary">Skills</span>
                </h2>
                <div className="space-y-4">
                    {
                        SkillsData.map((skill)=>{
                            const SkillIcon = skill.icon;
                            return(
                            <div key={skill.id} className="group">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-3">
                                  <div className="p-2 bg-[#111a3e] rounded-lg group-hover:bg-primary transition-colors duration-300 ">
                                    <SkillIcon size={20} className="text-primary group-hover:text-white"/>
                                  </div>
                                   <span className="font-medium tracking-wide">
                                    {skill.name}
                                   </span>
                                </div>
                                <span className="text-primary font-bold">
                                    {skill.width}
                                </span>
                                </div>
                                <div className="h-2 w-full bg-[#131d30] rounded-full
                                p-0.5 ">
                                    <div className="h-full rounded-full  bg-linear-to-r from-primary to-[#3AAD6D] shadow-[0_0_10px_#3AAD6D]" style={{width: skill.width}}>

                                    </div>
                                </div>
                              </div>
                            
                            )
                        })
                    }
                </div>
              </div>
            
           </div>
        </section>
    );
};

export default Skills;