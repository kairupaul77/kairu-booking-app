import { useContext } from "react"
import { CartContext } from "../context/CartContext"

const products = [
  { id: 1, name: "Paris Trip", price: 1200, image: "https://source.unsplash.com/400x300/?paris" },
  { id: 2, name: "Maldives Escape", price: 2500, image: "https://source.unsplash.com/400x300/?maldives" },
  { id: 3, name: "Tokyo Adventure", price: 1800, image: "https://source.unsplash.com/400x300/?tokyo" },
  { id: 4, name: "Safari Kenya", price: 2100, image: "https://source.unsplash.com/400x300/?safari" },
  { id: 5, name: "New York City", price: 1500, image: "https://source.unsplash.com/400x300/?newyork" },
  { id: 6, name: "Rome Vacation", price: 1300, image: "https://source.unsplash.com/400x300/?rome" },
  { id: 7, name: "Sydney Adventure", price: 2200, image: "https://source.unsplash.com/400x300/?sydney" },
  { id: 8, name: "Bali Relaxation", price: 2000, image: "https://source.unsplash.com/400x300/?bali" },
]

function Products() {
  const { addToCart } = useContext(CartContext)

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">Our Travel Packages</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow hover:shadow-xl transition-shadow duration-300 overflow-hidden"
          >
            <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
              <p className="text-gray-600 mb-4">${product.price}</p>
              <button
                onClick={() => addToCart(product)}
                className="w-full bg-blue-700 text-white py-2 rounded hover:bg-blue-800 transition-colors duration-300"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products
