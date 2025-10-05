import { createContext, useReducer } from 'react';
import { DATA } from '../data';


export const CartContext = createContext({
    items: [],
    addItemToCart: () => { },
    updateCartItemQuantity: () => { }
})


function ShoppingCartReducer(state, action) {

    if (action.type === "ADD_ITEM") {
        const updatedItems = [...state.items]
        const existingCartItemIndex = updatedItems.findIndex(
            (cartItem) => cartItem.id === action.payload
        )
        const existingCartItem = updatedItems[existingCartItemIndex]
        if (existingCartItem) {
            const updatedItem = {
                ...existingCartItem,
                quantity: existingCartItem.quantity + 1
            }
            updatedItems[existingCartItemIndex] = updatedItem
        } else {
            const product = DATA.find((product) => product.id === action.payload)
            updatedItems.push({
                id: action.payload,
                name: product.name,
                price: product.price,
                quantity: 1
            })
        }
        return {
            ...state,
            items: updatedItems
        }


    } else if (action.type === "UPDATE_ITEM") {
        const { productID, amount } = action.payload
        const updatedItems = [...state.items]
        const updatedItemIndex = updatedItems.findIndex(
            (item) => item.id === productID
        )
        const updatedItem = {
            ...updatedItems[updatedItemIndex]
        }
        updatedItem.quantity += amount

        if (updatedItem.quantity <= 0) {
            updatedItems.splice(updatedItemIndex, 1)
        } else {
            updatedItems[updatedItemIndex] = updatedItem
        }

        return {
            ...state,
            items: updatedItems
        }
    }


    return state

}



export default function CartContextProvider({ children }) {

    const [shoppingCartState, shoppingCartDispatch] = useReducer(
        ShoppingCartReducer,
        {
            items: []
        }
    )
    function handleAddItemToCart(id) {
        shoppingCartDispatch({
            type: "ADD_ITEM",
            payload: id
        })
    }

    function handleUpdateCartItemQuantity(productID, amount) {
        shoppingCartDispatch({
            type: "UPDATE_ITEM",
            payload: {
                productID,
                amount
            }
        })
    }

    const ctxValue = {
        items: shoppingCartState.items,
        addItemToCart: handleAddItemToCart,
        updateCartItemQuantity: handleUpdateCartItemQuantity
    }





    return (
        <>
            <CartContext.Provider value={ctxValue}>
                {children}
            </CartContext.Provider>

        </>
    )



}






