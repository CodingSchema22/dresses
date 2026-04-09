import { useContext, useMemo, useState } from "react";
import { ShopContext } from "../../Context/ShopContext";
import remove_icon from "../Assets/cart_cross_icon.png";

const CartItems = () => {
  const { all_product, cartItems, removetoCart, addtoCart } =
    useContext(ShopContext);

  const [promo, setPromo] = useState("");

  const subtotal = useMemo(() => {
    return (all_product || []).reduce((total, item) => {
      const qty = cartItems?.[item.id] || 0;
      return total + item.new_price * qty;
    }, 0);
  }, [all_product, cartItems]);

  const cartHasItems = all_product?.some(
    (item) => cartItems?.[item.id] > 0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 mt-10 space-y-8">

      {/* ================= TOP SECTION (ITEMS) ================= */}
      <div className="space-y-4">

        {!cartHasItems && (
          <div className="bg-white p-10 text-center rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold">Cart is empty 🛒</h2>
          </div>
        )}

        {all_product?.map((e) => {
          const qty = cartItems?.[e.id] || 0;
          if (qty <= 0) return null;

          return (
            <div
              key={e.id}
              className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm"
            >
              {/* LEFT INFO */}
              <div className="flex items-center gap-4">
                <img
                  src={e.image}
                  className="w-14 h-14 object-cover rounded"
                />

                <div>
                  <p className="font-medium">{e.name}</p>
                  <p className="text-gray-500 text-sm">
                    ${e.new_price}
                  </p>
                </div>
              </div>

              {/* QTY */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => removetoCart(e.id)}
                  className="w-8 h-8 bg-gray-100 rounded"
                >
                  -
                </button>

                <span>{qty}</span>

                <button
                  onClick={() => addtoCart(e.id)}
                  className="w-8 h-8 bg-gray-100 rounded"
                >
                  +
                </button>
              </div>

              {/* TOTAL */}
              <p className="font-semibold w-20 text-right">
                ${e.new_price * qty}
              </p>

              {/* REMOVE */}
              <img
                src={remove_icon}
                onClick={() => removetoCart(e.id)}
                className="w-5 cursor-pointer"
              />
            </div>
          );
        })}
      </div>

      {/* ================= BOTTOM SECTION ================= */}
      <div className="grid md:grid-cols-2 gap-6 mb-20">

        {/* ORDER SUMMARY */}
        <div className="bg-white p-6 rounded-xl ">
          <h2 className="text-lg font-semibold mb-4">
            Order Summary
          </h2>

          <div className="flex justify-between text-sm mb-2">
            <p>Subtotal</p>
            <p>${subtotal.toFixed(2)}</p>
          </div>

          <div className="flex justify-between text-sm mb-2">
            <p>Shipping</p>
            <p className="text-green-600">Free</p>
          </div>

          <hr className="my-3" />

          <div className="flex justify-between font-bold text-lg">
            <p>Total</p>
            <p>${subtotal.toFixed(2)}</p>
          </div>
        </div>

        {/* PROMO SECTION */}
     <div className="bg-white p-6 rounded-xl">
  <h2 className="text-lg font-semibold mb-4">
    Promo Code
  </h2>

  <div className="flex border rounded overflow-hidden">
    
    {/* INPUT (takes full space) */}
    <input
      value={promo}
      onChange={(e) => setPromo(e.target.value)}
      className="flex-1 px-3 py-2 outline-none"
      placeholder="Enter code"
    />

    {/* BUTTON (attached) */}
    <button className="bg-black text-white px-5 hover:bg-gray-800 transition">
      Apply
    </button>

  </div>
</div>
      </div>
    </div>
  );
};

export default CartItems;