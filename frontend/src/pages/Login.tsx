import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button, Input, Card, CardBody, CardHeader, CardFooter, Chip } from '@heroui/react';
import { Lock } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      <div className="w-full max-w-md px-4">
        <Card className="w-full shadow-2xl border-none">
          <CardHeader className="flex flex-col gap-2 px-8 pt-8 pb-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Lock className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Welcome Back
              </h1>
            </div>
            <p className="text-sm text-gray-500">
              Enter your credentials to access your account
            </p>
          </CardHeader>

          <CardBody className="px-8 py-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {error && (
                <Chip
                  color="danger"
                  variant="flat"
                  className="w-full h-auto py-2 px-3"
                >
                  <span className="text-sm">{error}</span>
                </Chip>
              )}

              <Input
                type="email"
                label="Email Address"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                isDisabled={loading}
                variant="bordered"
                size="lg"
                classNames={{
                  input: "text-base",
                  label: "text-sm font-medium"
                }}
              />

              <Input
                type="password"
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                isDisabled={loading}
                variant="bordered"
                size="lg"
                classNames={{
                  input: "text-base",
                  label: "text-sm font-medium"
                }}
              />

              <Button
                type="submit"
                color="primary"
                size="lg"
                isLoading={loading}
                className="w-full font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          </CardBody>

          <CardFooter className="px-8 pb-8 pt-2">
            <p className="text-sm text-center text-gray-600 w-full">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-blue-600 hover:text-purple-600 font-semibold transition-colors"
              >
                Create one now
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Login;

