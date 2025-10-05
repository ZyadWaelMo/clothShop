
import { useContext, useRef } from 'react'
import {CartContext} from '../store/shoppingCartContext.jsx'
import CartModal from './CartModal.jsx'



export default function Header(){
    const {items} = useContext(CartContext)
    const modal = useRef()
    const cartQuantity = items.length
    function handleOpenCartClick(){
        modal.current.open()
    }
    let modalActions = <button>Close</button>
    if (cartQuantity > 0) {
        modalActions = (
            <>
            <button>Close</button>
            <button>Pay</button>
            </>
        )
        
    }
    return (
        <div>
        <CartModal
        ref={modal}
        title = "Your Cart"
        actions = {modalActions}
        />
        <h1>ClothShop</h1>
        <span><button onClick={handleOpenCartClick}>Cart ({cartQuantity})</button></span>
        </div>
    )




}






