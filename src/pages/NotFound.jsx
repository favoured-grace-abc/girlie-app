import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
      <div className="text-8xl">🔍</div>
      <h1 className="text-4xl font-bold text-gray-800">404</h1>
      <p className="text-gray-500">Page not found</p>
      <Link to="/" className="bg-pink-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-pink-600">
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
