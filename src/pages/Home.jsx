import { useState, useEffect, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { userAPI, serviceAPI } from "../services/api";
import useGeolocation from "../utils/useGeolocation";
import toast from "react-hot-toast";
import salonInterior from "../assets/salon.jpg";
import heroBg from "../assets/hero-bg.jpg";
import haircutImg from "../assets/hair styling.jpg";
import extensionImg from "../assets/hair extension.jpg";
import eyelashImg from "../assets/lash extension.jpg";
import eyebrowImg from "../assets/eyebrow-service.jpg";
import makeupImg from "../assets/makeup art.jpg";
import bridalImg from "../assets/briadal hair and makeup.jpg";
import nailsImg from "../assets/classic nails.jpg";
import manicureImg from "../assets/classic manicure.jpg";
import pedicureImg from "../assets/pedicure treatment.jpg";
import glamoroImg from "../assets/Glamouro.jpg";
import elegantBraidImg from "../assets/elegant braid.jpg";
import nailsArtImg from "../assets/nail art.jpg";

const slides = [
  {
    subtitle: "Passion • Reliability • Service",
    title: "LET YOUR HAIR DO THE TALKING",
    desc: "Barrie's top beauty destination for elegant style and confidence.",
    image: heroBg,
  },
  {
    subtitle: "Soft Luxury, Bold Style",
    title: "FIND YOUR PERFECT LOOK",
    desc: "Beautiful salon moments inspired by premium beauty and elegance.",
    image: haircutImg,
  },
  {
    subtitle: "Designed for Your Glow",
    title: "FEEL BEAUTIFUL EVERY DAY",
    desc: "Experience premium care and gorgeous results in a calm salon setting.",
    image: salonInterior,
  },
];

const services = [
  {
    name: "Cut / Colour / Style",
    slug: "cut",
    image: haircutImg,
  },
  {
    name: "Hair Extension",
    slug: "hair",
    image: extensionImg,
  },
  {
    name: "Eyelash Extension",
    slug: "eyelash",
    image: eyelashImg,
  },
  {
    name: "Semi Permanent Eyebrow",
    slug: "semi",
    image: eyebrowImg,
  },
  {
    name: "Makeup Art",
    slug: "makeup",
    image: makeupImg,
  },
  {
    name: "Bridal / Wedding Services",
    slug: "bridal",
    image: bridalImg,
  },
  {
    name: "Nail Art",
    slug: "nails",
    image: nailsImg,
  },
  {
    name: "Manicure",
    slug: "manicure",
    image: manicureImg,
  },
  {
    name: "Pedicure",
    slug: "pedicure",
    image: pedicureImg,
  },
];

const testimonials = [
  {
    name: "Teresa R.",
    text: "Top notch service! Great stylist's up to date with what's in and fabulous at what they do. Highly recommend this salon. The owner Sara is amazing! Not only is she the best hairstylist around, she's also kind, sweet and fair. Can't say enough about Blume beauty lounge!",
  },
  {
    name: "Gillian F.",
    text: "The staff at Blume Beauty Lounge are great. The atmosphere is relaxing and inviting. Aiisha my stylist installed Micro-links on my hair and blended to match perfectly.",
  },
  {
    name: "Drew",
    text: "Love my hair! Best experience right from the moment I walked through the door. Beautiful salon warm and inviting. Thanks so much for the beautiful hair!",
  },
  {
    name: "Penny",
    text: "What a wonderful experience from the moment I entered the Salon! What a beautiful salon!!",
  },
  {
    name: "Jason W.",
    text: "Had a great hot shave and wife got beautiful extentions put in staff was amazing Rebeca paid attention to detail with the strait razor I recommend this place I will sure return.",
  },
  {
    name: "Louise",
    text: "The only place I love to get my lashes at, Sara goes the extra mile making sure every single eyelash is always PERFECT!!!",
  },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchInput, setSearchInput] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [nearby, setNearby] = useState([]);
  const [nearbyLoading, setNearbyLoading] = useState(true);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const navigate = useNavigate();
  const { location } = useGeolocation();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    const q = searchInput.trim();
    if (!q) {
      const errorMessage = "Please enter a search term";
      setSearchError(errorMessage);
      toast.error(errorMessage);
      sessionStorage.setItem("servicePageError", errorMessage);
      setSearchResults(null);
      return;
    }
    setSearchLoading(true);
    setSearchResults(null);
    try {
      const data = await serviceAPI.getServices({ q });
      setSearchResults(data);
      if (data.length === 0) {
        const errorMessage = `No services found for "${q}"`;
        setSearchError(errorMessage);
        toast.error(errorMessage);
        sessionStorage.setItem("servicePageError", errorMessage);
      } else {
        setSearchError("");
        sessionStorage.removeItem("servicePageError");
      }
    } catch (err) {
      const errorMessage = "Search failed. Please try again.";
      setSearchError(errorMessage);
      toast.error(errorMessage);
      sessionStorage.setItem("servicePageError", errorMessage);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  const fetchNearby = useCallback(async () => {
    if (!location) return;
    setNearbyLoading(true);
    try {
      const data = await userAPI.getProfessionals({
        lat: location.lat,
        lng: location.lng,
      });
      setNearby(data.slice(0, 4));
    } catch (err) {
      console.error(err);
    } finally {
      setNearbyLoading(false);
    }
  }, [location]);

  useEffect(() => {
    fetchNearby();
  }, [fetchNearby]);

  return (
    <div>
      {/* Hero Slider */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={slides[currentSlide].image}
            alt=""
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/70" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl">
            <p className="text-gold-light text-sm sm:text-base tracking-[0.3em] uppercase mb-4 fade-in">
              {slides[currentSlide].subtitle}
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6 slide-in">
              {slides[currentSlide].title}
            </h1>
            <p className="text-gray-300 text-lg sm:text-xl mb-10 fade-in">
              {slides[currentSlide].desc}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/services"
                className="bg-blush-600 text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-blush-700 transition-all uppercase tracking-wider"
              >
                Learn More
              </Link>
              <a
                href="tel:+2347064764178"
                className="border-2 border-white/30 text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-white/10 transition-all uppercase tracking-wider"
              >
                Call Us 07064764178
              </a>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === currentSlide ? "bg-blush-500 w-8" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Search / Categories Section */}
      <section className="py-16 bg-blush-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-12">
            <div className="relative">
              <input
                type="text"
                placeholder="Search services, professionals..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full px-6 py-4 bg-white border border-gray-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blush-500 text-base pr-32"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-blush-600 text-white px-6 py-3 rounded-full hover:bg-blush-700 transition-colors text-sm font-semibold"
              >
                Search
              </button>
            </div>
            {searchError && (
              <div className="mt-4 rounded-2xl bg-red-50 border border-red-100 p-4 text-center text-red-700 shadow-sm">
                {searchError}
              </div>
            )}
          </form>

          {location && (
            <div className="mb-12">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-charcoal">
                  Nearby Professionals
                </h2>
                <Link
                  to="/services"
                  className="text-blush-600 text-sm font-medium hover:underline"
                >
                  See All
                </Link>
              </div>
              {nearbyLoading ? (
                <div className="text-center py-8 text-gray-400">
                  Loading nearby...
                </div>
              ) : nearby.length === 0 ? (
                <div className="bg-white rounded-2xl p-6 text-center text-gray-400 text-sm shadow-sm">
                  No professionals found nearby
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {nearby.map((pro) => (
                    <Link
                      key={pro._id}
                      to={`/services?provider=${pro._id}`}
                      className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blush-100 rounded-full flex items-center justify-center text-xl">
                          {pro.profileImage ? (
                            <img
                              src={pro.profileImage}
                              alt=""
                              loading="lazy"
                              className="w-full h-full rounded-full object-cover"
                            />
                          ) : (
                            <span className="font-semibold text-charcoal">
                              {pro.name?.charAt(0) || "P"}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-charcoal truncate">
                            {pro.name}
                          </h3>
                          <div className="flex items-center gap-2 text-xs text-gray-400">
                            <span>
                              {"\u2B50"} {pro.rating || "0.0"}
                            </span>
                            {pro.distance && (
                              <span>\u00B7 {pro.distance} km</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {searchLoading && (
            <div className="text-center py-8 text-gray-400">Searching...</div>
          )}

          {searchResults !== null && !searchLoading && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-charcoal">
                  Search Results
                </h2>
                <button
                  onClick={() => setSearchResults(null)}
                  className="text-gray-400 text-sm hover:text-gray-600"
                >
                  Clear
                </button>
              </div>
              {searchResults.length === 0 ? (
                <div className="bg-white rounded-2xl p-6 text-center text-gray-400 text-sm shadow-sm">
                  No services found. Try a different search term.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {searchResults.map((service) => (
                    <Link
                      key={service._id}
                      to={`/services/${service._id}`}
                      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group"
                    >
                      <div className="h-40 overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-charcoal truncate">
                          {service.name}
                        </h3>
                        <p className="text-blush-600 font-medium text-sm mt-1">
                          ₦{service.price?.toLocaleString()}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-full h-96 rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={salonInterior}
                  alt="Beauty salon interior"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/20 rounded-full hidden lg:block" />
            </div>
            <div>
              <p className="text-gold text-sm tracking-[0.2em] uppercase font-medium mb-2">
                Time for a Change?
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal mb-6">
                Premier Beauty & Hair Salon
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                As the premier beauty and hair salon, we love connecting with
                new members from our community every day. With a relaxing
                atmosphere and exceptional attention to detail, we provide all
                our clients with an experience they crave coming back for. Let
                us create a look to showcase your unique individuality.
              </p>
              <Link
                to="/register"
                className="inline-block bg-blush-600 text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-blush-700 transition-all uppercase tracking-wider"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-blush-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-gold text-sm tracking-[0.2em] uppercase font-medium mb-2">
              Our Service
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal">
              What We Do
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.name}
                to={`/services?category=${service.slug}`}
                className="relative rounded-2xl overflow-hidden shadow-sm service-card transition-all cursor-pointer group h-64"
              >
                <img
                  src={service.image}
                  alt={service.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-blush-200 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-blush-300 text-sm font-medium group-hover:underline">
                    Read More
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-block border-2 border-blush-600 text-blush-600 px-8 py-3 rounded-full text-sm font-semibold hover:bg-blush-600 hover:text-white transition-all uppercase tracking-wider"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-gold text-sm tracking-[0.2em] uppercase font-medium mb-2">
              Our Gallery
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal">
              Beauty Inspirations
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img
              src={makeupImg}
              alt="Makeup"
              loading="lazy"
              className="rounded-2xl w-full h-64 object-cover shadow-sm"
            />
            <img
              src={glamoroImg}
              alt="Glamour"
              loading="lazy"
              className="rounded-2xl w-full h-64 object-cover shadow-sm"
            />
            <img
              src={elegantBraidImg}
              alt="Braids"
              loading="lazy"
              className="rounded-2xl w-full h-64 object-cover shadow-sm"
            />
            <img
              src={nailsArtImg}
              alt="Nail Art"
              loading="lazy"
              className="rounded-2xl w-full h-64 object-cover shadow-sm"
            />
          </div>
          <div className="text-center mt-10">
            <Link
              to="/gallery"
              className="inline-block border-2 border-blush-600 text-blush-600 px-8 py-3 rounded-full text-sm font-semibold hover:bg-blush-600 hover:text-white transition-all uppercase tracking-wider"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Warm Welcome / Ready to Blume Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 sm:p-12 rounded-2xl testimonial-shadow">
              <p className="text-gold text-sm tracking-[0.2em] uppercase font-medium mb-2">
                A Warm Welcome
              </p>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal mb-6">
                Come & Experience the Personal Touch
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A bright and comfortable space with relaxing and uplifting
                environment where you are cared for. We believe that everyone
                deserves to look and feel their best. At our professionally
                designed and elegant beauty salon, we help you bloom into your
                most radiant self. Our experienced and talented stylists will
                work with you to create a look that works for your personality
                and lifestyle.
              </p>
            </div>
            <div className="bg-blush-600 p-8 sm:p-12 rounded-2xl text-white">
              <p className="text-blush-200 text-sm tracking-[0.2em] uppercase font-medium mb-2">
                Are You Ready to Glow?
              </p>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-6">
                Express Your Authentic Self
              </h3>
              <p className="text-blush-100 leading-relaxed mb-8">
                Allow us to curate an aesthetic that expresses your personality,
                helping you feel like your most authentic self. Our beauty
                services are driven by a passion for people. We love seeing our
                clients' faces when they see their new look &mdash; there's
                truly nothing like it!
              </p>
              <Link
                to="/register"
                className="inline-block bg-white text-blush-600 px-8 py-3 rounded-full text-sm font-semibold hover:bg-blush-50 transition-all uppercase tracking-wider"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-blush-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold text-sm tracking-[0.2em] uppercase font-medium mb-2">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal mb-4">
            What Our Clients Say About Us
          </h2>
          <div className="relative mt-10">
            <div className="bg-white rounded-2xl p-8 sm:p-12 testimonial-shadow">
              <svg
                className="w-10 h-10 text-blush-200 mx-auto mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
              </svg>
              <p className="text-gray-600 text-lg leading-relaxed mb-8 italic">
                &ldquo;{testimonials[testimonialIndex].text}&rdquo;
              </p>
              <p className="text-charcoal font-semibold text-lg">
                {testimonials[testimonialIndex].name}
              </p>
            </div>
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimonialIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === testimonialIndex ? "bg-blush-600 w-8" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-10 bg-white rounded-2xl p-6 testimonial-shadow inline-block">
            <div className="flex items-center justify-center gap-2 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className="w-5 h-5 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-500 text-sm font-medium">
              4.5 based on reviews
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
            Ready to Transform Your Look?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Book your appointment today and let us help you feel beautiful.
          </p>
          <Link
            to="/register"
            className="inline-block bg-blush-600 text-white px-10 py-4 rounded-full text-base font-semibold hover:bg-blush-700 transition-all uppercase tracking-wider"
          >
            Book Your Appointment
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
