import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../redux/cart/cartActions";
import { selectCartItems, selectCartTotal } from "../redux/cart/cartSelectors";

export default function Cart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Shopping Cart</h1>

      {items.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>Price: ${item.price}</p>
          <p>Quantity: {item.quantity}</p>
          <p>Subtotal: ${item.price * item.quantity}</p>
          <button onClick={() => dispatch(removeFromCart(item.id))}>
            Supprimer
          </button>
        </div>
      ))}

      <h2>Total: ${total.toFixed(2)}</h2>
      <button onClick={() => dispatch(clearCart())}>Vider le panier</button>
    </div>
  );
}
