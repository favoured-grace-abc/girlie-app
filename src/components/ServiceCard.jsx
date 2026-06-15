import { Link } from "react-router-dom";

const ServiceCard = ({ service }) => {
  const provider = service.providerId || {};
  return (
    <Link
      to={`/services/${service._id}`}
      className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
    >
      <div className="h-40 overflow-hidden">
        {service.image ? (
          <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blush-200 to-blush-400 flex items-center justify-center">
            <span className="text-5xl">✨</span>
          </div>
        )}
      </div>
      <div className="p-4">
      <h3 className="font-semibold text-gray-800 mb-1 truncate">
        {service.name}
      </h3>
      <p className="text-sm text-gray-500 mb-2 capitalize">
        {service.category}
      </p>
      <div className="flex items-center justify-between">
        <span className="text-pink-500 font-bold">
          ₦{service.price.toLocaleString()}
        </span>
        <div className="text-sm text-gray-600">
          Rating {provider.rating || "0.0"}
        </div>
      </div>
      <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
        <span>{provider.name || "Professional"}</span>
        {service.distance && <span>{service.distance} km</span>}
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100">
        <span className="text-blush-600 text-sm font-medium hover:text-blush-700">Learn More →</span>
      </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
