import React from 'react';
import { Card, CardBody, CardHeader, Switch, Divider, Select, SelectItem } from '@heroui/react';
import DashboardLayout from '../components/DashboardLayout';
import { Palette, Bell, Lock } from 'lucide-react';

const Settings: React.FC = () => {
  const themes = [
    { key: 'light', label: 'Light' },
    { key: 'dark', label: 'Dark' },
    { key: 'auto', label: 'Auto' },
  ];

  const languages = [
    { key: 'en', label: 'English' },
    { key: 'es', label: 'Spanish' },
    { key: 'fr', label: 'French' },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
          <p className="text-gray-500 mt-1">Customize your application preferences</p>
        </div>

        {/* Appearance Settings */}
        <Card className="shadow-lg">
          <CardHeader className="pb-3 px-6 pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                <Palette className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Appearance</h2>
                <p className="text-sm text-gray-500">Customize how the app looks</p>
              </div>
            </div>
          </CardHeader>
          <Divider />
          <CardBody className="px-6 py-6 space-y-6">
            <Select
              label="Theme"
              placeholder="Select a theme"
              defaultSelectedKeys={['light']}
              variant="bordered"
              size="lg"
            >
              {themes.map((theme) => (
                <SelectItem key={theme.key}>{theme.label}</SelectItem>
              ))}
            </Select>

            <Select
              label="Language"
              placeholder="Select a language"
              defaultSelectedKeys={['en']}
              variant="bordered"
              size="lg"
            >
              {languages.map((lang) => (
                <SelectItem key={lang.key}>{lang.label}</SelectItem>
              ))}
            </Select>
          </CardBody>
        </Card>

        {/* Notifications Settings */}
        <Card className="shadow-lg">
          <CardHeader className="pb-3 px-6 pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                <Bell className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Notifications</h2>
                <p className="text-sm text-gray-500">Manage notification preferences</p>
              </div>
            </div>
          </CardHeader>
          <Divider />
          <CardBody className="px-6 py-6 space-y-4">
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-gray-500">Receive email updates</p>
              </div>
              <Switch defaultSelected color="primary" />
            </div>

            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-sm text-gray-500">Receive push notifications</p>
              </div>
              <Switch defaultSelected color="primary" />
            </div>

            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">SMS Notifications</p>
                <p className="text-sm text-gray-500">Receive SMS alerts</p>
              </div>
              <Switch color="primary" />
            </div>
          </CardBody>
        </Card>

        {/* Privacy Settings */}
        <Card className="shadow-lg">
          <CardHeader className="pb-3 px-6 pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <Lock className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Privacy & Security</h2>
                <p className="text-sm text-gray-500">Control your privacy settings</p>
              </div>
            </div>
          </CardHeader>
          <Divider />
          <CardBody className="px-6 py-6 space-y-4">
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Two-Factor Authentication</p>
                <p className="text-sm text-gray-500">Add an extra layer of security</p>
              </div>
              <Switch color="success" />
            </div>

            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Profile Visibility</p>
                <p className="text-sm text-gray-500">Make your profile public</p>
              </div>
              <Switch defaultSelected color="success" />
            </div>
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Settings;

