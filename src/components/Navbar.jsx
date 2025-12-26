import { Link } from "react-router-dom"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function Navbar() {
  const { cart } = useContext(CartContext)

  return (
    <nav className="bg-blue-900 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Kairu Travels</h1>

      <div className="flex gap-5 items-center">
        <Link to="/" className="hover:text-yellow-400">Home</Link>
        <Link to="/services" className="hover:text-yellow-400">Services</Link>
        <Link to="/products" className="hover:text-yellow-400">Products</Link>

        {/* Bookings with badge */}
        <Link to="/bookings" className="relative hover:text-yellow-400">
          Bookings
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-xs rounded-full px-2">
              {cart.length}
            </span>
          )}
        </Link>

        <Link to="/login" className="hover:text-yellow-400">Login</Link>
        <Link to="/register" className="hover:text-yellow-400">Register</Link>
      </div>
    </nav>
  )
}

export default Navbar
