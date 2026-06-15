import { Component } from "react";
import { Link } from "react-router-dom";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("App error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-white px-6">
          <div className="text-center max-w-md">
            <div className="text-6xl mb-6">&#128683;</div>
            <h1 className="text-2xl font-bold text-charcoal mb-4">Something went wrong</h1>
            <p className="text-gray-500 mb-8">
              We encountered an unexpected error. Please try refreshing the page.
            </p>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false, error: null })}
              className="inline-block bg-blush-600 text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-blush-700 transition-all"
            >
              Refresh Page
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
