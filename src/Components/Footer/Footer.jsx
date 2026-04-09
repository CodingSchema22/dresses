import footer_logo from "../Assets/logo_big.png";
import instagram_icon from "../Assets/instagram_icon.png";
import pinterest_icon from "../Assets/pintester_icon.png";
import whatsapp_icon from "../Assets/whatsapp_icon.png";

const Footer = () => {
  return (
    <footer className="relative bg-[#fff5f8] text-gray-600 pt-16 pb-8 overflow-hidden">

      {/* soft glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-pink-200/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-rose-200/30 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={footer_logo} alt="logo" className="w-10" />
            <p className="text-xl font-semibold text-gray-900 tracking-widest">
              SHOPPER
            </p>
          </div>

          {/* Links */}
          <ul className="flex flex-wrap justify-center gap-8 text-sm tracking-wide">
            {["Company", "Products", "Offices", "About", "Contact"].map((item, i) => (
              <li key={i} className="relative cursor-pointer group">
                {item}

                {/* underline hover */}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-pink-500 to-rose-400 transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>

          {/* Social Icons */}
          <div className="flex items-center gap-4">

            {[instagram_icon, pinterest_icon, whatsapp_icon].map((icon, i) => (
              <div
                key={i}
                className="group bg-white/70 backdrop-blur-md border border-pink-100 p-2.5 rounded-full 
                hover:shadow-md hover:-translate-y-1 transition duration-300 cursor-pointer"
              >
                <img
                  src={icon}
                  alt=""
                  className="w-4 opacity-70 group-hover:opacity-100 transition"
                />
              </div>
            ))}

          </div>

        </div>

        {/* Divider */}
        <div className="mt-12 h-[1px] bg-gradient-to-r from-transparent via-pink-200 to-transparent"></div>

        {/* Bottom Text */}
        <p className="mt-6 text-center text-xs text-gray-500 tracking-wide">
          © 2026 Shopper. Crafted with elegance 💗
        </p>

      </div>
    </footer>
  );
};

export default Footer;