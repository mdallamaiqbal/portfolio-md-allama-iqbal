const Projects = () => {
    const projects = [
        {
            id: 1,
            img: "/assets/img1.png",
            title: 'Pet Shop',
            desc: 'PetShop is a full-stack pet marketplace where users can browse and purchase their favorite pets with ease. Pet shop owners can securely add, update, manage, and delete pet listings, monitor inventory, and streamline daily store operations efficiently.',
            tech: ['Next.js', 'TailwindCSS', 'HeroUI', 'MongoDB', 'Express.js'],
            live: "https://pet-shop-one-phi.vercel.app",
            github: "https://github.com/mdallamaiqbal/PetShop"
        },
        {
            id: 2,
            img: "/assets/img2.png",
            title: 'Ideas Vault',
            desc: 'IdeaVault is a startup idea sharing platform where users can post their business ideas and share them with others. Other users can view, like, and comment on ideas, giving feedback and helping improve concepts. It creates a community where startup ideas grow through collaboration and discussion.',
            tech: ['Next.js', 'TailwindCSS', 'HeroUI', 'MongoDB', 'Express.js'],
            live: "https://ideas-vault-tau.vercel.app",
            github: "https://github.com/mdallamaiqbal/Ideas-Vault"
        },
        {
            id: 3,
            img: "/assets/img3.png",
            title: 'KeenKeeper',
            desc: 'KeenKeeper is a personal relationship management app that helps users track and nurture meaningful connections with friends, colleagues, and contacts. It allows users to set contact goals, monitor interaction history, and stay updated with smart reminders for follow-ups and relationships.',
            tech: ['React', 'TailwindCSS', 'DaisyUI'],
            live: "https://my-project-keen-keeper.netlify.app",
            github: "https://github.com/mdallamaiqbal/Keen-Keeper"
        }
        
    ]
    return (
        <section className="py-16 bg-gray-900" id='projects'>
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-10">
                    <h2 className="text-4xl md:text-5xl font-extrabold 
                  text-white pb-3">Projects</h2>
                    <div className="w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl">
                    </div>
                    <div className=" mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {
                            projects.map((project) => {
                                return (
                                    <div 
                                        className="shadow-2xl h-full flex flex-col overflow-hidden rounded-lg group transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_25px_-5px_rgba(var(--primary-rgb),0.3)]" 
                                        key={project.id}
                                    >
                                        <div className="relative h-48 w-full overflow-hidden bg-[#111a3e]/90">
                                            <img 
                                                src={project.img} 
                                                alt={project.title} 
                                                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-in-out" 
                                            />
                                        </div>
                                        <div className="py-5 px-4 bg-[#111a3e]/50 flex flex-col flex-1">
                                            <h2 className="text-lg font-semibold text-white group-hover:text-primary transition-colors duration-300">{project.title}</h2>
                                            <p className="text-gray-400 text-sm mt-1">
                                                {project.desc}
                                            </p>
                                            <div className="flex flex-wrap gap-1.5 mt-3">
                                                {project.tech.map((tec, ind) => (
                                                    <span
                                                        key={ind}
                                                        className="text-xs px-2 py-0.5 bg-gray-700 text-gray-300 rounded hover:bg-primary hover:text-white transition-all duration-300 hover:scale-105"
                                                    >
                                                        {tec}
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="flex gap-3 mt-4">
                                                <a
                                                    href={project.live}
                                                    target="_blank"
                                                    className="px-3 py-1 bg-primary text-white text-sm rounded transition-all duration-300 hover:opacity-90 hover:scale-105 active:scale-95 shadow-md"
                                                >
                                                    Live
                                                </a>

                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    className="px-3 py-1 bg-gray-700 text-white text-sm rounded transition-all duration-300 hover:bg-gray-600 hover:scale-105 active:scale-95 shadow-md"
                                                >
                                                    GitHub
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                    </div>
                </div>
            </div>
        </section>

    );
};

export default Projects;