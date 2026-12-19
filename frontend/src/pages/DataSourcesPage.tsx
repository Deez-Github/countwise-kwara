import React, { useState } from 'react';
import { PlusIcon, CloudArrowUpIcon } from '@heroicons/react/24/outline';

const DataSourcesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data
  const dataSources = [
    {
      id: 1,
      name: 'GRID3 Nigeria',
      publisher: 'Flowminder Foundation',
      type: 'Geospatial Census',
      methodology: 'Satellite imagery and machine learning',
      lastImported: '2024-01-15',
      records: 1247,
      status: 'Active'
    },
    {
      id: 2,
      name: 'WorldPop',
      publisher: 'University of Southampton',
      type: 'Population Distribution',
      methodology: 'Covariate layers and random forest models',
      lastImported: '2023-12-20',
      records: 892,
      status: 'Active'
    },
    {
      id: 3,
      name: 'National Bureau of Statistics',
      publisher: 'Federal Republic of Nigeria',
      type: 'Official Statistics',
      methodology: 'Administrative records and surveys',
      lastImported: '2023-11-05',
      records: 567,
      status: 'Active'
    },
    {
      id: 4,
      name: 'National Population Commission',
      publisher: 'Federal Republic of Nigeria',
      type: 'Census Data',
      methodology: 'National population census',
      lastImported: '2023-10-15',
      records: 2341,
      status: 'Archived'
    }
  ];

  return (
    <div>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
      {/* Search and Import */}
      <div className="card mb-6">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                className="form-input pl-10"
                placeholder="Search data sources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <div>
              <button className="btn btn-secondary flex items-center">
                <CloudArrowUpIcon className="h-5 w-5 mr-2" />
                Import Data Source
              </button>
            </div>
          </div>
        </div>
      </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Data Sources</h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage and catalog population data sources
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <button className="btn btn-primary flex items-center">
              <PlusIcon className="h-5 w-5 mr-2" />
              Add New Source
            </button>
          </div>
        </div>
      </div>
          </div>
        </div>
      </div>

      {/* Data Sources Table */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Registered Data Sources</h3>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table">
              <thead className="table-head">
                <tr>
                  <th className="table-th">Name</th>
                  <th className="table-th">Publisher</th>
                  <th className="table-th">Type</th>
                  <th className="table-th">Methodology</th>
                  <th className="table-th">Last Imported</th>
                  <th className="table-th">Records</th>
                  <th className="table-th">Status</th>
                  <th className="table-th">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {dataSources.map((source) => (
                  <tr key={source.id} className="hover:bg-gray-50">
                    <td className="table-td font-medium">{source.name}</td>
                    <td className="table-td">{source.publisher}</td>
                    <td className="table-td">
                      <span className="badge badge-info">{source.type}</span>
                    </td>
                    <td className="table-td text-sm text-gray-600">{source.methodology}</td>
                    <td className="table-td">{source.lastImported}</td>
                    <td className="table-td font-medium">{source.records.toLocaleString()}</td>
                    <td className="table-td">
                      <span className={`badge ${
                        source.status === 'Active' ? 'badge-approved' : 'badge-warning'
                      }`}>
                        {source.status}
                      </span>
                    </td>
                    <td className="table-td">
                      <button className="text-primary-600 hover:text-primary-900 mr-3">
                        View
                      </button>
                      <button className="text-blue-600 hover:text-blue-900">
                        Import
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
            <div className="flex flex-1 justify-between sm:hidden">
              <button className="btn btn-secondary">Previous</button>
              <button className="btn btn-secondary">Next</button>
            </div>
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Showing <span className="font-medium">1</span> to <span className="font-medium">4</span> of{' '}
                  <span className="font-medium">4</span> results
                </p>
              </div>
              <div>
                <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                  <button className="btn btn-secondary">Previous</button>
                  <button className="btn btn-primary">1</button>
                  <button className="btn btn-secondary">Next</button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Source Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
        <div className="card">
          <div className="card-body text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">4</div>
            <div className="text-sm font-medium text-gray-900">Total Sources</div>
          </div>
        </div>
        <div className="card">
          <div className="card-body text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">3</div>
            <div className="text-sm font-medium text-gray-900">Active Sources</div>
          </div>
        </div>
        <div className="card">
          <div className="card-body text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">1,247</div>
            <div className="text-sm font-medium text-gray-900">New Records (30 days)</div>
          </div>
        </div>
        <div className="card">
          <div className="card-body text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">98%</div>
            <div className="text-sm font-medium text-gray-900">Data Coverage</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataSourcesPage;