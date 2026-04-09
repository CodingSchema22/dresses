import React, { createContext, useState } from "react";
import all_product from "../Components/Assets/all_product";

export const ShopContext = createContext(null);
//Add to cart logic
const getDefaultCart = ()=>{;
let cart = {};
for (let index = 0; index <all_product.length+1; index++)
{
  cart[index] = 0;
}
return cart;
}
const ShopContextProvider = (props) => {
const [cartItems , setCartItems] = useState(getDefaultCart())

const addtoCart = (itemId)=>{
  setCartItems ((prev)=>({
    ...prev,[itemId]:prev[itemId]+1}))
};
const removetoCart = (itemId)=>{
  setCartItems ((prev)=>({
    ...prev,[itemId]:prev[itemId]-1}))
};
const contextValue = { all_product , cartItems , addtoCart , removetoCart };
  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;