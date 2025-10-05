

import { useContext } from 'react'
import {CartContext} from '../store/shoppingCartContext.jsx'



export default function Cart() {
    const cartCtx = useContext(CartContext)
    const totalPrice = cartCtx.items.reduce(
        (acc, item) => acc + item.price * item.quantity, 
        0
    )


    return (
        <div>
            {cartCtx.items.length === 0 && <p>No items in cart</p>}
            {cartCtx.items.length > 0 && (
                <ul>
                    {cartCtx.items.map((item) => {
                        return (
                            <li key={item.id}>
                                <div>
                                    <span>{item.name}</span>
                                    <span>(${item.price})</span>
                                    <button onClick={() => cartCtx.updateCartItemQuantity(item.id, -1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => cartCtx.updateCartItemQuantity(item.id, 1)}>+</button>
                                </div>
                            </li>
                        )
                    })}
                </ul>
            )}
            <p>
                Total Price: {totalPrice}
            </p>
        </div>
    )
}





