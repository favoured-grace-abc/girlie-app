import { useLocation, Link } from 'react-router-dom';

const BookingConfirmation = () => {
  const location = useLocation();
  const booking = location.state?.booking;

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
      <div className="text-8xl">🎉</div>
      <h1 className="text-3xl font-bold text-gray-800">Booking Confirmed!</h1>
      <p className="text-gray-500 max-w-md">
        Your appointment has been booked successfully. You will receive a confirmation shortly.
      </p>

      {booking && (
        <div className="bg-white rounded-2xl p-6 shadow-sm w-full max-w-sm text-left space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-500">Date</span>
            <span className="font-medium">{booking.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Time</span>
            <span className="font-medium">{booking.time}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Type</span>
            <span className="font-medium capitalize">{booking.type}</span>
          </div>
          {booking.paymentMethod !== 'cash' && (
            <div className="flex justify-between">
              <span className="text-gray-500">Payment</span>
              <span className="font-medium capitalize text-green-600">Paid</span>
            </div>
          )}
        </div>
      )}

      <div className="flex gap-4">
        <Link to="/" className="bg-pink-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-pink-600">
          Back to Home
        </Link>
        <Link to="/bookings" className="border border-gray-300 text-gray-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50">
          My Bookings
        </Link>
      </div>
    </div>
  );
};

export default BookingConfirmation;
