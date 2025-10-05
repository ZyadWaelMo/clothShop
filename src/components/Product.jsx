import { useContext } from "react";
import {CartContext} from '../store/shoppingCartContext.jsx'





export default function Product({
    id, name, price
}) {

    const {items, addItemToCart} = useContext(CartContext)
    return(
        <div>
            <h3>{name}</h3>
            <p>{price}</p>
            <button onClick={() => addItemToCart(id)}>Add To Cart</button>
        </div>
    )

}










