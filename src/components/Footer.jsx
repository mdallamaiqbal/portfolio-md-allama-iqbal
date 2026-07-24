

const Footer = () => {
    return (
      <footer className="mt-10 border-t border-[#33353F] text-white py-8">

  <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">

    {/* Left */}
    <p className="text-gray-400 text-sm">
      © {new Date().getFullYear()} md allama iqbal. All rights reserved.
    </p>

    {/* Middle */}
    <p className="text-gray-500 text-sm">
      Built with  using React & TailwindCSS
    </p>

  </div>

</footer>
    );
};

export default Footer;