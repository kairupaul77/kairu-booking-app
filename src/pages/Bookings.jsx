import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { Link } from "react-router-dom"

function Bookings() {
  const { cart } = useContext(CartContext) || { cart: [] } // fallback if context undefined

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-900 mb-8">Your Bookings</h1>

      {cart.length === 0 ? (
        <div className="text-center text-gray-700">
          <p>Your cart is empty.</p>
          <Link
            to="/products"
            className="mt-4 inline-block bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 transition"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
            >
              <div>
                <h2 className="font-semibold text-lg">{item.name}</h2>
                <p className="text-gray-700">{item.price}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-700">Qty: {item.quantity}</span>
              </div>
            </div>
          ))}

          <Link
            to="/checkout"
            className="mt-6 inline-block bg-yellow-400 text-blue-900 px-6 py-3 rounded hover:bg-yellow-500 transition font-semibold"
          >
            Proceed to Checkout
          </Link>
        </div>
      )}
    </div>
  )
}

export default Bookings
