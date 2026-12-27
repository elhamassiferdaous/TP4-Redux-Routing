import { useSelector } from "react-redux";
import {
  selectAllProducts,
  selectProductsByCategory,
} from "../redux/products/productsSelectors";
import ProductItem from "../components/ProductItem";
import { useState } from "react";

export default function Products() {
  const products = useSelector(selectAllProducts);
  const [category, setCategory] = useState("all");
  const filteredProducts = useSelector((state) => {
    if (category === "all") {
      return selectAllProducts(state);
    }
    return selectProductsByCategory(state, category);
  });
  return (
    <div>
      <h1>Products</h1>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All Categories</option>
        <option value="beauty">Beauty</option>
      </select>
      <div>
        {filteredProducts.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
