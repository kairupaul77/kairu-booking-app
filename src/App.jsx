import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import Services from "./pages/Services"
import Products from "./pages/Products"
import Bookings from "./pages/Bookings"
import Checkout from "./pages/Checkout"
import Login from "./pages/Login"
import Register from "./pages/Register"

/* ---------- Layouts ---------- */

const PublicLayout = ({ children }) => (
  <div className="flex flex-col min-h-screen bg-gray-50">
    <Navbar />
    <main className="flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </div>
    </main>
    <Footer />
  </div>
)

const AuthLayout = ({ children }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-100">
    {children}
  </div>
)

/* ---------- App ---------- */

function App() {
  return (
    <Routes>
      {/* Public / Marketing Pages */}
      <Route
        path="/"
        element={
          <PublicLayout>
            <Home />
          </PublicLayout>
        }
      />
      <Route
        path="/services"
        element={
          <PublicLayout>
            <Services />
          </PublicLayout>
        }
      />
      <Route
        path="/products"
        element={
          <PublicLayout>
            <Products />
          </PublicLayout>
        }
      />
      <Route
        path="/bookings"
        element={
          <PublicLayout>
            <Bookings />
          </PublicLayout>
        }
      />
      <Route
        path="/checkout"
        element={
          <PublicLayout>
            <Checkout />
          </PublicLayout>
        }
      />

      {/* Auth Pages */}
      <Route
        path="/login"
        element={
          <PublicLayout>
            <Login />
          </PublicLayout>
        }
      />
      <Route
        path="/register"
        element={
          <PublicLayout>
            <Register />
          </PublicLayout>
        }
      />
    </Routes>
  )
}

export default App
