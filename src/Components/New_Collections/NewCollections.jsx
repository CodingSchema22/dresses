import new_collection from "../Assets/new_collections";
import Item from "../Items/Item";

const NewCollections = () => {
  return (
    <section className="relative bg-[#fff5f8] overflow-hidden">

      {/* soft luxury glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-pink-200/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-140px] right-[-140px] w-[400px] h-[400px] bg-rose-200/30 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-20">

        {/* Heading */}
        <div className="text-center max-w-xl mx-auto">
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 tracking-tight">
            New Collections
          </h1>

          {/* luxury divider */}
          <div className="w-24 h-[3px] bg-gradient-to-r from-pink-500 via-rose-400 to-pink-400 mx-auto mt-4 rounded-full"></div>

          <p className="mt-4 text-sm md:text-base text-gray-600 leading-relaxed">
            Discover our latest premium arrivals crafted with elegance and modern style 💗
          </p>

        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-20 ">

          {new_collection.map((item, i) => {
            return (
              <div
                key={i}
                className="group transition duration-300"
              >
                <Item
                  id={item.id}
                  name={item.name}
                  image={item.image}
                  now_price={item.new_price}
                  old_price={item.old_price}
                />

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default NewCollections;