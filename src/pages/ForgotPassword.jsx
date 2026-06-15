import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authAPI } from '../services/api';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [step, setStep] = useState('form');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [resetUrl, setResetUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await authAPI.forgotPassword({ email });
      setMessage(res.message);
      if (res.resetUrl) {
        setResetUrl(res.resetUrl);
      }
      setStep('sent');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-6">
      <div className="w-full max-w-sm">
        {step === 'form' && (
          <>
            <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">Forgot Password</h1>
            <p className="text-gray-500 text-center mb-8">Enter your email and we'll send you a reset link</p>

            {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600 disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>
            </form>

            <p className="text-center mt-6 text-gray-500 text-sm">
              Remember your password? <Link to="/login" className="text-pink-500 hover:underline">Sign In</Link>
            </p>
          </>
        )}

        {step === 'sent' && (
          <div className="text-center space-y-4">
            <div className="text-6xl">📧</div>
            <h1 className="text-2xl font-bold text-gray-800">Check Your Email</h1>
            <p className="text-gray-500">{message}</p>

            {resetUrl && (
              <div className="bg-gray-50 rounded-xl p-4 text-left">
                <p className="text-xs text-gray-400 mb-2">Development mode — reset link:</p>
                <p className="text-sm text-pink-600 break-all font-mono">{resetUrl}</p>
              </div>
            )}

            <Link to="/login" className="block text-pink-500 hover:underline text-sm">
              Back to Sign In
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
