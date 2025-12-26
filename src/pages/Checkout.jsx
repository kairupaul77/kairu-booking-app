import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { Link } from "react-router-dom"

function Checkout() {
  const { cart, removeFromCart } = useContext(CartContext)

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">
          Your cart is empty.  
          <Link to="/products" className="text-blue-600 underline ml-1">
            Browse packages
          </Link>
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {/* Cart Summary */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Your Bookings</h2>
            <div className="space-y-4">
              {cart.map(item => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border p-4 rounded shadow"
                >
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-600">${item.price}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-between items-center font-bold text-lg">
              <span>Total:</span>
              <span>${total}</span>
            </div>
          </div>

          {/* Payment Form */}
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-semibold mb-4">Payment Details</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700">Name on Card</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div>
                <label className="block text-gray-700">Card Number</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-gray-700">Expiry</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-gray-700">CVV</label>
                  <input
                    type="text"
                    placeholder="123"
                    className="w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 font-semibold"
              >
                Complete Booking
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Checkout
