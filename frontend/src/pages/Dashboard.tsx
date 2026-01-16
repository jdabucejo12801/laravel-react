import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardBody, CardHeader, Chip, Divider } from '@heroui/react';
import DashboardLayout from '../components/DashboardLayout';
import { FolderOpen, CheckCircle2, Clock, PartyPopper, User, Activity, LogIn, Edit, FileCheck, FolderPlus } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Total Projects', value: '12', icon: FolderOpen, color: 'primary' as const },
    { label: 'Active Tasks', value: '24', icon: CheckCircle2, color: 'success' as const },
    { label: 'Pending', value: '8', icon: Clock, color: 'warning' as const },
    { label: 'Completed', value: '156', icon: PartyPopper, color: 'secondary' as const },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, {user?.name}! 
          </h1>
          <p className="text-blue-100 text-lg">
            Here's what's happening with your projects today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardBody className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-blue-600" strokeWidth={2} />
                    </div>
                  </div>
                  <Chip
                    color={stat.color}
                    variant="flat"
                    size="sm"
                    className="mt-3"
                  >
                    View Details
                  </Chip>
                </CardBody>
              </Card>
            );
          })}
        </div>

        {/* User Information Card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="shadow-lg">
            <CardHeader className="pb-3 px-6 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  <User className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Profile Information</h2>
                  <p className="text-sm text-gray-500">Your account details</p>
                </div>
              </div>
            </CardHeader>
            <Divider />
            <CardBody className="px-6 py-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">Full Name</span>
                  <span className="text-sm font-semibold">{user?.name}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">Email Address</span>
                  <span className="text-sm font-semibold">{user?.email}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">User ID</span>
                  <Chip color="primary" variant="flat" size="sm">
                    #{user?.id}
                  </Chip>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">Account Status</span>
                  <Chip color="success" variant="dot" size="sm">
                    Active
                  </Chip>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Recent Activity Card */}
          <Card className="shadow-lg">
            <CardHeader className="pb-3 px-6 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center shadow-lg">
                  <Activity className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Recent Activity</h2>
                  <p className="text-sm text-gray-500">Your latest actions</p>
                </div>
              </div>
            </CardHeader>
            <Divider />
            <CardBody className="px-6 py-6">
              <div className="space-y-4">
                {[
                  { action: 'Logged in', time: 'Just now', icon: LogIn },
                  { action: 'Updated profile', time: '2 hours ago', icon: Edit },
                  { action: 'Completed task', time: '5 hours ago', icon: FileCheck },
                  { action: 'Created project', time: 'Yesterday', icon: FolderPlus },
                ].map((activity, index) => {
                  const ActivityIcon = activity.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-100 to-teal-100 flex items-center justify-center">
                        <ActivityIcon className="w-5 h-5 text-green-600" strokeWidth={2} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;

