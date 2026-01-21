import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button, Input, Card, CardBody, CardHeader, CardFooter } from '@heroui/react';
import { Store, Mail, Lock, AlertCircle } from 'lucide-react';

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
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="w-full max-w-md px-4">
        <Card className="w-full shadow-xl border border-slate-200/60 bg-white/80 backdrop-blur-sm">
          <CardHeader className="flex flex-col gap-3 px-8 pt-8 pb-6">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Store className="w-7 h-7 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-bold text-slate-800 mb-1">
                Welcome Back
              </h1>
              <p className="text-sm text-slate-500">
                Sign in to your inventory system
              </p>
            </div>
          </CardHeader>

          <CardBody className="px-8 py-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <span className="text-sm text-red-700">{error}</span>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Email Address</label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  isDisabled={loading}
                  variant="bordered"
                  size="lg"
                  startContent={<Mail className="w-4 h-4 text-slate-400" />}
                  classNames={{
                    input: "text-base",
                    inputWrapper: "border-slate-300 hover:border-blue-400 focus-within:!border-blue-600"
                  }}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-700">Password</label>
                  <Link
                    to="/forgot-password"
                    className="text-sm text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  isDisabled={loading}
                  variant="bordered"
                  size="lg"
                  startContent={<Lock className="w-4 h-4 text-slate-400" />}
                  classNames={{
                    input: "text-base",
                    inputWrapper: "border-slate-300 hover:border-blue-400 focus-within:!border-blue-600"
                  }}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                isLoading={loading}
                className="w-full font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all mt-2"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          </CardBody>

          <CardFooter className="px-8 pb-8 pt-2">
            <p className="text-sm text-center text-slate-600 w-full">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
              >
                Create account
              </Link>
            </p>
          </CardFooter>
        </Card>

        {/* <p className="text-center text-xs text-slate-500 mt-6">
          © 2024 Inventory & Sales System. All rights reserved.
        </p> */}
      </div>
    </div>
  );
};

export default Login;