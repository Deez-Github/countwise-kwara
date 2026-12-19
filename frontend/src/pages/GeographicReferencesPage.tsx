import React, { useState } from 'react';
import { PlusIcon, CloudArrowUpIcon, MapIcon } from '@heroicons/react/24/outline';

const GeographicReferencesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('lgas');

  // Mock data
  const lgas = [
    { id: 1, name: 'Ilorin West', state: 'Kwara', wards: 12, status: 'Active' },
    { id: 2, name: 'Ilorin East', state: 'Kwara', wards: 12, status: 'Active' },
    { id: 3, name: 'Ilorin South', state: 'Kwara', wards: 11, status: 'Active' },
  ];

  const wards = [
    { id: 1, name: 'Gbagada', lga: 'Ilorin West', communities: 8, status: 'Mapped' },
    { id: 2, name: 'Oke-Arin', lga: 'Ilorin East', communities: 6, status: 'Mapped' },
    { id: 3, name: 'Ajikobi', lga: 'Ilorin South', communities: 5, status: 'Mapped' },
  ];

  return (
    <div>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Geographic References</h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage LGA, ward, and community geographic references
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <button className="btn btn-primary flex items-center">
              <PlusIcon className="h-5 w-5 mr-2" />
              Add New Reference
            </button>
      {/* Tabs */}
      <div className="card mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('lgas')}
              className={`whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium ${
                activeTab === 'lgas'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }`}
            >
              Local Government Areas (3)
            </button>
            <button
              onClick={() => setActiveTab('wards')}
              className={`whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium ${
                activeTab === 'wards'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }`}
            >
              Wards (35)
            </button>
            <button
              onClick={() => setActiveTab('communities')}
              className={`whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium ${
                activeTab === 'communities'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
      {/* LGA Tab Content */}
      {activeTab === 'lgas' && (
        <div className="card">
          <div className="card-header">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h3 className="card-title">Local Government Areas</h3>
              <div className="mt-2 sm:mt-0">
                <button className="btn btn-secondary flex items-center">
                  <CloudArrowUpIcon className="h-5 w-5 mr-2" />
                  Import LGAs
                </button>
              </div>
            </div>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table">
                <thead className="table-head">
                  <tr>
                    <th className="table-th">Name</th>
                    <th className="table-th">State</th>
                    <th className="table-th">Wards</th>
                    <th className="table-th">Status</th>
                    <th className="table-th">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {lgas.map((lga) => (
                    <tr key={lga.id} className="hover:bg-gray-50">
                      <td className="table-td font-medium">{lga.name}</td>
                      <td className="table-td">{lga.state}</td>
                      <td className="table-td">{lga.wards}</td>
                      <td className="table-td">
                        <span className="badge badge-approved">{lga.status}</span>
                      </td>
                      <td className="table-td">
                        <button className="text-primary-600 hover:text-primary-900 mr-3">
                          View
                        </button>
                        <button className="text-blue-600 hover:text-blue-900">
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Wards Tab Content */}
      {activeTab === 'wards' && (
        <div className="card">
          <div className="card-header">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h3 className="card-title">Wards</h3>
              <div className="mt-2 sm:mt-0">
                <button className="btn btn-secondary flex items-center">
                  <CloudArrowUpIcon className="h-5 w-5 mr-2" />
                  Import Wards
                </button>
              </div>
            </div>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table">
                <thead className="table-head">
                  <tr>
                    <th className="table-th">Name</th>
                    <th className="table-th">LGA</th>
                    <th className="table-th">Communities</th>
                    <th className="table-th">Status</th>
                    <th className="table-th">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {wards.map((ward) => (
                    <tr key={ward.id} className="hover:bg-gray-50">
                      <td className="table-td font-medium">{ward.name}</td>
                      <td className="table-td">{ward.lga}</td>
                      <td className="table-td">{ward.communities}</td>
                      <td className="table-td">
                        <span className="badge badge-approved">{ward.status}</span>
                      </td>
                      <td className="table-td">
                        <button className="text-primary-600 hover:text-primary-900 mr-3">
                          View
                        </button>
                        <button className="text-blue-600 hover:text-blue-900">
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Communities Tab Content */}
      {activeTab === 'communities' && (
        <div className="card">
          <div className="card-header">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h3 className="card-title">Communities</h3>
              <div className="mt-2 sm:mt-0">
                <button className="btn btn-secondary flex items-center">
                  <CloudArrowUpIcon className="h-5 w-5 mr-2" />
                  Import Communities
                </button>
              </div>
            </div>
          </div>
          <div className="card-body">
            <div className="text-center py-12">
              <MapIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Community Data Management</h3>
              <p className="text-gray-500 mb-4">
                Community-level geographic references will be displayed here.
              </p>
              <button className="btn btn-primary">
                Add Community Reference
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GeographicReferencesPage;
              }`}
            >
              Communities (142)
            </button>
          </nav>
        </div>
      </div>
          </div>
        </div>
      </div>