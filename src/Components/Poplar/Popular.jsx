import data_product from "../Assets/data";
import Item from "../Items/Item";

const Popular = () => {
  return (
    <section className="relative bg-[#fff5f8] overflow-hidden">

      {/* soft glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-pink-200/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-rose-200/30 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-20">

        {/* Heading */}
        <div className="text-center max-w-xl mx-auto">

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 tracking-tight">
            Popular in <span className="text-pink-500">Women</span>
          </h1>

          {/* luxury divider */}
          <div className="w-24 h-[3px] bg-gradient-to-r from-pink-500 via-rose-400 to-pink-400 mx-auto mt-4 rounded-full"></div>

          <p className="mt-4 text-sm md:text-base text-gray-600 leading-relaxed">
            Trending styles loved by our fashion community 💗
          </p>

        </div>

        {/* Products Grid */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">

          {data_product.map((item, i) => (
            <div key={i} className="group transition duration-300">
              
              <Item
                id={item.id}
                name={item.name}
                image={item.image}
                now_price={item.new_price}
                old_price={item.old_price}
              />

              {/* subtle hover line */}
              <div className="h-[2px] w-0 bg-gradient-to-r from-pink-400 to-rose-400 mx-auto mt-2 group-hover:w-10 transition-all duration-300 rounded-full"></div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Popular;