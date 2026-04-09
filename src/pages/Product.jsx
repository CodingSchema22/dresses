import { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useParams } from "react-router-dom";

import ProductDisplay from "../Components/ProductDisplay/ProductDisplay";
import DescriptionBox from "../Components/DescriptionBox/DescriptionBox";
import RelatedProduct from "../Components/RelatedProduct/RelatedProduct";
// import Breadcrum from "../Components/Breadcrums/Breadcrum";

const Product = () => {
  const { all_product } = useContext(ShopContext);
  const { productId } = useParams();

  const product = all_product.find(
    (e) => e.id === Number(productId)
  );

  // ✅ Prevent crash + handle loading
  if (!product) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500">
        Loading product...
      </div>
    );
  }

  return (
    <>
      {/* <Breadcrum product={product} /> */}
      <ProductDisplay product={product} />
      <DescriptionBox/>
      <RelatedProduct/>
    </>
  );
};

export default Product;