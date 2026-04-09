import { useState } from "react";
import logo from "../Assets/logo.png";
import cart from "../Assets/cart_icon.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Open Button (Hamburger) */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-5 right-5 z-50 text-2xl"
      >
        ☰
      </button>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-screen w-[75%] sm:w-[60%] md:w-[280px] bg-white border-l border-gray-200 flex flex-col justify-between p-6 z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Top Section */}
        <div>
          {/* Header with Logo + Close */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-2">
              <img src={logo} alt="logo" className="w-9 h-9" />
              <p className="text-lg font-semibold tracking-[3px]">
                SHOPPER
              </p>
            </div>

            {/* ❌ Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="text-2xl hover:rotate-90 transition duration-300"
            >
              ✕
            </button>
          </div>

          {/* Nav Links */}
          <ul className="flex flex-col gap-6 text-gray-800 text-sm">
            <Link to="/" onClick={() => setOpen(false)}>Shop</Link>
            <Link to="/men" onClick={() => setOpen(false)}>Men</Link>
            <Link to="/women" onClick={() => setOpen(false)}>Women</Link>
            <Link to="/kids" onClick={() => setOpen(false)}>Kids</Link>
          </ul>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col gap-6">
          
          {/* Login */}
          <Link to="/login" onClick={() => setOpen(false)}>
            <button className="border border-black px-5 py-2 text-sm hover:bg-black hover:text-white transition w-full">
              Login
            </button>
          </Link>

          {/* Cart */}
          <Link to="/cart" onClick={() => setOpen(false)} className="relative flex items-center gap-3">
            <img src={cart} alt="cart" className="w-5 h-5" />
            <span className="text-sm">Cart</span>

            <span className="absolute left-5 -top-2 bg-black text-white text-[10px] px-1.5 rounded-full">
              0
            </span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;