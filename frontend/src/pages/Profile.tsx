import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardBody, CardHeader, Button, Input, Avatar, Divider } from '@heroui/react';
import DashboardLayout from '../components/DashboardLayout';
import { Save, X } from 'lucide-react';

const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Profile Settings</h1>
          <p className="text-gray-500 mt-1">Manage your account information</p>
        </div>

        {/* Profile Card */}
        <Card className="shadow-lg">
          <CardHeader className="pb-3 px-6 pt-6">
            <div className="flex items-center gap-4">
              <Avatar
                name={user?.name}
                size="lg"
                className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl"
              />
              <div>
                <h2 className="text-xl font-bold">{user?.name}</h2>
                <p className="text-sm text-gray-500">{user?.email}</p>
              </div>
            </div>
          </CardHeader>
          <Divider />
          <CardBody className="px-6 py-6">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Full Name"
                  placeholder="Enter your name"
                  defaultValue={user?.name}
                  variant="bordered"
                  size="lg"
                />
                <Input
                  label="Email Address"
                  placeholder="Enter your email"
                  defaultValue={user?.email}
                  variant="bordered"
                  size="lg"
                  type="email"
                />
              </div>

              <Divider className="my-6" />

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Change Password</h3>
                <Input
                  label="Current Password"
                  placeholder="Enter current password"
                  variant="bordered"
                  size="lg"
                  type="password"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="New Password"
                    placeholder="Enter new password"
                    variant="bordered"
                    size="lg"
                    type="password"
                  />
                  <Input
                    label="Confirm New Password"
                    placeholder="Confirm new password"
                    variant="bordered"
                    size="lg"
                    type="password"
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-4">
                <Button variant="flat" size="lg" startContent={<X className="w-5 h-5" />}>
                  Cancel
                </Button>
                <Button
                  color="primary"
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                  startContent={<Save className="w-5 h-5" />}
                >
                  Save Changes
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Profile;

