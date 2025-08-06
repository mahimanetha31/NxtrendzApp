import {useState} from 'react'
import './index.css'

const PaymentPopup = ({cartItems, totalPrice, onClose}) => {
  const [selectedMethod, setSelectedMethod] = useState('Cash on Delivery') // Default to Cash on Delivery
  const [orderConfirmed, setOrderConfirmed] = useState(false)

  const handlePaymentChange = e => {
    setSelectedMethod(e.target.value)
  }

  const handleConfirmOrder = () => {
    if (selectedMethod === 'Cash on Delivery') {
      setOrderConfirmed(true)
    }
  }

  return (
    <div className="payment-popup-overlay" data-testid="payment-popup">
      <div
        className="payment-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-dialog-title"
      >
        <h2 id="payment-dialog-title">Complete Payment</h2>

        <div className="payment-methods">
          <label className="payment-method">
            <input
              type="radio"
              name="payment"
              value="Card"
              disabled
              checked={selectedMethod === 'Card'}
              onChange={handlePaymentChange}
            />
            Card
          </label>
          <label className="payment-method">
            <input
              type="radio"
              name="payment"
              value="Net Banking"
              disabled
              checked={selectedMethod === 'Net Banking'}
              onChange={handlePaymentChange}
            />
            Net Banking
          </label>
          <label className="payment-method">
            <input
              type="radio"
              name="payment"
              value="UPI"
              disabled
              checked={selectedMethod === 'UPI'}
              onChange={handlePaymentChange}
            />
            UPI
          </label>
          <label className="payment-method">
            <input
              type="radio"
              name="payment"
              value="Wallet"
              disabled
              checked={selectedMethod === 'Wallet'}
              onChange={handlePaymentChange}
            />
            Wallet
          </label>
          <label className="payment-method">
            <input
              type="radio"
              name="payment"
              value="Cash on Delivery"
              checked={selectedMethod === 'Cash on Delivery'}
              onChange={handlePaymentChange}
            />
            Cash on Delivery
          </label>
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          <p>Items: {cartItems.length}</p>
          <p>Total: ₹{totalPrice.toFixed(2)}</p>
        </div>

        <button
          type="button"
          className="confirm-button"
          onClick={handleConfirmOrder}
          disabled={selectedMethod !== 'Cash on Delivery'} // Disable if not selected
        >
          Confirm Order
        </button>

        {orderConfirmed && (
          <p className="success-message">
            Your order has been placed successfully!
          </p>
        )}

        <button
          type="button"
          className="close-button"
          onClick={onClose}
          aria-label="Close payment dialog"
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default PaymentPopup
