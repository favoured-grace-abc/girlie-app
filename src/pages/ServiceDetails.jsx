/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { serviceAPI, reviewAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../utils/helpers";
import hairImg from "../assets/hair styling.jpg";
import makeupImg from "../assets/makeup art.jpg";
import nailsImg from "../assets/nail art.jpg";
import bridalImg from "../assets/briadal hair and makeup.jpg";
import extensionsImg from "../assets/hair extension.jpg";
import lashImg from "../assets/lash extension.jpg";
import salonInterior from "../assets/salon.jpg";

const ServiceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [service, setService] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const fetchData = useCallback(async () => {
    try {
      const [serviceData, reviewsData] = await Promise.all([
        serviceAPI.getServiceById(id),
        reviewAPI.getProviderReviews(id),
      ]);
      setService(serviceData);
      setReviews(reviewsData);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load this service. Please try again later.");
      toast.error("Unable to load service. Please refresh or try again.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading)
    return <div className="text-center py-12 text-gray-500">Loading...</div>;
  if (error)
    return (
      <div className="text-center py-12 text-red-600">
        <p className="text-lg font-semibold">{error}</p>
      </div>
    );
  if (!service)
    return (
      <div className="text-center py-12 text-gray-500">Service not found</div>
    );

  const provider = service.providerId || {};

  const categoryImages = {
    hair: hairImg,
    makeup: makeupImg,
    nails: nailsImg,
    bridal: bridalImg,
    extensions: extensionsImg,
    lash: lashImg,
    skincare: salonInterior,
    wellness: salonInterior,
  };

  const heroImage =
    service.image || categoryImages[service.category?.toLowerCase()] || null;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <div className="h-72 relative">
          {heroImage ? (
            <img
              src={heroImage}
              alt={service.name}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blush-200 to-blush-400 flex items-center justify-center">
              <span className="text-5xl">✨</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <p className="text-gold-light text-xs tracking-[0.3em] uppercase mb-2">
              {service.category}
            </p>
            <h1 className="text-3xl font-serif font-bold text-white">
              {service.name}
            </h1>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap items-center gap-2 text-gray-500 text-sm">
            <span className="flex items-center gap-1">
              <svg
                className="w-4 h-4 text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {provider.rating || "0.0"}
            </span>
            <span>({provider.totalReviews || 0} reviews)</span>
            {provider.name && (
              <>
                <span>·</span>
                <span>{provider.name}</span>
              </>
            )}
          </div>
          <div className="text-2xl font-bold text-blush-600">
            ₦{service.price.toLocaleString()}
          </div>
        </div>

        {service.description && (
          <p className="text-gray-600 leading-relaxed">{service.description}</p>
        )}

        <div className="flex gap-4 text-sm text-gray-500">
          {service.duration && (
            <div className="flex items-center gap-1">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {service.duration} min
            </div>
          )}
        </div>

        <button
          onClick={() => navigate(`/booking/${service._id}`)}
          className="w-full bg-blush-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-blush-700 transition-all tracking-wide"
        >
          Book Now
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Reviews</h2>

        {reviews.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No reviews yet</p>
            {user && (
              <Link
                to="/reviews"
                className="text-pink-500 text-sm mt-2 inline-block hover:underline"
              >
                Leave a review for a completed booking
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="border-b border-gray-100 pb-4 last:border-0"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center text-sm font-semibold text-charcoal">
                      {review.customerId?.profileImage ? (
                        <img
                          src={review.customerId.profileImage}
                          alt=""
                          loading="lazy"
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        review.customerId?.name?.charAt(0) || "A"
                      )}
                    </div>
                    <span className="font-medium text-gray-800 text-sm">
                      {review.customerId?.name || "Anonymous"}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    Rating {review.rating || "0.0"}
                  </div>
                </div>
                {review.comment && (
                  <p className="text-gray-600 text-sm ml-10">
                    {review.comment}
                  </p>
                )}
                <p className="text-gray-400 text-xs mt-1 ml-10">
                  {formatDate(review.createdAt)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          About the Professional
        </h2>
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center text-lg font-semibold text-charcoal">
            {provider.profileImage ? (
              <img
                src={provider.profileImage}
                alt=""
                loading="lazy"
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              provider.name?.charAt(0) || "P"
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">{provider.name}</h3>
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
              <span>Rating {provider.rating || "0.0"}</span>
              <span>· {provider.totalReviews || 0} reviews</span>
            </div>
            {provider.email && (
              <p className="text-xs text-gray-400">{provider.email}</p>
            )}
          </div>
        </div>
      </div>

      {user && (
        <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
          <p className="text-gray-500 text-sm mb-2">
            Had a booking with this professional?
          </p>
          <Link
            to="/bookings"
            className="text-pink-500 font-medium hover:underline text-sm"
          >
            Go to My Bookings →
          </Link>
        </div>
      )}
    </div>
  );
};

export default ServiceDetails;
