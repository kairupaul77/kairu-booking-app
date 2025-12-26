import { Link } from "react-router-dom"

const services = [
  { id: 1, name: "Flight Booking", icon: "✈️", description: "Affordable global flights" },
  { id: 2, name: "Hotel Booking", icon: "🏨", description: "Comfortable stays worldwide" },
  { id: 3, name: "Guided Tours", icon: "🗺️", description: "Explore with expert guides" },
  { id: 4, name: "Travel Insurance", icon: "🛡️", description: "Safe and secure journeys" },
]

function Services() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold text-center mb-10 text-blue-900">Our Services</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map(service => (
          <div
            key={service.id}
            className="bg-white rounded-lg shadow p-6 text-center hover:shadow-lg transition-shadow duration-300"
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h2 className="text-xl font-semibold mb-2">{service.name}</h2>
            <p className="text-gray-600 mb-4">{service.description}</p>
            <Link
              to="/products"
              className="text-blue-700 hover:underline font-semibold"
            >
              Browse Packages
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services
