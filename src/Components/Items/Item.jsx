import { Link } from "react-router-dom";

const Item = ({ id, image, name, now_price, old_price }) => {
  return (
    <Link to={`/product/${id}`} onClick={() => window.scrollTo(0, 0)}>

      <div className="group relative bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden border border-pink-100 shadow-sm hover:shadow-xl transition-all duration-500">

        {/* Luxury Glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
          <div className="absolute -top-12 -right-12 w-28 h-28 bg-pink-200/40 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-12 -left-12 w-28 h-28 bg-rose-200/40 blur-3xl rounded-full"></div>
        </div>

        {/* Image */}
      <div className="relative flex items-center justify-center h-[190px] p-4 bg-gradient-to-b from-pink-50 to-white overflow-hidden">

  {/* soft hover overlay */}
  <div className="absolute inset-0 bg-pink-100/20 opacity-0 group-hover:opacity-100 transition duration-500"></div>

  <img
    src={image}
    alt={name}
    className="h-full object-contain z-10 transition duration-500 ease-out 
               group-hover:scale-110 group-hover:-translate-y-1"
  />

  {/* Badge */}
  <span className="absolute top-3 left-3 z-20 bg-gradient-to-r from-pink-500 to-rose-400 text-white text-[10px] px-2.5 py-1 rounded-full shadow-sm">
    NEW
  </span>

</div>

        {/* Content */}
        <div className="p-4">

          {/* Name */}
          <h3 className="text-sm font-medium text-gray-800 line-clamp-2 h-[40px] leading-snug">
            {name}
          </h3>

          {/* Price */}
          <div className="mt-2 flex items-center gap-2">
            <span className="text-base font-semibold text-pink-600">
              ${now_price}
            </span>
            <span className="text-xs text-gray-400 line-through">
              ${old_price}
            </span>
          </div>

          {/* Button */}
          <button className="mt-4 w-full group relative py-2.5 text-xs rounded-full bg-pink-500 text-white overflow-hidden transition">
            
            <span className="relative z-10 tracking-wide">
              View Product
            </span>

            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-500 translate-y-full group-hover:translate-y-0 transition duration-300"></div>

          </button>

        </div>
      </div>

    </Link>
  );
};

export default Item;