const NewsLetter = () => {
  return (
    <section className="relative bg-[#fff5f8] py-16 overflow-hidden">

      {/* soft glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-pink-200/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-rose-200/30 blur-3xl rounded-full"></div>

      <div className="relative max-w-3xl mx-auto px-6 text-center">

        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
          Get Exclusive Offers 💗
        </h1>

        {/* Subtext */}
        <p className="mt-4 text-gray-600 text-sm md:text-base leading-relaxed">
          Subscribe to our newsletter and stay updated with premium drops and deals
        </p>

        {/* Input + Button */}
        <div className="mt-8 flex items-center bg-white/80 backdrop-blur-md border border-pink-100 rounded-full shadow-sm overflow-hidden max-w-md mx-auto">

          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-5 py-3 text-sm outline-none bg-transparent"
          />

          <button className="group relative px-6 py-3 bg-pink-500 text-white text-sm overflow-hidden transition active:scale-95">
            
            <span className="relative z-10">
              Subscribe
            </span>

            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-500 translate-y-full group-hover:translate-y-0 transition duration-300"></div>

          </button>

        </div>

        {/* trust text */}
        <p className="mt-4 text-xs text-gray-500 tracking-wide">
          No spam — only premium updates ✨
        </p>

      </div>
    </section>
  );
};

export default NewsLetter;