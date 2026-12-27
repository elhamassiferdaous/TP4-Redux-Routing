import { Link } from "react-router-dom";

export default function ProductItem({ product }) {
  return (
    <div className="border rounded-lg p-2">
      <img src={product.thumbnail} alt={product.title} width="200" />

      <h2>{product.title}</h2>

      <p>{product.category}</p>

      <p>${product.price}</p>

      <Link to={`/products/${product.id}`}>Afficher Details</Link>
    </div>
  );
}
