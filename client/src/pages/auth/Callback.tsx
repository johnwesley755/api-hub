import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { authService } from '@/api/services/auth.service';
import { Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const Callback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleCallback = async () => {
      try {
        setStatus('loading');

        // Get token from URL params (sent by backend)
        const token = searchParams.get('token');
        const errorParam = searchParams.get('error');

        // Handle error from backend
        if (errorParam) {
          setStatus('error');
          setError(decodeURIComponent(errorParam));
          toast.error('Authentication failed', {
            description: errorParam,
          });
          setTimeout(() => navigate('/auth/login'), 3000);
          return;
        }

        // Check if token exists
        if (!token) {
          setStatus('error');
          setError('No authentication token received');
          toast.error('Authentication failed', {
            description: 'No token received from server',
          });
          setTimeout(() => navigate('/auth/login'), 3000);
          return;
        }

        // Verify token and get user data
        const result = await authService.verifyToken(token);

        if (result.valid && result.user) {
          // Store token and user data
          login(result.user, token);

          setStatus('success');
          toast.success('Welcome back!', {
            description: `Signed in as ${result.user.name}`,
          });

          // Small delay before redirect for UX
          setTimeout(() => {
            navigate('/dashboard', { replace: true });
          }, 1000);
        } else {
          throw new Error('Invalid token received');
        }
      } catch (error: any) {
        console.error('Auth callback error:', error);
        setStatus('error');
        setError(error.message || 'Authentication failed');
        toast.error('Authentication failed', {
          description: 'Please try again',
        });
        setTimeout(() => navigate('/auth/login'), 3000);
      }
    };

    handleCallback();
  }, [searchParams, login, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="text-center space-y-6 p-8 max-w-md">
        {status === 'loading' && (
          <>
            <Loader2 className="h-16 w-16 animate-spin text-primary mx-auto" />
            <h2 className="text-2xl font-semibold">Authenticating...</h2>
            <p className="text-muted-foreground">
              Please wait while we sign you in securely
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
            <h2 className="text-2xl font-semibold text-green-600">
              Authentication Successful!
            </h2>
            <p className="text-muted-foreground">
              Redirecting to your dashboard...
            </p>
          </>
        )}

        {status === 'error' && (
          <>
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto" />
            <h2 className="text-2xl font-semibold text-red-600">
              Authentication Failed
            </h2>
            <p className="text-muted-foreground">{error}</p>
            <p className="text-sm text-muted-foreground">
              Redirecting to login page...
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Callback;