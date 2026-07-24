
import { FaEnvelope, FaLinkedin, FaMapMarkedAlt, FaPhone } from "react-icons/fa";


const ContactSection = () => {
    const contactInfo =[
        {
            id:1,
            icon: FaEnvelope,
            title: 'Email',
            value: 'mdallamaiqbal999@gmail.com',
            link: 'mailto:mdallamaiqbal999@gmail.com'
        },
        {
            id:2,
            icon: FaLinkedin ,
            title: 'Linkedin',
            value: 'linkedin.com/in/mdallamaiqbal',
            link: 'https://www.linkedin.com/in/mdallamaiqbal'
        },
        {
            id:3,
            icon: FaPhone ,
            title: 'Phone',
            value: '+88018 2291 3954',
            link: 'tell:+88018 2291 3954'
        },
        {
            id:4,
            icon: FaMapMarkedAlt ,
            title: 'Location',
            value: 'Dhaka, Bangladesh',
            link: null
        },
    ]
    return (
       <section className="py-20 bg-gray-900" id='contact'>
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2">Let's Contact.</h2>
              <div className="w-28 h-1 mx-auto bg-primary mt-2 rounded-2xl"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-gray-400 mb-8 leading-relaxed">I'm always open to discussing new opportunities, freelance projects, or collaborations. Let's build something amazing together.</p>
                <div className="space-y-6">
                  {
                    contactInfo.map((info=>{
                        const Icon = info.icon;
                        return(
                            <div key={info.id} className="flex items-center gap-4 group">
                              <div className="flex items-center justify-center ">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                                   <Icon size={18} className="text-primary"/>
                                </div>
                                <div>
                                    <h4 className="text-white font-medium text-sm">
                                      {info.title} 
                                    </h4>
                                    {
                                        info.link ? (
                                            <a className="text-gray-500 text-sm hover:text-primary" target={info.title=== 'Location' ? '_self' : '_blank' } rel={info.title === 'Location' ? '' : 'noopener noreferrer' } href={info.link}>{info.value}</a>
                                        ):
                                        (
                                            <p className="text-gray-400 text-sm">{info.value}</p>
                                        )}
                                </div>
                              </div>
                            </div>
                        )}))}
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg p-6">
                 <form className="mb-4">
                    <div className="mb-6">
                        <label htmlFor="email" className="text-white block mb-2 text-sm font-medium">Email</label>
                    <input type="email" id="email" className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors" placeholder="your@email.com" required />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="message" className="text-white block mb-2 text-sm font-medium">Message</label>
                    <textarea type="message" id="message" className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors" placeholder="Your Message..." rows="4" required />
                    </div>
                    <button type="submit" className="w-full px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/80">Send Message</button>
                 </form>
              </div>
            </div> 
          </div>
       </section>
    );
};

export default ContactSection;