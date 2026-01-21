import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button, Input, Card, CardBody, CardHeader, CardFooter } from '@heroui/react';
import { Store, User, Mail, Lock, AlertCircle } from 'lucide-react';

const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== passwordConfirmation) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    setLoading(true);

    try {
      await register(name, email, password, passwordConfirmation);
      navigate('/dashboard');
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Registration failed. Please try again.';
      const errors = err.response?.data?.errors;

      if (errors) {
        const errorMessages = Object.values(errors).flat().join(', ');
        setError(errorMessages as string);
      } else {
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="w-full max-w-md px-4">
        <Card className="w-full shadow-xl border border-slate-200/60 bg-white/80 backdrop-blur-sm">
          <CardHeader className="flex flex-col gap-3 px-8 pt-8 pb-6">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-14 h-14 bg-linear-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Store className="w-7 h-7 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-bold text-slate-800 mb-1">
                Create Account
              </h1>
              <p className="text-sm text-slate-500">
                Get started with your inventory system
              </p>
            </div>
          </CardHeader>

          <CardBody className="px-8 py-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                  <span className="text-sm text-red-700">{error}</span>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Full Name</label>
                <Input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  isDisabled={loading}
                  variant="bordered"
                  size="lg"
                  startContent={<User className="w-4 h-4 text-slate-400" />}
                  classNames={{
                    input: "text-base",
                    inputWrapper: "border-slate-300 hover:border-blue-400 focus-within:!border-blue-600"
                  }}
                />
              </div>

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
                <label className="text-sm font-medium text-slate-700">Password</label>
                <Input
                  type="password"
                  placeholder="Minimum 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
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

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Confirm Password</label>
                <Input
                  type="password"
                  placeholder="Re-enter your password"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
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
                className="w-full font-semibold bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all mt-2"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </Button>
            </form>
          </CardBody>

          <CardFooter className="px-8 pb-8 pt-2">
            <p className="text-sm text-center text-slate-600 w-full">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
              >
                Sign in
              </Link>
            </p>
          </CardFooter>
        </Card>

        {/* <p className="text-center text-xs text-slate-500 mt-6">
          ©  Inventory & Sales System. All rights 
          .
        </p> */}
      </div>
    </div>
  );
};

export default Register;

