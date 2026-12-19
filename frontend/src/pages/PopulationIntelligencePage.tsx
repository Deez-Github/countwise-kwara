import React, { useState } from 'react';
import { PlusIcon, MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';

const PopulationIntelligencePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLGA, setFilterLGA] = useState('');
  const [filterWard, setFilterWard] = useState('');

  // Mock data
  const populationRecords = [
    {
      id: 1,
      lga: 'Ilorin West',
      ward: 'Gbagada',
      population: 15420,
      concept: 'Population Count',
      referencePeriod: '2023',
      source: 'GRID3 Nigeria',
      status: 'Approved',
      lastUpdated: '2024-01-15',
    },
    {
      id: 2,
      lga: 'Ilorin East',
      ward: 'Oke-Arin',
      population: 12890,
      concept: 'Population Estimate',
      referencePeriod: '2022-2023',
      source: 'WorldPop',
      status: 'Pending',
      lastUpdated: '2024-01-10',
    },
    {
      id: 3,
      lga: 'Ilorin South',
      ward: 'Ajikobi',
      population: 9875,
      concept: 'Population Projection',
      referencePeriod: '2024',
      source: 'NBS Survey',
      status: 'Flagged',
      lastUpdated: '2024-01-05',
    },
  ];

  const lgas = ['Ilorin West', 'Ilorin East', 'Ilorin South'];
  const wards = ['Gbagada', 'Oke-Arin', 'Ajikobi', 'Sarakiri', 'Olorunsogo'];

  return (
    <div>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Population Intelligence</h1>
      {/* Filters */}
      <div className="card mb-6">
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="form-label">Search</label>
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  className="form-input pl-10"
                  placeholder="Search records..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div>
              <label className="form-label">LGA</label>
              <select
                className="form-input"
                value={filterLGA}
                onChange={(e) => setFilterLGA(e.target.value)}
              >
                <option value="">All LGAs</option>
                {lgas.map((lga) => (
                  <option key={lga} value={lga}>{lga}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label">Ward</label>
              <select
                className="form-input"
                value={filterWard}
                onChange={(e) => setFilterWard(e.target.value)}
              >
                <option value="">All Wards</option>
      {/* Population Records Table */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Population Records</h3>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table">
              <thead className="table-head">
                <tr>
                  <th className="table-th">LGA</th>
                  <th className="table-th">Ward</th>
                  <th className="table-th">Population</th>
                  <th className="table-th">Concept</th>
                  <th className="table-th">Reference Period</th>
                  <th className="table-th">Source</th>
                  <th className="table-th">Status</th>
                  <th className="table-th">Last Updated</th>
                  <th className="table-th">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {populationRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="table-td">{record.lga}</td>
                    <td className="table-td">{record.ward}</td>
                    <td className="table-td font-medium">{record.population.toLocaleString()}</td>
                    <td className="table-td">
                      <span className="badge badge-info">{record.concept}</span>
                    </td>
                    <td className="table-td">{record.referencePeriod}</td>
                    <td className="table-td">{record.source}</td>
                    <td className="table-td">
                      <span className={`badge ${
                        record.status === 'Approved' ? 'badge-approved' :
                        record.status === 'Pending' ? 'badge-pending' :
                        'badge-warning'
                      }`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="table-td">{record.lastUpdated}</td>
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

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
            <div className="flex flex-1 justify-between sm:hidden">
              <button className="btn btn-secondary">Previous</button>
              <button className="btn btn-secondary">Next</button>
            </div>
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Showing <span className="font-medium">1</span> to <span className="font-medium">3</span> of{' '}
                  <span className="font-medium">3</span> results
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
    </div>
  );
};

export default PopulationIntelligencePage;
                {wards.map((ward) => (
                  <option key={ward} value={ward}>{ward}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button className="btn btn-secondary flex items-center w-full">
                <FunnelIcon className="h-5 w-5 mr-2" />
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      </div>
            <p className="mt-1 text-sm text-gray-500">
              Manage and analyze population data records
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <button className="btn btn-primary flex items-center">
              <PlusIcon className="h-5 w-5 mr-2" />
              Add New Record
            </button>
          </div>
        </div>
      </div>