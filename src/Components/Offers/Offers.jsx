import exclusive_image from "../Assets/exclusive_image.png";

const Offers = () => {
  return (
    <section className="relative bg-[#fff5f8] overflow-hidden py-16 md:py-24">

      {/* luxury glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-pink-200/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-140px] right-[-140px] w-[400px] h-[400px] bg-rose-200/30 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 items-center gap-12">

        {/* LEFT CONTENT */}
        <div>

          {/* small badge */}
          <div className="inline-block px-4 py-1.5 bg-white/70 backdrop-blur-md border border-pink-100 rounded-full text-xs text-pink-600 tracking-widest mb-4">
            LIMITED OFFER
          </div>

          {/* Heading */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight tracking-tight">
            Exclusive <br />
            <span className="text-pink-500">Offers For You</span>
          </h1>

          {/* Subtext */}
          <p className="mt-5 text-gray-600 text-sm md:text-base max-w-md leading-relaxed">
            Discover premium deals on our best-selling collections. Designed for style, priced for a limited time 💗
          </p>

          {/* Button */}
          <button className="mt-8 group relative px-6 py-3 bg-pink-500 text-white text-sm rounded-full overflow-hidden transition active:scale-95">
            
            <span className="relative z-10 tracking-wide">
              Check Now
            </span>

            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-500 translate-y-full group-hover:translate-y-0 transition duration-300"></div>

          </button>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center md:justify-end">

          {/* soft glow */}
          <div className="absolute w-[320px] h-[320px] bg-pink-200 blur-2xl rounded-full opacity-30"></div>

          <img
            src={exclusive_image}
            alt="offers"
            className="relative w-[260px] md:w-[340px] lg:w-[420px] object-contain 
                       transition duration-500 hover:scale-105"
          />

        </div>

      </div>
    </section>
  );
};

export default Offers;