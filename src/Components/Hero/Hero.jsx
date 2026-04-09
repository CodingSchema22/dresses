import hand_icon from "../Assets/hand_icon.png";
import arrow_icon from "../Assets/arrow.png";
import hero_image from "../Assets/hero_image.png";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#fff5f8]">

      {/* pink luxury glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[420px] h-[420px] bg-pink-300 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-140px] right-[-140px] w-[480px] h-[480px] bg-rose-300 opacity-20 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-2 items-center gap-12">

        {/* LEFT CONTENT */}
        <div className="z-10">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/70 backdrop-blur-md border border-pink-100 shadow-sm rounded-full text-xs text-pink-600 mb-5">
            <span className="tracking-widest font-medium">NEW DROP</span>
            <img src={hand_icon} alt="" className="w-4 opacity-70" />
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-tight tracking-tight">
            Feel the <span className="text-pink-500">Luxury</span> Fashion
          </h1>

          {/* Description */}
          <p className="mt-5 text-gray-600 text-sm md:text-base max-w-md leading-relaxed">
            Explore soft, elegant and modern fashion collections designed to highlight your unique style with a luxury pink aesthetic.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex items-center gap-4">

            <button className="group relative px-6 py-3 bg-pink-500 text-white text-sm rounded-full overflow-hidden transition">
              <span className="relative z-10 flex items-center gap-2">
                Shop Now
                <img src={arrow_icon} alt="" className="w-3.5 invert transition group-hover:translate-x-1" />
              </span>

              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-500 translate-y-full group-hover:translate-y-0 transition duration-300"></div>
            </button>

            <button className="px-6 py-3 text-sm border border-pink-200 text-pink-600 rounded-full hover:bg-pink-50 transition shadow-sm">
              Explore Collection
            </button>

          </div>

          {/* Trust line */}
          <p className="mt-6 text-xs text-gray-500 tracking-wide">
            Trusted by 10,000+ fashion lovers worldwide 💗
          </p>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center md:justify-end">

          {/* soft pink glow */}
          <div className="absolute w-[340px] h-[340px] bg-pink-200 blur-2xl rounded-full opacity-30"></div>

          {/* floating image */}
          <img
            src={hero_image}
            alt="hero"
            className="relative w-[260px] md:w-[340px] lg:w-[420px] object-contain drop-shadow-2xl hover:scale-105 transition duration-500"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;