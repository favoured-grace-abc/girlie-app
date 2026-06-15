import { auth } from "../../firebase";
import hairStyleImg from "../assets/hair styling.jpg";
import hairExtImg from "../assets/hair extension.jpg";
import lashExtImg from "../assets/lash extension.jpg";
import makeupArtImg from "../assets/makeup art.jpg";
import nailArtImg from "../assets/nail art.jpg";
import classicNailsImg from "../assets/classic nails.jpg";
import classicManicureImg from "../assets/classic manicure.jpg";
import bridalImg from "../assets/briadal hair and makeup.jpg";
import pedicureImg from "../assets/pedicure treatment.jpg";
import nailArt3Img from "../assets/nail art 3.jpg";
import pedicure2Img from "../assets/pedicure.jpg";
import galleryNails1Img from "../assets/gallery-nails-1.jpg";
import galleryPedicure1Img from "../assets/gallery-pedicure-1.jpg";
import cornrowBraidImg from "../assets/cornrow briad.jpg";
import elegantBraidImg from "../assets/elegant braid.jpg";
import frenchCurlsImg from "../assets/french curls.jpg";
import ghanaWeavingImg from "../assets/ghana weaving.jpg";
import locsHairImg from "../assets/locs hair.jpg";
import makeupImg from "../assets/makeup.jpg";
import bridalMakeupLookImg from "../assets/bridal-makeup-look.jpg";
import glamoroImg from "../assets/Glamouro.jpg";

const API_URL = "http://localhost:5000/api";

const getToken = async () => {
  try {
    const user = auth.currentUser;
    return user ? await user.getIdToken() : null;
  } catch {
    return null;
  }
};

const demoProfessionals = [
  {
    _id: "pro-1",
    name: "Jane Doe",
    role: "professional",
    phone: "+2348012345678",
    photo: null,
    isActive: true,
    rating: 4.8,
    reviewCount: 24,
    specialty: "Nail Art & Makeup",
    location: "Lagos",
  },
  {
    _id: "pro-2",
    name: "Chioma Okafor",
    role: "professional",
    phone: "+2348023456789",
    photo: null,
    isActive: true,
    rating: 4.6,
    reviewCount: 18,
    specialty: "Skincare & Facials",
    location: "Abuja",
  },
  {
    _id: "pro-3",
    name: "Amina Bello",
    role: "professional",
    phone: "+2348034567890",
    photo: null,
    isActive: true,
    rating: 4.9,
    reviewCount: 31,
    specialty: "Massage & Wellness",
    location: "Port Harcourt",
  },
];

const demoServices = [
  {
    _id: "svc-1",
    name: "Classic Nail Art",
    category: "nails",
    price: 3500,
    description:
      "Beautiful classic nail art design with gel finish and intricate patterns. Perfect for a chic, polished look.",
    rating: 4.5,
    reviewCount: 12,
    image: classicNailsImg,
    professional: "pro-1",
    duration: 60,
  },
  {
    _id: "svc-2",
    name: "Full Makeup",
    category: "makeup",
    price: 5000,
    description:
      "Professional full face makeup for any occasion. Glam, natural, or editorial — we bring your vision to life.",
    rating: 4.8,
    reviewCount: 20,
    image: makeupArtImg,
    professional: "pro-1",
    duration: 90,
  },
  {
    _id: "svc-3",
    name: "Deep Facial",
    category: "skincare",
    price: 3000,
    description:
      "Deep cleansing facial treatment with exfoliation, steam, and hydration mask for glowing skin.",
    rating: 4.3,
    reviewCount: 8,
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
    professional: "pro-2",
    duration: 60,
  },
  {
    _id: "svc-4",
    name: "Full Body Massage",
    category: "wellness",
    price: 8000,
    description:
      "Relaxing full body massage using aromatherapy oils to relieve tension and restore balance.",
    rating: 4.9,
    reviewCount: 15,
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=600&q=80",
    professional: "pro-3",
    duration: 120,
  },
  {
    _id: "svc-5",
    name: "Gel Nails",
    category: "nails",
    price: 4500,
    description:
      "Long-lasting gel nail application with glossy finish. Choose from a wide range of colors and designs.",
    rating: 4.7,
    reviewCount: 22,
    image: nailArtImg,
    professional: "pro-1",
    duration: 75,
  },
  {
    _id: "svc-6",
    name: "Bridal Makeup",
    category: "bridal",
    price: 15000,
    description:
      "Complete bridal makeup package including trial session, bridal party touch-ups, and long-wear formulas.",
    rating: 4.9,
    reviewCount: 10,
    image: bridalImg,
    professional: "pro-1",
    duration: 120,
  },
  {
    _id: "svc-7",
    name: "Hair Cut & Style",
    category: "hair",
    price: 6000,
    description:
      "Expert haircut and styling tailored to your face shape and personality. Fresh look, guaranteed.",
    rating: 4.6,
    reviewCount: 28,
    image: hairStyleImg,
    professional: "pro-1",
    duration: 60,
  },
  {
    _id: "svc-8",
    name: "Hair Extensions",
    category: "hair",
    price: 25000,
    description:
      "Premium quality hair extensions blended seamlessly for natural volume and length.",
    rating: 4.8,
    reviewCount: 16,
    image: hairExtImg,
    professional: "pro-1",
    duration: 150,
  },
  {
    _id: "svc-9",
    name: "Lash Lift & Tint",
    category: "lash",
    price: 7000,
    description:
      "Lash lift and tint for beautifully curled, darker lashes without the need for extensions.",
    rating: 4.9,
    reviewCount: 19,
    image: lashExtImg,
    professional: "pro-2",
    duration: 60,
  },
  {
    _id: "svc-10",
    name: "Classic Manicure",
    category: "manicure",
    price: 4000,
    description:
      "Professional manicure with nail shaping, cuticle care, and a flawless polish finish for clean, elegant hands.",
    rating: 4.6,
    reviewCount: 18,
    image: classicManicureImg,
    professional: "pro-1",
    duration: 45,
  },
  {
    _id: "svc-11",
    name: "Spa Pedicure",
    category: "pedicure",
    price: 5500,
    description:
      "Luxurious spa pedicure including foot soak, exfoliation, callus removal, massage, and polish for soft, pretty feet.",
    rating: 4.7,
    reviewCount: 21,
    image: pedicureImg,
    professional: "pro-2",
    duration: 60,
  },
  {
    _id: "svc-12",
    name: "Deluxe Pedicure",
    category: "pedicure",
    price: 7500,
    description:
      "Premium deluxe pedicure with paraffin wax treatment, hot stone massage, and gel polish for ultimate relaxation.",
    rating: 4.8,
    reviewCount: 14,
    image: pedicure2Img,
    professional: "pro-1",
    duration: 75,
  },
  {
    _id: "svc-13",
    name: "French Pedicure",
    category: "pedicure",
    price: 5000,
    description:
      "Classic French pedicure with meticulous cuticle care, shaping, and elegant white-tip polish.",
    rating: 4.5,
    reviewCount: 17,
    image: galleryPedicure1Img,
    professional: "pro-2",
    duration: 50,
  },
  {
    _id: "svc-14",
    name: "Gel Manicure",
    category: "manicure",
    price: 5000,
    description:
      "Long-lasting gel manicure with high-gloss shine and chip-resistant finish. Choose any color.",
    rating: 4.7,
    reviewCount: 25,
    image: nailArt3Img,
    professional: "pro-1",
    duration: 60,
  },
  {
    _id: "svc-15",
    name: "Nail Art Manicure",
    category: "manicure",
    price: 6000,
    description:
      "Creative nail art manicure with hand-painted designs, gems, and custom patterns for a unique look.",
    rating: 4.9,
    reviewCount: 20,
    image: galleryNails1Img,
    professional: "pro-1",
    duration: 75,
  },
  {
    _id: "svc-16",
    name: "Cornrow Braids",
    category: "hair",
    price: 8000,
    description:
      "Expertly crafted cornrow braids in various styles and patterns. Neat, durable, and perfect for any occasion.",
    rating: 4.8,
    reviewCount: 23,
    image: cornrowBraidImg,
    professional: "pro-1",
    duration: 120,
  },
  {
    _id: "svc-17",
    name: "Elegant Box Braids",
    category: "hair",
    price: 12000,
    description:
      "Beautiful box braids done with premium hair extensions. Long-lasting and low-maintenance glam.",
    rating: 4.7,
    reviewCount: 19,
    image: elegantBraidImg,
    professional: "pro-2",
    duration: 180,
  },
  {
    _id: "svc-18",
    name: "French Curls",
    category: "hair",
    price: 10000,
    description:
      "Trendy French curl braids with a stunning curled finish. Lightweight and elegant.",
    rating: 4.9,
    reviewCount: 16,
    image: frenchCurlsImg,
    professional: "pro-1",
    duration: 150,
  },
  {
    _id: "svc-19",
    name: "Ghana Weaving",
    category: "hair",
    price: 9000,
    description:
      "Traditional Ghana weaving with intricate feed-in patterns. Clean, tight, and stylish.",
    rating: 4.6,
    reviewCount: 27,
    image: ghanaWeavingImg,
    professional: "pro-2",
    duration: 120,
  },
  {
    _id: "svc-20",
    name: "Locs Styling",
    category: "hair",
    price: 7000,
    description:
      "Professional locs maintenance and styling. Retwist, interlocking, and fresh styles.",
    rating: 4.7,
    reviewCount: 14,
    image: locsHairImg,
    professional: "pro-1",
    duration: 90,
  },
  {
    _id: "svc-21",
    name: "Bridal Makeup Look",
    category: "bridal",
    price: 20000,
    description:
      "Premium bridal makeup look with airbrush foundation, soft glam eyes, and long-wear finish.",
    rating: 5.0,
    reviewCount: 12,
    image: bridalMakeupLookImg,
    professional: "pro-1",
    duration: 120,
  },
  {
    _id: "svc-22",
    name: "Glamour Makeup",
    category: "makeup",
    price: 6000,
    description:
      "Bold glamour makeup for parties and events. Full coverage with dramatic eyes and contour.",
    rating: 4.8,
    reviewCount: 22,
    image: makeupImg,
    professional: "pro-1",
    duration: 75,
  },
  {
    _id: "svc-23",
    name: "Editorial Makeup",
    category: "makeup",
    price: 8000,
    description:
      "High-fashion editorial makeup for photoshoots and special events. Creative and camera-ready.",
    rating: 4.9,
    reviewCount: 9,
    image: glamoroImg,
    professional: "pro-1",
    duration: 90,
  },
];

const demoAdminUsers = [
  {
    _id: "admin-1",
    name: "Admin User",
    email: "admin@example.com",
    role: "admin",
    isActive: true,
    createdAt: "2025-01-01T00:00:00Z",
  },
  {
    _id: "demo-user",
    name: "Demo Customer",
    email: "customer@example.com",
    role: "customer",
    isActive: true,
    createdAt: "2025-01-15T00:00:00Z",
  },
  ...demoProfessionals.map((p) => ({
    ...p,
    createdAt: "2025-02-01T00:00:00Z",
  })),
];

const fallbackResponses = {
  "/auth/login": (body) => {
    const email = body?.email?.toLowerCase?.() || "";
    const role = email.includes("admin")
      ? "admin"
      : email.includes("pro")
        ? "professional"
        : "customer";
    const name = email.includes("admin")
      ? "Admin Demo"
      : email.includes("pro")
        ? "Pro Demo"
        : "Demo Customer";
    const demoUser = { id: "demo-user", name, email, role };
    localStorage.setItem("token", "demo-token");
    localStorage.setItem("user", JSON.stringify(demoUser));
    return { token: "demo-token", user: demoUser };
  },
  "/auth/signup": (body) => {
    const user = {
      id: "demo-user",
      name: body?.name || "Demo Customer",
      email: body?.email || "demo@example.com",
      role: body?.role || "customer",
    };
    localStorage.setItem("token", "demo-token");
    localStorage.setItem("user", JSON.stringify(user));
    return { token: "demo-token", user };
  },
  "/auth/google": () => {
    const user = {
      id: "demo-user",
      name: "Google Demo User",
      email: "google@example.com",
      role: "customer",
    };
    localStorage.setItem("token", "demo-token");
    localStorage.setItem("user", JSON.stringify(user));
    return { token: "demo-token", user };
  },
  "/auth/forgot-password": () => ({
    message: "Password reset link sent to your email (demo mode)",
  }),
  "/auth/reset-password": () => ({
    message: "Password reset successful (demo mode)",
  }),
  "/users/profile": () => ({
    name: "User",
    email: "user@example.com",
    phone: "+2348000000000",
    photo: null,
    isActive: true,
    createdAt: new Date().toISOString(),
  }),
  "/users/professionals": () => demoProfessionals,
  "/users/professionals/": (_, id) =>
    demoProfessionals.find((p) => p._id === id) || demoProfessionals[0],
  "/users/profile/photo": () => ({
    photo: null,
    message: "Photo uploaded (demo mode)",
  }),
  "/services": (_body, _id, _method, query) => {
    const getProfessionalById = (id) =>
      demoProfessionals.find((p) => p._id === id);

    let results = demoServices;
    if (query?.q) {
      const q = query.q.toLowerCase();
      results = results.filter((s) => {
        const professional = getProfessionalById(s.professional);
        return (
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          (professional?.specialty?.toLowerCase().includes(q) ?? false)
        );
      });
    }
    if (query?.category) {
      results = results.filter((s) => s.category === query.category);
    }
    return results;
  },
  "/services/": (_, id) =>
    demoServices.find((s) => s._id === id) || demoServices[0],
  "/bookings": (body) => ({
    _id: `demo-booking-${Date.now()}`,
    ...body,
    status: "pending",
    createdAt: new Date().toISOString(),
  }),
  "/bookings/my": () => [
    {
      _id: "booking-1",
      service: demoServices[0],
      professional: demoProfessionals[0],
      date: "2025-06-15",
      time: "10:00",
      status: "confirmed",
      createdAt: "2025-06-01T00:00:00Z",
    },
    {
      _id: "booking-2",
      service: demoServices[2],
      professional: demoProfessionals[1],
      date: "2025-06-20",
      time: "14:00",
      status: "pending",
      createdAt: "2025-06-05T00:00:00Z",
    },
    {
      _id: "booking-3",
      service: demoServices[3],
      professional: demoProfessionals[2],
      date: "2025-06-10",
      time: "11:00",
      status: "completed",
      createdAt: "2025-05-20T00:00:00Z",
    },
  ],
  "/bookings/all": () => [
    {
      _id: "booking-1",
      service: demoServices[0],
      user: { name: "Alice", email: "alice@example.com" },
      status: "confirmed",
      createdAt: "2025-06-01T00:00:00Z",
    },
    {
      _id: "booking-2",
      service: demoServices[2],
      user: { name: "Bob", email: "bob@example.com" },
      status: "pending",
      createdAt: "2025-06-05T00:00:00Z",
    },
  ],
  "/bookings/": (body) => {
    if (body?.status)
      return {
        ...body,
        _id: `demo-booking-${Date.now()}`,
        status: body.status,
        updatedAt: new Date().toISOString(),
      };
    return {
      _id: `demo-booking-${Date.now()}`,
      ...body,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
  },
  "/reviews": (body) => ({
    _id: `demo-review-${Date.now()}`,
    ...body,
    createdAt: new Date().toISOString(),
  }),
  "/reviews/provider/": () => [
    {
      _id: "rev-1",
      user: { name: "Sarah", photo: null },
      rating: 5,
      comment: "Amazing service!",
      createdAt: "2025-05-10T00:00:00Z",
    },
    {
      _id: "rev-2",
      user: { name: "Grace", photo: null },
      rating: 4,
      comment: "Really good, will come back",
      createdAt: "2025-05-15T00:00:00Z",
    },
  ],
  "/reviews/my-reviewable": () => [
    {
      _id: "booking-3",
      service: demoServices[3],
      professional: demoProfessionals[2],
      date: "2025-06-10",
      status: "completed",
    },
  ],
  "/notifications": () => ({
    notifications: [
      {
        _id: "notif-1",
        type: "booking",
        message: "Your booking has been confirmed!",
        read: false,
        createdAt: new Date().toISOString(),
      },
      {
        _id: "notif-2",
        type: "reminder",
        message: "Your appointment is tomorrow",
        read: true,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
    ],
    unreadCount: 1,
  }),
  "/notifications/": () => ({ message: "Notification updated (demo mode)" }),
  "/notifications/read-all": () => ({
    message: "All notifications marked as read (demo mode)",
  }),
  "/payments/initialize": () => ({
    reference: `demo-ref-${Date.now()}`,
    payment: { _id: `demo-payment-${Date.now()}` },
    authorization_url: null,
  }),
  "/payments/initialize-flutterwave": () => ({
    tx_ref: `demo-flw-${Date.now()}`,
    payment: { _id: `demo-payment-${Date.now()}` },
  }),
  "/payments/verify": () => ({ status: "success" }),
  "/payments/verify-flutterwave": () => ({ status: "success" }),
  "/payments/history": () => [
    {
      _id: "pay-1",
      amount: 3500,
      status: "success",
      reference: "ref-001",
      createdAt: "2025-05-20T00:00:00Z",
    },
    {
      _id: "pay-2",
      amount: 8000,
      status: "success",
      reference: "ref-002",
      createdAt: "2025-06-01T00:00:00Z",
    },
  ],
  "/professional/stats": () => ({
    totalBookings: 45,
    completedBookings: 38,
    pendingBookings: 5,
    cancelledBookings: 2,
    totalEarnings: 285000,
    avgRating: 4.7,
    totalReviews: 31,
  }),
  "/professional/availability": (body) => ({
    ...body,
    message: "Availability updated (demo mode)",
  }),
  "/professional/portfolio": (body) => ({
    _id: `demo-portfolio-${Date.now()}`,
    ...body,
    createdAt: new Date().toISOString(),
  }),
  "/professional/services": () =>
    demoServices.filter((s) => s.professional === "pro-1"),
  "/professional/bookings": () => [
    {
      _id: "pro-booking-1",
      service: demoServices[0],
      user: { name: "Alice", phone: "+2348000000001" },
      date: "2025-06-15",
      time: "10:00",
      status: "confirmed",
    },
    {
      _id: "pro-booking-2",
      service: demoServices[1],
      user: { name: "Blessing", phone: "+2348000000002" },
      date: "2025-06-16",
      time: "14:00",
      status: "pending",
    },
  ],
  "/professional/bookings/": (body) => ({
    message: "Booking status updated (demo mode)",
    ...body,
  }),
  "/professional/earnings": () => ({
    total: 285000,
    pending: 45000,
    payout: 240000,
    history: [
      { amount: 3500, service: "Nail Art", date: "2025-06-01", status: "paid" },
      { amount: 5000, service: "Makeup", date: "2025-06-02", status: "paid" },
      {
        amount: 4500,
        service: "Gel Nails",
        date: "2025-06-03",
        status: "pending",
      },
    ],
  }),
  "/professional/reviews": () => [
    {
      _id: "prev-1",
      user: { name: "Sarah" },
      rating: 5,
      comment: "Amazing work!",
      service: "Nail Art",
      createdAt: "2025-05-10T00:00:00Z",
    },
    {
      _id: "prev-2",
      user: { name: "Grace" },
      rating: 4,
      comment: "Loved it!",
      service: "Makeup",
      createdAt: "2025-05-15T00:00:00Z",
    },
  ],
  "/admin/stats": () => ({
    totalUsers: 156,
    totalProfessionals: 23,
    totalBookings: 312,
    totalRevenue: 1890000,
    pendingBookings: 18,
    activeUsers: 142,
  }),
  "/admin/users": () => demoAdminUsers,
  "/admin/users/": (body) => ({
    message: "User status updated (demo mode)",
    ...body,
  }),
  "/admin/services/categories": () => [
    "Beauty",
    "Skincare",
    "Wellness",
    "Hair",
    "Fitness",
  ],
  "/admin/services/": (body, id) => {
    if (id === "categories")
      return ["Beauty", "Skincare", "Wellness", "Hair", "Fitness"];
    return {
      _id: id === "new" ? `svc-${Date.now()}` : id,
      ...body,
      message: "Service saved (demo mode)",
    };
  },
  "/admin/bookings": () => [
    {
      _id: "ab-1",
      service: { name: "Nail Art" },
      user: { name: "Alice" },
      status: "confirmed",
      amount: 3500,
      createdAt: "2025-06-01T00:00:00Z",
    },
    {
      _id: "ab-2",
      service: { name: "Massage" },
      user: { name: "Bob" },
      status: "pending",
      amount: 8000,
      createdAt: "2025-06-02T00:00:00Z",
    },
  ],
  "/admin/bookings/": (body) => ({
    message: "Dispute resolved (demo mode)",
    ...body,
  }),
  "/admin/payments": () => [
    {
      _id: "ap-1",
      user: { name: "Alice" },
      amount: 3500,
      status: "success",
      reference: "ref-001",
      createdAt: "2025-06-01T00:00:00Z",
    },
    {
      _id: "ap-2",
      user: { name: "Bob" },
      amount: 8000,
      status: "pending",
      reference: "ref-002",
      createdAt: "2025-06-02T00:00:00Z",
    },
  ],
};

const getFallback = (endpoint) => {
  const path = endpoint.split("?")[0];
  if (fallbackResponses[path]) return fallbackResponses[path];
  const parts = path.split("/");
  for (let i = parts.length - 1; i > 0; i--) {
    const prefix = parts.slice(0, i).join("/") + "/";
    if (fallbackResponses[prefix])
      return { fn: fallbackResponses[prefix], id: parts.slice(i).join("/") };
  }
  return null;
};

const parseBody = (options) => {
  try {
    return options.body ? JSON.parse(options.body) : null;
  } catch {
    return null;
  }
};

const parseQuery = (endpoint) => {
  const idx = endpoint.indexOf("?");
  if (idx === -1) return {};
  return Object.fromEntries(new URLSearchParams(endpoint.slice(idx + 1)));
};

const request = async (endpoint, options = {}) => {
  const token = await getToken();
  const config = {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  const query = parseQuery(endpoint);

  const useDemoFallback = async () => {
    const fallback = getFallback(endpoint);
    if (fallback) {
      if (fallback.id)
        return fallback.fn(
          parseBody(options),
          fallback.id,
          options.method,
          query,
        );
      return fallback(parseBody(options), null, options.method, query);
    }
    throw new Error("No fallback available");
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      console.warn(
        `[Demo Mode] Backend error for ${endpoint}. Using demo data.`,
      );
      return useDemoFallback();
    }

    return response.json();
  } catch (error) {
    console.warn(
      `[Demo Mode] Backend unavailable for ${endpoint}. Using demo data.`,
    );
    return useDemoFallback();
  }
};

const uploadRequest = async (endpoint, formData) => {
  const token = await getToken();
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: formData,
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Upload failed");
    }
    return response.json();
  } catch (error) {
    if (
      error instanceof TypeError ||
      error.message?.includes("Failed to fetch")
    ) {
      console.warn(
        `[Demo Mode] Upload unavailable for ${endpoint}. Using demo data.`,
      );
      return { photo: null, message: "Uploaded (demo mode)" };
    }
    throw error;
  }
};

export const authAPI = {
  signup: (data) =>
    request("/auth/signup", { method: "POST", body: JSON.stringify(data) }),
  login: (data) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(data) }),
  googleLogin: (data) =>
    request("/auth/google", { method: "POST", body: JSON.stringify(data) }),
  forgotPassword: (data) =>
    request("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  resetPassword: (data) =>
    request("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

export const userAPI = {
  getProfile: () => request("/users/profile"),
  updateProfile: (data) =>
    request("/users/profile", { method: "PUT", body: JSON.stringify(data) }),
  uploadProfilePhoto: (file) => {
    const formData = new FormData();
    formData.append("photo", file);
    return uploadRequest("/users/profile/photo", formData);
  },
  getProfessionals: (params) =>
    request(`/users/professionals?${new URLSearchParams(params)}`),
  getProfessionalById: (id) => request(`/users/professionals/${id}`),
};

export const serviceAPI = {
  getServices: (params) => request(`/services?${new URLSearchParams(params)}`),
  getServiceById: (id) => request(`/services/${id}`),
  createService: (data) =>
    request("/services", { method: "POST", body: JSON.stringify(data) }),
  updateService: (id, data) =>
    request(`/services/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteService: (id) => request(`/services/${id}`, { method: "DELETE" }),
};

export const bookingAPI = {
  createBooking: (data) =>
    request("/bookings", { method: "POST", body: JSON.stringify(data) }),
  getMyBookings: () => request("/bookings/my"),
  getAllBookings: () => request("/bookings/all"),
  updateBookingStatus: (id, status) =>
    request(`/bookings/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    }),
  rescheduleBooking: (id, data) =>
    request(`/bookings/${id}/reschedule`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};

export const reviewAPI = {
  createReview: (data) =>
    request("/reviews", { method: "POST", body: JSON.stringify(data) }),
  getProviderReviews: (providerId) =>
    request(`/reviews/provider/${providerId}`),
  getMyReviewableBookings: () => request("/reviews/my-reviewable"),
};

export const notificationAPI = {
  getNotifications: () => request("/notifications"),
  markAsRead: (id) => request(`/notifications/${id}/read`, { method: "PUT" }),
  markAllAsRead: () => request("/notifications/read-all", { method: "PUT" }),
};

export const paymentAPI = {
  initializePayment: (data) =>
    request("/payments/initialize", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  verifyPayment: (data) =>
    request("/payments/verify", { method: "POST", body: JSON.stringify(data) }),
  initializeFlutterwave: (data) =>
    request("/payments/initialize-flutterwave", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  verifyFlutterwave: (data) =>
    request("/payments/verify-flutterwave", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getHistory: () => request("/payments/history"),
};

export const professionalAPI = {
  getStats: () => request("/professional/stats"),
  updateAvailability: (data) =>
    request("/professional/availability", {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  addPortfolioImage: (imageUrl) =>
    request("/professional/portfolio", {
      method: "POST",
      body: JSON.stringify({ imageUrl }),
    }),
  removePortfolioImage: (imageUrl) =>
    request("/professional/portfolio", {
      method: "DELETE",
      body: JSON.stringify({ imageUrl }),
    }),
  getMyServices: () => request("/professional/services"),
  getBookings: () => request("/professional/bookings"),
  updateBookingStatus: (id, status) =>
    request(`/professional/bookings/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    }),
  getEarnings: () => request("/professional/earnings"),
  getReviews: () => request("/professional/reviews"),
};

export const adminAPI = {
  getStats: () => request("/admin/stats"),
  getUsers: (params) => request(`/admin/users?${new URLSearchParams(params)}`),
  updateUserStatus: (id, isActive) =>
    request(`/admin/users/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ isActive }),
    }),
  getServiceCategories: () => request("/admin/services/categories"),
  manageService: (id, data) =>
    request(`/admin/services/${id}`, {
      method: id === "new" ? "POST" : "PUT",
      body: JSON.stringify(data),
    }),
  getBookings: (params) =>
    request(`/admin/bookings?${new URLSearchParams(params)}`),
  resolveDispute: (id, data) =>
    request(`/admin/bookings/${id}/resolve`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  getPayments: (params) =>
    request(`/admin/payments?${new URLSearchParams(params)}`),
};
