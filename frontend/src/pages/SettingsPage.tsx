import React, { useState } from 'react';
import { CogIcon, UserCircleIcon, ShieldCheckIcon, BellIcon, DatabaseIcon } from '@heroicons/react/24/outline';

const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [formData, setFormData] = useState({
    fullName: 'Admin User',
    email: 'admin@countwise-kwara.gov.ng',
    notifications: {
      email: true,
      push: false,
      sms: false
    },
    security: {
      twoFactor: false,
      password: ''
    }
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNotificationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [name]: checked
      }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Settings saved successfully!');
  };

      {/* Settings Navigation */}
      <div className="card mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('general')}
              className={`whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium flex items-center ${
                activeTab === 'general'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }`}
            >
              <CogIcon className="h-5 w-5 mr-2" />
              General
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium flex items-center ${
                activeTab === 'profile'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }`}
            >
              <UserCircleIcon className="h-5 w-5 mr-2" />
              Profile
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium flex items-center ${
                activeTab === 'notifications'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }`}
            >
              <BellIcon className="h-5 w-5 mr-2" />
              Notifications
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium flex items-center ${
      {/* General Settings */}
      {activeTab === 'general' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">General Settings</h3>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">System Preferences</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Dark Mode</label>
                      <p className="text-sm text-gray-500">Enable dark theme for the interface</p>
                    </div>
                    <button
                      type="button"
                      className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 bg-gray-200"
                      role="switch"
                    >
                      <span className="sr-only">Use setting</span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out translate-x-0"
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Auto-refresh Data</label>
                      <p className="text-sm text-gray-500">Automatically refresh dashboard data</p>
                    </div>
                    <button
                      type="button"
                      className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 bg-primary-600"
                      role="switch"
                    >
                      <span className="sr-only">Use setting</span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out translate-x-5"
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Email Digest</label>
                      <p className="text-sm text-gray-500">Receive weekly summary emails</p>
                    </div>
                    <button
                      type="button"
                      className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 bg-gray-200"
                      role="switch"
                    >
                      <span className="sr-only">Use setting</span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out translate-x-0"
                      />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Data Preferences</h4>
                <div className="space-y-4">
                  <div>
                    <label className="form-label">Default Date Format</label>
                    <select className="form-input">
                      <option>DD/MM/YYYY</option>
                      <option>MM/DD/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>

                  <div>
                    <label className="form-label">Number Format</label>
                    <select className="form-input">
                      <option>1,000.00</option>
                      <option>1.000,00</option>
                      <option>1000.00</option>
                    </select>
                  </div>

                  <div>
                    <label className="form-label">Default Map Layer</label>
                    <select className="form-input">
                      <option>OpenStreetMap</option>
                      <option>Satellite</option>
                      <option>Topographic</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
      {/* Profile Settings */}
      {activeTab === 'profile' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Profile Settings</h3>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h4>
                <div className="space-y-4">
                  <div>
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      className="form-input"
                      value={formData.fullName}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+234 XXX XXX XXXX"
                    />
                  </div>

                  <div>
                    <label className="form-label">Organization</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Enter your organization"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Profile Picture</h4>
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="inline-block h-16 w-16 overflow-hidden rounded-full bg-gray-100">
                      <svg className="h-full w-full text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 20.993V24H0v-2.996L4.04 18.475C4.28 16.543 5.84 15 7.99 15c1.22 0 2.34.52 3.22 1.36.88-.84 2-1.36 3.22-1.36 2.15 0 3.71 1.54 3.95 3.47L24 20.993zM12 13c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
                      </svg>
                    </div>
                  </div>
                  <div>
                    <button type="button" className="btn btn-secondary btn-sm">
                      Change Photo
                    </button>
                    <p className="mt-1 text-xs text-gray-500">
                      JPG, GIF or PNG. Max size of 5MB
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h5 className="text-sm font-medium text-gray-900 mb-2">Bio</h5>
                  <textarea
                    rows={4}
                    className="form-input"
                    placeholder="Tell us about yourself..."
                  />
                </div>
              </div>

              <div className="md:col-span-2 pt-6 border-t border-gray-200">
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
        </div>
      )}
                activeTab === 'security'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }`}
            >
              <ShieldCheckIcon className="h-5 w-5 mr-2" />
      {/* Notification Settings */}
      {activeTab === 'notifications' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Notification Preferences</h3>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Communication Preferences</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Email Notifications</label>
                      <p className="text-sm text-gray-500">Receive notifications via email</p>
                    </div>
                    <input
                      type="checkbox"
                      name="email"
                      className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      checked={formData.notifications.email}
                      onChange={handleNotificationChange}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Push Notifications</label>
                      <p className="text-sm text-gray-500">Receive browser notifications</p>
                    </div>
                    <input
                      type="checkbox"
                      name="push"
                      className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      checked={formData.notifications.push}
                      onChange={handleNotificationChange}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium text-gray-900">SMS Notifications</label>
                      <p className="text-sm text-gray-500">Receive SMS alerts for critical issues</p>
                    </div>
                    <input
                      type="checkbox"
                      name="sms"
                      className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      checked={formData.notifications.sms}
                      onChange={handleNotificationChange}
                    />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Alert Types</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900">Submission Alerts</label>
                    <p className="text-sm text-gray-500 mb-2">When new submissions are received</p>
                    <select className="form-input">
                      <option>Immediately</option>
                      <option>Daily Summary</option>
                      <option>Weekly Summary</option>
                      <option>Never</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900">Review Reminders</label>
                    <p className="text-sm text-gray-500 mb-2">For pending reviews</p>
                    <select className="form-input">
                      <option>Every 2 hours</option>
                      <option>Daily</option>
                      <option>Weekly</option>
                      <option>Never</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900">System Updates</label>
                    <p className="text-sm text-gray-500 mb-2">Platform maintenance and updates</p>
                    <select className="form-input">
                      <option>Immediately</option>
                      <option>Summary Weekly</option>
                      <option>Monthly Newsletter</option>
                      <option>Never</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
              Security
            </button>
          </nav>
        </div>
      {/* Security Settings */}
      {activeTab === 'security' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Security Settings</h3>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Password & Authentication</h4>
                <div className="space-y-4">
                  <div>
                    <label className="form-label">Current Password</label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Enter current password"
                    />
                  </div>

                  <div>
                    <label className="form-label">New Password</label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Enter new password"
                    />
                  </div>

                  <div>
                    <label className="form-label">Confirm New Password</label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Confirm new password"
                    />
                  </div>

                  <button className="btn btn-primary">
                    Update Password
                  </button>
                </div>

                <div className="mt-8">
                  <h5 className="text-sm font-medium text-gray-900 mb-2">Two-Factor Authentication</h5>
                  <p className="text-sm text-gray-500 mb-3">
                    Add an extra layer of security to your account
                  </p>
                  <button className="btn btn-secondary">
                    Enable Two-Factor Authentication
                  </button>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Session Management</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Chrome on Windows</p>
                      <p className="text-xs text-gray-500">Last active: 2 hours ago</p>
                    </div>
                    <button className="text-sm text-red-600 hover:text-red-800">
                      Sign Out
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Firefox on macOS</p>
                      <p className="text-xs text-gray-500">Last active: 1 day ago</p>
                    </div>
                    <button className="text-sm text-red-600 hover:text-red-800">
                      Sign Out
                    </button>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <button className="btn btn-danger w-full">
                      Sign Out of All Devices
                    </button>
                  </div>
                </div>

                <div className="mt-8">
                  <h5 className="text-sm font-medium text-gray-900 mb-2">Login History</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Login from 192.168.1.100</span>
                      <span className="text-gray-500">2 hours ago</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Login from 192.168.1.100</span>
                      <span className="text-gray-500">1 day ago</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Login from 192.168.1.105</span>
                      <span className="text-gray-500">3 days ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
      </div>
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your account preferences and system settings
        </p>
      </div>