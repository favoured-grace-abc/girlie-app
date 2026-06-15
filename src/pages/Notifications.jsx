import { useNotifications } from '../context/NotificationContext';
import { formatDate } from '../utils/helpers';

const Notifications = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Notifications</h1>
        {unreadCount > 0 && (
          <button onClick={markAllAsRead} className="text-sm text-pink-500 hover:underline font-medium">
            Mark all as read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔔</div>
          <p className="text-gray-500">No notifications yet</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => (
            <div
              key={n._id}
              onClick={() => !n.read && markAsRead(n._id)}
              className={`bg-white rounded-xl p-4 shadow-sm flex items-start gap-3 cursor-pointer transition-colors ${
                !n.read ? 'border-l-4 border-pink-500 bg-pink-50/30' : ''
              }`}
            >
              <span className="text-2xl">
                {n.type === 'booking_confirmed' ? '✅' :
                 n.type === 'booking_accepted' ? '🎉' :
                 n.type === 'booking_rejected' ? '❌' :
                 n.type === 'booking_completed' ? '⭐' :
                 n.type === 'booking_rescheduled' ? '📅' :
                 n.type === 'payment_received' ? '💰' :
                 n.type === 'review_received' ? '💬' : '🔔'}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className={`text-sm ${!n.read ? 'font-semibold' : 'font-medium'} text-gray-800`}>
                    {n.title}
                  </h3>
                  <span className="text-xs text-gray-400 flex-shrink-0 ml-2">{formatDate(n.createdAt)}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{n.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
