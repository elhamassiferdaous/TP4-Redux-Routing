import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { selectProductById } from "../redux/products/productsSelectors";
import { addToCart } from "../redux/cart/cartActions";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((state) => selectProductById(state, id));

  if (!product) {
    return <h2>Product not found</h2>;
  }
  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };
  return (
    <div>
      <img src={product.thumbnail} alt={product.title} width="200" />
      <h1>{product.title}</h1>
      <p>Category: {product.category}</p>
      <p>Price: ${product.price}</p>
      <p>Stock: {product.stock}</p>
      <button onClick={handleAddToCart}>Ajouter au panier</button>
    </div>
  );
}
