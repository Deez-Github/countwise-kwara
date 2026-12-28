import React from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const populationData = [
  { name: 'Ilorin West', population: 180000 },
  { name: 'Ilorin East', population: 165000 },
  { name: 'Ilorin South', population: 155000 },
];

const DashboardPage: React.FC = () => (
  <div>
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      <p className="mt-1 text-sm text-gray-500">Welcome to CountWise Kwara - AI-Powered Population Intelligence</p>
    </div>

    <div className="grid grid-cols-1 gap-4 mb-6 md:grid-cols-2 lg:grid-cols-4">
      {[
        { title: 'Population Records', value: '1,247', color: 'bg-blue-500' },
        { title: 'Registered Datasets', value: '24', color: 'bg-green-500' },
        { title: 'LGAs Covered', value: '3', color: 'bg-purple-500' },
        { title: 'Verified Submissions', value: '89', color: 'bg-orange-500' },
      ].map((stat) => (
        <section className="card" key={stat.title}>
          <div className="card-body">
            <div className={`mb-3 h-2 w-12 rounded ${stat.color}`} />
            <p className="text-sm text-gray-500">{stat.title}</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        </section>
      ))}
    </div>

    <section className="card">
      <div className="card-header"><h2 className="card-title">Population by LGA</h2></div>
      <div className="card-body">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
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
    </section>
  </div>
);

export default DashboardPage;
