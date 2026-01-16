import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button, Input, Card, CardBody, CardHeader, CardFooter, Chip } from '@heroui/react';
import { UserPlus } from 'lucide-react';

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
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="w-full max-w-md px-4">
        <Card className="w-full shadow-2xl border-none">
          <CardHeader className="flex flex-col gap-2 px-8 pt-8 pb-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <UserPlus className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Create Account
              </h1>
            </div>
            <p className="text-sm text-gray-500">
              Join us today and get started
            </p>
          </CardHeader>

          <CardBody className="px-8 py-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
                type="text"
                label="Full Name"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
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
                placeholder="Minimum 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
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
                label="Confirm Password"
                placeholder="Re-enter your password"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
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
                className="w-full font-semibold bg-gradient-to-r from-purple-600 to-blue-600 text-white mt-2"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </Button>
            </form>
          </CardBody>

          <CardFooter className="px-8 pb-8 pt-2">
            <p className="text-sm text-center text-gray-600 w-full">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-purple-600 hover:text-blue-600 font-semibold transition-colors"
              >
                Sign in here
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Register;

