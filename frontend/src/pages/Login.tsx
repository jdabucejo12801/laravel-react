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
    // <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="w-full max-w-md">
        <Card className="w-full shadow-2xl border-none">
          <CardHeader className="flex flex-col gap-2 px-6 pt-6 pb-4 md:px-8 md:pt-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Lock className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold bg-linear-to-br from-blue-600 to-purple-600 bg-clip-text text-transparent">
               Test
              </h1>
            </div>
            <p className="text-sm text-gray-500">
          oo na nga ni
            </p>
          </CardHeader>

          <CardBody className="px-6 py-4 md:px-8 md:py-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {error && (
                <Chip
                  color="danger"
                  variant="flat"
                  className="w-full h-auto py-2 px-3 justify-center"
                >
                  <span className="text-sm">{error}</span>
                </Chip>
              )}

              <Input
             
                type="email"
                // label="Email Address"
                placeholder="testnanaman@gmail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                isDisabled={loading}
                variant="bordered"
                size="lg"
                classNames={{
                  base: "w-full border-2 border-black-600",
                  input: "text-base",
                  label: "text-sm font-medium text-gray-700"
                }}
              />

              <div className="space-y-1">
                <Input
                  type="password"
                  // label="Password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  isDisabled={loading}
                  variant="bordered"
                  size="lg"
                  classNames={{
                    base: "w-full border-2 border-black-600",
                    input: "text-base",
                    label: "text-sm font-medium text-gray-700"
                  }}
                />
                <div className="text-right">
                  <Link
                    to="/forgot-password"
                    className="text-sm text-blue-600 hover:text-purple-600 transition-colors"
                  >
                    Forgot nanamn??
                  </Link>
                </div>
              </div>

              <Button
                type="submit"
                color="primary"
                size="lg"
                isLoading={loading}
                className="w-full font-semibold bg-linear-to-br from-blue-600 to-purple-600 text-white hover:shadow-lg transition-shadow"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)'
                }}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          </CardBody>

          <CardFooter className="px-6 pb-6 pt-2 md:px-8 md:pb-8">
            <p className="text-sm text-center text-gray-600 w-full">
              Test Don't have an account?{' '}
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
    // </div>
  );
};

export default Login;