/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useLocation, Link } from "react-router-dom";
import { serviceAPI } from "../services/api";
import ServiceCard from "../components/ServiceCard";
import useGeolocation from "../utils/useGeolocation";
import toast from "react-hot-toast";
import hairImg from "../assets/hair styling.jpg";
import makeupImg from "../assets/makeup art.jpg";
import nailsImg from "../assets/nail art.jpg";
import bridalImg from "../assets/briadal hair and makeup.jpg";
import extensionsImg from "../assets/hair extension.jpg";
import lashImg from "../assets/lash extension.jpg";

const categories = [
  { value: "", label: "All" },
  { value: "hair", label: "Hair" },
  { value: "makeup", label: "Makeup" },
  { value: "nails", label: "Nails" },
  { value: "manicure", label: "Manicure" },
  { value: "pedicure", label: "Pedicure" },
];

const categoryShowcase = [
  {
    name: "Hair Styling",
    img: hairImg,
    path: "/services?category=hair",
    desc: "Cuts, color, styling & more",
  },
  {
    name: "Makeup Art",
    img: makeupImg,
    path: "/services?category=makeup",
    desc: "Glam, natural & bridal looks",
  },
  {
    name: "Nail Art",
    img: nailsImg,
    path: "/services?category=nails",
    desc: "Manicure, pedicure & designs",
  },
  {
    name: "Bridal",
    img: bridalImg,
    path: "/services?category=bridal",
    desc: "Complete bridal packages",
  },
  {
    name: "Extensions",
    img: extensionsImg,
    path: "/services?category=hair",
    desc: "Hair extensions & volume",
  },
  {
    name: "Lash & Brow",
    img: lashImg,
    path: "/services?category=makeup",
    desc: "Lash lifts, tints & brows",
  },
];

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const routerLocation = useLocation();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [error, setError] = useState("");
  const { location: geoLocation } = useGeolocation();

  const category = searchParams.get("category") || "";
  const query = searchParams.get("q") || "";

  useEffect(() => {
    setSearchInput(searchParams.get("q") || "");
  }, [searchParams]);

  const fetchServices = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (category) params.category = category;
      if (query) params.q = query;
      if (geoLocation) {
        params.lat = geoLocation.lat;
        params.lng = geoLocation.lng;
      }
      const data = await serviceAPI.getServices(params);
      setServices(data);
      if (data.length === 0) {
        const errorMessage = query
          ? `No services found for "${query}"`
          : "No services found. Try a different search term.";
        setError(errorMessage);
        toast.error(errorMessage);
      } else {
        setError("");
      }
    } catch (err) {
      console.error(err);
      setError("Unable to load services. Please try again.");
      toast.error("Unable to load services. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [category, query, geoLocation]);

  useEffect(() => {
    const savedError = sessionStorage.getItem("servicePageError");
    if (routerLocation.state?.error) {
      setError(routerLocation.state.error);
      window.history.replaceState({}, document.title);
    } else if (savedError) {
      setError(savedError);
      sessionStorage.removeItem("servicePageError");
    }

    fetchServices();
  }, [fetchServices, routerLocation.state]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [category, query]);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    const params = {};
    if (category) params.category = category;

    if (!trimmed) {
      if (category) {
        setError("");
        setSearchParams(params);
        return;
      }

      const errorMessage = "Please enter a search term";
      setError(errorMessage);
      toast.error(errorMessage);
      setServices([]);
      setSearchParams({});
      return;
    }

    setError("");
    params.q = trimmed;
    setSearchParams(params);
  };

  const handleCategoryFilter = (cat) => {
    const params = {};
    if (cat) params.category = cat;
    const trimmedInput = searchInput.trim();
    if (trimmedInput) {
      params.q = trimmedInput;
    } else if (query) {
      params.q = query;
    }
    setError("");
    setSearchParams(params);
  };

  return (
    <div>
      <section className="relative hero-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-light text-sm tracking-[0.3em] uppercase mb-4">
            Our Services
          </p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6">
            {category
              ? `${category.charAt(0).toUpperCase() + category.slice(1)} Services`
              : "All Services"}
          </h1>

          <form
            onSubmit={handleSearch}
            className="max-w-2xl mx-auto flex gap-2"
          >
            <input
              type="text"
              placeholder="Search services, professionals..."
              value={searchInput}
              onChange={(e) => {
                const value = e.target.value;
                setSearchInput(value);
                if (error) setError("");
                if (value.trim() === "") {
                  const params = {};
                  if (category) params.category = category;
                  setSearchParams(params);
                }
              }}
              className="flex-1 px-6 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full focus:outline-none focus:ring-2 focus:ring-blush-500 text-white placeholder-gray-400 text-sm"
            />
            <button
              type="submit"
              className="bg-blush-600 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-blush-700 transition-all text-sm uppercase tracking-wide"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {categoryShowcase.map((item, i) => (
              <Link
                key={i}
                to={item.path}
                className="group relative rounded-2xl overflow-hidden h-56 shadow-sm"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl font-serif font-bold">
                    {item.name}
                  </h3>
                  <p className="text-gray-300 text-sm mt-1">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex gap-2 flex-wrap justify-center mb-10">
            {categories.map((c) => (
              <button
                key={c.value}
                onClick={() => handleCategoryFilter(c.value)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  category === c.value
                    ? "bg-blush-600 text-white shadow-md"
                    : "bg-white text-charcoal border border-gray-200 hover:border-blush-300 hover:text-blush-600"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {query && (
            <p className="text-gray-500 text-sm text-center mb-6">
              Results for "
              <span className="font-medium text-charcoal">{query}</span>"
              {services.length > 0 && <span> — {services.length} found</span>}
            </p>
          )}

          {error && (
            <div className="mb-6 rounded-2xl bg-red-50 border border-red-100 p-5 text-center text-red-700">
              {error}
            </div>
          )}

          <div id="search-results" />
          {loading ? (
            <div className="text-center py-12 text-gray-500">Loading...</div>
          ) : services.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No services found</p>
              <p className="text-gray-400 text-sm mt-2">
                Try a different search or category
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {services.map((service) => (
                <ServiceCard key={service._id} service={service} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SearchResults;
