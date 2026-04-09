import { useState, useContext } from "react";
import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";
import { ShopContext } from "../../Context/ShopContext";

const ProductDisplay = ({ product }) => {
  if (!product) return null;

  const { addtoCart } = useContext(ShopContext);

  const [mainImage, setMainImage] = useState(product.image);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-12">

      <div className="grid md:grid-cols-2 gap-12">

        {/* LEFT SIDE */}
        <div className="flex gap-4">

          {/* Thumbnails */}
          <div className="flex flex-col gap-3">

            {[1, 2, 3, 4].map((_, i) => (
              <img
                key={i}
                src={product.image}
                alt=""
                onClick={() => setMainImage(product.image)}
                className="w-16 h-16 object-cover rounded-xl border border-pink-100 
                           cursor-pointer hover:scale-110 hover:border-pink-300 
                           transition duration-300"
              />
            ))}

          </div>

          {/* Main Image */}
          <div className="flex-1 bg-[#fff5f8] rounded-2xl p-6 flex items-center justify-center relative overflow-hidden">

            {/* glow */}
            <div className="absolute w-[200px] h-[200px] bg-pink-200/30 blur-3xl rounded-full"></div>

            <img
              src={mainImage}
              alt={product.name}
              className="max-h-[380px] object-contain relative z-10 
                         transition duration-500 hover:scale-105"
            />

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col justify-center">

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 leading-snug">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-4">
            {[...Array(4)].map((_, i) => (
              <img key={i} src={star_icon} className="w-4" />
            ))}
            <img src={star_dull_icon} className="w-4" />
            <p className="text-sm text-gray-500 ml-2">(122 reviews)</p>
          </div>

          {/* Price */}
          <div className="mt-6 flex items-end gap-3">
            <span className="text-3xl font-bold text-pink-500">
              ${product.new_price}
            </span>
            <span className="text-gray-400 line-through text-lg">
              ${product.old_price}
            </span>
          </div>

          {/* Description */}
          <p className="mt-6 text-sm text-gray-600 leading-relaxed max-w-md">
            This premium product blends elegance and comfort.
            Crafted for modern lifestyle and daily luxury use 💗
          </p>

          {/* Add to Cart */}
          <button
            onClick={() => addtoCart(product.id)}
            className="mt-8 group relative px-6 py-3 bg-pink-500 text-white rounded-full overflow-hidden 
                       transition active:scale-95 w-fit"
          >
            <span className="relative z-10">Add to Cart</span>

            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-500 
                            translate-y-full group-hover:translate-y-0 transition duration-300"></div>
          </button>

        </div>

      </div>

    </div>
  );
};

export default ProductDisplay;