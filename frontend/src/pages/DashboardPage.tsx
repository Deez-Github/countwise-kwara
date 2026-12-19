import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { 
  UsersIcon, 
  DatabaseIcon, 
  MapIcon, 
  DocumentTextIcon, 
  ClockIcon, 
  CheckCircleIcon, 
  ExclamationTriangleIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  change?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, change }) => {
  return (
    <div className="card">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {change && (
              <p className="text-sm text-green-600 flex items-center mt-1">
                <ArrowTrendingUpIcon className="h-4 w-4 mr-1" />
                {change}
              </p>
            )}
          </div>
          <div className={`p-3 rounded-full ${color}`}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardPage: React.FC = () => {
  const [loading, setLoading] = useState(true);

  // Mock data for charts
  const populationData = [
    { name: 'Ilorin West', population: 180000 },
    { name: 'Ilorin East', population: 165000 },
    { name: 'Ilorin South', population: 155000 },
  ];

  const coverageData = [
    { name: 'GRID3', coverage: 75 },
    { name: 'WorldPop', coverage: 68 },
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Population by LGA Chart */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Population by LGA</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={populationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="population" fill="#0072ff" name="Population" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Data Source Coverage */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Data Source Coverage</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={coverageData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="coverage"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {coverageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Activity and Status Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Submission Activity */}
        <div className="card">
          <div className="card-header">
      {/* Recent Activity */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Recent Activity</h3>
        </div>
        <div className="card-body">
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <CheckCircleIcon className="h-5 w-5 text-green-500" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">
                  New population dataset approved
                </p>
                <p className="text-sm text-gray-500">
                  GRID3 Ilorin West data validated and approved • 2 hours ago
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0">
                <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">
                  Submission flagged for review
                </p>
                <p className="text-sm text-gray-500">
                  Community submission from Ilorin East needs verification • 4 hours ago
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0">
                <ClockIcon className="h-5 w-5 text-blue-500" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">
                  New submission received
                </p>
                <p className="text-sm text-gray-500">
                  Health facility data from University of Ilorin Teaching Hospital • 1 day ago
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
            <h3 className="card-title">Submission Activity</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="submissions" stroke="#0072ff" name="Submissions" />
                <Line type="monotone" dataKey="verifications" stroke="#00dca5" name="Verifications" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Verification Status */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Verification Status</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    { name: 'NBS', coverage: 45 },
    { name: 'Community', coverage: 32 },
  ];

  const activityData = [
    { date: '2024-01', submissions: 12, verifications: 8 },
    { date: '2024-02', submissions: 18, verifications: 15 },
    { date: '2024-03', submissions: 24, verifications: 20 },
    { date: '2024-04', submissions: 15, verifications: 12 },
    { date: '2024-05', submissions: 22, verifications: 18 },
    { date: '2024-06', submissions: 30, verifications: 25 },
  ];

  const statusData = [
    { name: 'Approved', value: 45 },
    { name: 'Pending', value: 25 },
    { name: 'Flagged', value: 15 },
    { name: 'Rejected', value: 10 },
    { name: 'Historical', value: 5 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome to CountWise Kwara - AI-Powered Population Intelligence
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Population Records"
          value="1,247"
          icon={<UsersIcon className="h-6 w-6 text-white" />}
          color="bg-blue-500"
          change="+12% from last month"
        />
        <StatCard
          title="Registered Datasets"
          value="24"
          icon={<DatabaseIcon className="h-6 w-6 text-white" />}
          color="bg-green-500"
          change="+3 new this week"
        />
        <StatCard
          title="LGAs Covered"
          value="3"
          icon={<MapIcon className="h-6 w-6 text-white" />}
          color="bg-purple-500"
          change="All Ilorin LGAs"
        />
        <StatCard
          title="Community Submissions"
          value="89"
          icon={<DocumentTextIcon className="h-6 w-6 text-white" />}
          color="bg-orange-500"
          change="+7 this month"
        />
      </div>