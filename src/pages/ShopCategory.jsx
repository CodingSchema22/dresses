import { useContext, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from "../Components/Assets/dropdown_icon.png";
import Item from "../Components/Items/Item";

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);
  const [sortType, setSortType] = useState("default");

  const sortedProducts = [...all_product]
    ?.filter((item) => item.category === props.category)
    .sort((a, b) => {
      if (sortType === "low") return a.new_price - b.new_price;
      if (sortType === "high") return b.new_price - a.new_price;
      return 0;
    });

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">

      {/* Banner */}
      <div className="overflow-hidden mx-auto">
        <img
          src={props.banner}
          alt="banner"
          className="w-full sm:h-[200px] md:h-[240px] object-cover"
        />
      </div>

      {/* Top bar */}
      <div className="flex justify-between items-center mt-6 flex-wrap gap-3">
        <p className="text-sm sm:text-base text-gray-600">
          <span className="font-semibold text-black">
            {sortedProducts.length} products
          </span>
        </p>

        {/* Sort */}
        <div className="relative">
          <select
            onChange={(e) => setSortType(e.target.value)}
            className="text-sm px-3 py-1.5 pr-8 rounded-full border border-gray-300 bg-white"
          >
            <option value="default">Sort</option>
            <option value="low">Low → High</option>
            <option value="high">High → Low</option>
          </select>

          <img
            src={dropdown_icon}
            alt=""
            className="w-2.5 absolute right-2 top-1/2 -translate-y-1/2"
          />
        </div>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-12">

        {sortedProducts.map((item, i) => (
          <div key={i} className="w-full max-w-[300px] mx-auto">
            <Item
              id={item.id}
              name={item.name}
              image={item.image}
              now_price={item.new_price}
              old_price={item.old_price}
            />
          </div>
        ))}

      </div>

      {/* Load More */}
      <div className="flex justify-center mt-10">
        <button className="text-sm px-6 py-2.5 rounded-full bg-pink-500 text-white ">
          Explore More
        </button>
      </div>

    </div>
  );
};

export default ShopCategory;