import { useRouteError, useLocation, Link } from 'react-router-dom';
import { AlertCircle, Home } from 'lucide-react';

const ErrorPage = () => {
  const error = useRouteError() as any;
  const location = useLocation();
  const isNotFound = !error || error?.status === 404;
  const message = isNotFound
    ? `Page not found: ${location.pathname}`
    : error?.statusText || error?.message || 'An unexpected error occurred';

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center space-y-6 p-8 max-w-md">
        <AlertCircle className="h-16 w-16 text-red-500 mx-auto" />
        <h1 className="text-3xl font-bold text-gray-900">{isNotFound ? '404 Not Found' : 'Oops!'}</h1>
        <p className="text-gray-600">{message}</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Home className="h-5 w-5" />
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
