import React, { useState } from 'react';
import { PlusIcon, DocumentArrowUpIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

const CommunitySubmissionsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  // Mock data
  const submissions = [
    {
      id: 'SUB-001',
      organisation: 'University of Ilorin Medical Center',
      lga: 'Ilorin West',
      ward: 'Gbagada',
      type: 'Health Facility Data',
      referencePeriod: '2024-Q1',
      status: 'Approved',
      submittedBy: 'Dr. Adewale Johnson',
      submittedDate: '2024-01-15',
      reviewDate: '2024-01-16'
    },
    {
      id: 'SUB-002',
      organisation: 'Ilorin Community Health Initiative',
      lga: 'Ilorin East',
      ward: 'Oke-Arin',
      type: 'Population Survey',
      referencePeriod: '2023',
      status: 'Pending',
      submittedBy: 'Sarah Adeyemi',
      submittedDate: '2024-01-10',
      reviewDate: null
    },
    {
      id: 'SUB-003',
      organisation: 'Kwara State Education Board',
      lga: 'Ilorin South',
      ward: 'Ajikobi',
      type: 'School Enrollment Data',
      referencePeriod: '2023-2024',
      status: 'Flagged',
      submittedBy: 'Michael Babatunde',
      submittedDate: '2024-01-08',
      reviewDate: '2024-01-12'
    }
  ];

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'badge-approved';
      case 'Pending':
        return 'badge-pending';
      case 'Flagged':
        return 'badge-warning';
      case 'Rejected':
        return 'badge-rejected';
      default:
        return 'badge-info';
    }
  };

  return (
    <div>
      {/* Submission Instructions */}
      <div className="alert alert-info mb-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">How to Submit Data</h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                Community organisations, NGOs, and researchers can submit population data through this portal.
                Supported formats include CSV, Excel (XLSX), and JSON files.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="form-label">Search</label>
              <div className="relative">
                <input
                  type="text"
                  className="form-input pl-10"
                  placeholder="Search submissions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            <div>
              <label className="form-label">Status</label>
              <select
                className="form-input"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="">All Statuses</option>
                <option value="Approved">Approved</option>
                <option value="Pending">Pending</option>
                <option value="Flagged">Flagged</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="flex items-end">
              <button className="btn btn-secondary flex items-center w-full">
                <ArrowPathIcon className="h-5 w-5 mr-2" />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Community Submissions</h1>
            <p className="mt-1 text-sm text-gray-500">
              Review and manage community-submitted population data
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <button className="btn btn-primary flex items-center">
              <PlusIcon className="h-5 w-5 mr-2" />
              Submit New Data
            </button>
          </div>
        </div>
      </div>
      {/* Submissions Table */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Recent Submissions</h3>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table">
              <thead className="table-head">
                <tr>
                  <th className="table-th">Reference</th>
                  <th className="table-th">Organisation</th>
                  <th className="table-th">Location</th>
                  <th className="table-th">Data Type</th>
                  <th className="table-th">Period</th>
                  <th className="table-th">Submitted By</th>
                  <th className="table-th">Status</th>
                  <th className="table-th">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {submissions.map((submission) => (
                  <tr key={submission.id} className="hover:bg-gray-50">
                    <td className="table-td font-mono text-sm">{submission.id}</td>
                    <td className="table-td font-medium">{submission.organisation}</td>
                    <td className="table-td">
                      <div className="text-sm">
                        <div>{submission.lga}</div>
                        <div className="text-gray-500">{submission.ward}</div>
                      </div>
                    </td>
                    <td className="table-td">{submission.type}</td>
                    <td className="table-td">{submission.referencePeriod}</td>
                    <td className="table-td">
                      <div className="text-sm">
                        <div>{submission.submittedBy}</div>
                        <div className="text-gray-500 text-xs">{submission.submittedDate}</div>
                      </div>
                    </td>
                    <td className="table-td">
                      <span className={`badge ${getStatusBadgeClass(submission.status)}`}>
                        {submission.status}
                      </span>
                    </td>
                    <td className="table-td">
                      <button className="text-primary-600 hover:text-primary-900 mr-3">
                        View
                      </button>
                      <button className="text-blue-600 hover:text-blue-900">
                        Download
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

      {/* Submission Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
        <div className="card">
          <div className="card-body text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">89</div>
            <div className="text-sm font-medium text-gray-900">Total Submissions</div>
          </div>
        </div>
        <div className="card">
          <div className="card-body text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">67</div>
            <div className="text-sm font-medium text-gray-900">Approved</div>
          </div>
        </div>
        <div className="card">
          <div className="card-body text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">15</div>
            <div className="text-sm font-medium text-gray-900">Pending Review</div>
          </div>
        </div>
        <div className="card">
          <div className="card-body text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">7</div>
            <div className="text-sm font-medium text-gray-900">Flagged for Issues</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunitySubmissionsPage;