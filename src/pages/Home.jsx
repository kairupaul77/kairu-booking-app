import { Link } from "react-router-dom"

function Home() {
  const featuredServices = [
    { id: 1, name: "City Tours", description: "Explore the city with our expert guides." },
    { id: 2, name: "Adventure Trips", description: "Exciting adventures for thrill-seekers." },
    { id: 3, name: "Beach Holidays", description: "Relax on the best beaches." },
  ]

  const featuredProducts = [
    { id: 1, name: "Flight Ticket", price: "$250" },
    { id: 2, name: "Hotel Booking", price: "$120/night" },
    { id: 3, name: "Travel Insurance", price: "$50" },
  ]

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-blue-900 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Kairu Travels</h1>
        <p className="text-lg md:text-xl">Your journey begins here!</p>
        <Link
          to="/services"
          className="mt-6 inline-block bg-yellow-400 text-blue-900 font-semibold px-6 py-3 rounded hover:bg-yellow-500 transition"
        >
          Explore Services
        </Link>
      </div>

      {/* Featured Services */}
      <div className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-2xl font-bold mb-6 text-blue-900">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredServices.map((service) => (
            <Link
              to="/products"
              key={service.id}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
            >
              <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
              <p className="text-gray-700">{service.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-2xl font-bold mb-6 text-blue-900">Featured Products</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-700 mb-4">{product.price}</p>
              <Link
                to="/bookings"
                className="inline-block bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 transition"
              >
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home
