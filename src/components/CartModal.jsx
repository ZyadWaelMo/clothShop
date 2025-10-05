import { useRef, useImperativeHandle, forwardRef } from "react";
import { createPortal } from "react-dom";
import Cart from './Cart'

const cartModal = forwardRef(function Modal({title, actions}, ref){
    const dialog = useRef()
    useImperativeHandle(ref, () => {
        return {
            open: () => {
                dialog.current.showModal()
            }
        }
    })

    return createPortal(
        <dialog ref={dialog}>
            <h2>{title}</h2>
            <Cart />
            <form method="dialog">
                {actions}
            </form>
        </dialog>,
        document.getElementById("modal-root")

    )


})
export default cartModal

















