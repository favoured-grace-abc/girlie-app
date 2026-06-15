import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NotificationBell from "./NotificationBell";
import logo from "../assets/logo 3.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Gallery", path: "/gallery" },
  { name: "Join Our Team", path: "/register" },
  { name: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-blush-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="Girlie" className="h-12 w-auto" />
              <span className="text-3xl font-serif font-bold text-blush-600 tracking-tight">
                Girlie
              </span>
            </Link>
            <div className="w-24 h-6 bg-gray-200 animate-pulse rounded" />
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-blush-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Girlie" className="h-12 w-auto" />
            <span className="text-3xl font-serif font-bold text-blush-600 tracking-tight">
              Girlie
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-medium tracking-wide uppercase text-charcoal hover:text-blush-500 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link
                  to="/bookings"
                  className="hidden sm:inline-flex text-sm font-medium text-charcoal hover:text-blush-500 transition-colors uppercase"
                >
                  My Bookings
                </Link>
                <NotificationBell />
                <Link
                  to="/profile"
                  className="text-charcoal hover:text-blush-500 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </Link>
                <button
                  onClick={logout}
                  className="text-sm font-medium tracking-wide uppercase text-charcoal hover:text-blush-500 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-charcoal hover:text-blush-500 transition-colors uppercase tracking-wide"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-blush-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blush-700 transition-all uppercase tracking-wide"
                >
                  Book Now
                </Link>
              </>
            )}
            <button
              className="lg:hidden ml-2 text-charcoal"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-blush-100">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium tracking-wide uppercase text-charcoal"
              >
                {link.name}
              </Link>
            ))}
            {user && (
              <Link
                to="/bookings"
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium tracking-wide uppercase text-charcoal"
              >
                My Bookings
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
