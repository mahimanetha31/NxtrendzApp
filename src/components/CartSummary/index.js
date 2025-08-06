import {useState} from 'react'
import CartContext from '../../context/CartContext'
import PaymentPopup from '../PaymentPopup'
import './index.css'

const CartSummary = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false) // State to manage popup visibility

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value
        let total = 0
        cartList.forEach(eachCartItem => {
          total += eachCartItem.price * eachCartItem.quantity
        })

        const handleCheckoutClick = () => {
          setIsPopupOpen(true) // Open the Payment Popup
        }

        return (
          <>
            <div className="cart-summary-container">
              <h1 className="order-total-value">
                <span className="order-total-label">Order Total:</span> Rs{' '}
                {total}/-
              </h1>
              <p className="total-items">{cartList.length} Items in cart</p>
              {/* Render a single Checkout button */}
              <button
                type="button"
                className="checkout-button"
                onClick={handleCheckoutClick}
              >
                Checkout
              </button>
            </div>

            {/* Render the Payment Popup */}
            {isPopupOpen && (
              <PaymentPopup
                cartItems={cartList}
                totalPrice={total}
                onClose={() => setIsPopupOpen(false)} // Close the popup
              />
            )}
          </>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartSummary
