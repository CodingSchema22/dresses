import data_product from "../Assets/data";
import Item from "../Items/Item";

const RelatedProduct = () => {
  return (
    <section className="relative bg-[#fff5f8] mt-16 py-16 overflow-hidden">

      {/* soft glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-pink-200/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-[360px] h-[360px] bg-rose-200/30 blur-3xl rounded-full"></div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">

        {/* Title */}
        <div className="text-center">

          <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
            Related <span className="text-pink-500">Products</span>
          </h1>

          {/* luxury divider */}
          <div className="w-24 h-[3px] bg-gradient-to-r from-pink-500 via-rose-400 to-pink-400 mx-auto mt-4 rounded-full"></div>

          <p className="mt-4 text-sm text-gray-600">
            You may also like these hand-picked items 💗
          </p>

        </div>

        {/* Products */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-12">

          {data_product.map((item, i) => (
            <div key={i} className="group">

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

      </div>
    </section>
  );
};

export default RelatedProduct;