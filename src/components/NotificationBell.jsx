import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useNotifications } from "../context/NotificationContext";
import { formatDate } from "../utils/helpers";

const NotificationBell = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } =
    useNotifications();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const recentNotifications = (notifications || []).slice(0, 5);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 text-gray-600 hover:text-pink-500 transition-colors"
      >
        <span className="text-sm font-medium tracking-wide uppercase">Notification 🔔</span>
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 z-50">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <h3 className="font-semibold text-gray-800">Notifications</h3>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-xs text-pink-500 hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>

          {recentNotifications.length === 0 ? (
            <div className="p-6 text-center text-gray-400 text-sm">
              No notifications
            </div>
          ) : (
            <div className="max-h-80 overflow-y-auto">
              {recentNotifications.map((n) => (
                <button
                  key={n._id}
                  onClick={() => {
                    markAsRead(n._id);
                  }}
                  className={`w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors ${
                    !n.read ? "bg-pink-50/50" : ""
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <span className="text-lg mt-0.5">
                      {n.type === "booking_confirmed"
                        ? "✅"
                        : n.type === "booking_accepted"
                          ? "🎉"
                          : n.type === "booking_rejected"
                            ? "❌"
                            : n.type === "booking_completed"
                              ? "⭐"
                              : n.type === "booking_rescheduled"
                                ? "📅"
                                : n.type === "payment_received"
                                  ? "💰"
                                  : n.type === "review_received"
                                    ? "💬"
                                    : "🔔"}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`text-sm ${!n.read ? "font-semibold" : "font-medium"} text-gray-800 truncate`}
                      >
                        {n.title}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {n.message}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {formatDate(n.createdAt)}
                      </p>
                    </div>
                    {!n.read && (
                      <div className="w-2 h-2 bg-pink-500 rounded-full flex-shrink-0 mt-2" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}

          <Link
            to="/notifications"
            onClick={() => setOpen(false)}
            className="block text-center text-sm text-pink-500 py-3 border-t border-gray-100 hover:bg-gray-50 rounded-b-xl"
          >
            View All Notifications
          </Link>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
