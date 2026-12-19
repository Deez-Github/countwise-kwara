import React, { useState } from 'react';
import { ShieldCheckIcon, UserCircleIcon, ClockIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

const VerificationCentrePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('pending');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data
  const pendingReviews = [
    {
      id: 'REV-001',
      submissionId: 'SUB-002',
      organisation: 'Ilorin Community Health Initiative',
      lga: 'Ilorin East',
      ward: 'Oke-Arin',
      dataType: 'Population Survey',
      submittedDate: '2024-01-10',
      priority: 'Medium',
      assignedTo: 'John Smith'
    },
    {
      id: 'REV-002',
      submissionId: 'SUB-003',
      organisation: 'Kwara State Education Board',
      lga: 'Ilorin South',
      ward: 'Ajikobi',
      dataType: 'School Enrollment Data',
      submittedDate: '2024-01-08',
      priority: 'High',
      assignedTo: 'Sarah Johnson'
    }
  ];

  const completedReviews = [
    {
      id: 'REV-003',
      submissionId: 'SUB-001',
      organisation: 'University of Ilorin Medical Center',
      lga: 'Ilorin West',
      ward: 'Gbagada',
      dataType: 'Health Facility Data',
      submittedDate: '2024-01-15',
      completedDate: '2024-01-16',
      status: 'Approved',
      reviewedBy: 'Michael Brown'
    }
  ];

  const getPriorityClass = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'badge-approved';
      case 'Rejected':
        return 'badge-rejected';
      case 'Pending':
        return 'badge-pending';
      default:
        return 'badge-info';
    }
  };

      {/* Verification Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="flex-shrink-0 p-3 bg-blue-100 rounded-full">
                <ClockIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">2</div>
                <div className="text-sm text-gray-600">Pending Reviews</div>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="flex-shrink-0 p-3 bg-green-100 rounded-full">
                <CheckCircleIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">15</div>
                <div className="text-sm text-gray-600">Completed Today</div>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="flex-shrink-0 p-3 bg-yellow-100 rounded-full">
                <ShieldCheckIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">67</div>
                <div className="text-sm text-gray-600">Approved Total</div>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="flex-shrink-0 p-3 bg-purple-100 rounded-full">
                <UserCircleIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">3</div>
                <div className="text-sm text-gray-600">Reviewers Active</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="card mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('pending')}
              className={`whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium ${
                activeTab === 'pending'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }`}
            >
              Pending Reviews (2)
            </button>
      {/* Pending Reviews Tab */}
      {activeTab === 'pending' && (
        <div className="card">
          <div className="card-header">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h3 className="card-title">Pending Review Tasks</h3>
              <div className="mt-2 sm:mt-0 relative">
                <input
                  type="text"
                  className="form-input pl-10"
                  placeholder="Search reviews..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table">
                <thead className="table-head">
                  <tr>
                    <th className="table-th">Review ID</th>
                    <th className="table-th">Submission</th>
                    <th className="table-th">Organisation</th>
                    <th className="table-th">Location</th>
                    <th className="table-th">Data Type</th>
                    <th className="table-th">Submitted</th>
                    <th className="table-th">Priority</th>
                    <th className="table-th">Assigned To</th>
                    <th className="table-th">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {pendingReviews.map((review) => (
                    <tr key={review.id} className="hover:bg-gray-50">
                      <td className="table-td font-mono text-sm">{review.id}</td>
                      <td className="table-td font-mono text-sm text-gray-600">{review.submissionId}</td>
                      <td className="table-td font-medium">{review.organisation}</td>
                      <td className="table-td">
                        <div className="text-sm">
                          <div>{review.lga}</div>
                          <div className="text-gray-500">{review.ward}</div>
                        </div>
                      </td>
                      <td className="table-td">{review.dataType}</td>
                      <td className="table-td">{review.submittedDate}</td>
                      <td className="table-td">
                        <span className={`badge ${getPriorityClass(review.priority)}`}>
                          {review.priority}
                        </span>
                      </td>
                      <td className="table-td">{review.assignedTo}</td>
                      <td className="table-td">
                        <button className="btn btn-primary btn-sm mr-2">
                          Review
                        </button>
                        <button className="btn btn-secondary btn-sm">
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
      {/* Completed Reviews Tab */}
      {activeTab === 'completed' && (
        <div className="card">
          <div className="card-header">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h3 className="card-title">Completed Reviews</h3>
              <div className="mt-2 sm:mt-0 relative">
                <input
                  type="text"
                  className="form-input pl-10"
                  placeholder="Search reviews..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table">
                <thead className="table-head">
                  <tr>
                    <th className="table-th">Review ID</th>
                    <th className="table-th">Submission</th>
                    <th className="table-th">Organisation</th>
                    <th className="table-th">Location</th>
                    <th className="table-th">Data Type</th>
                    <th className="table-th">Submitted</th>
                    <th className="table-th">Completed</th>
                    <th className="table-th">Status</th>
                    <th className="table-th">Reviewed By</th>
                    <th className="table-th">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {completedReviews.map((review) => (
                    <tr key={review.id} className="hover:bg-gray-50">
                      <td className="table-td font-mono text-sm">{review.id}</td>
                      <td className="table-td font-mono text-sm text-gray-600">{review.submissionId}</td>
                      <td className="table-td font-medium">{review.organisation}</td>
                      <td className="table-td">
                        <div className="text-sm">
                          <div>{review.lga}</div>
                          <div className="text-gray-500">{review.ward}</div>
                        </div>
                      </td>
                      <td className="table-td">{review.dataType}</td>
                      <td className="table-td">{review.submittedDate}</td>
                      <td className="table-td">{review.completedDate}</td>
                      <td className="table-td">
                        <span className={`badge ${getStatusClass(review.status)}`}>
                          {review.status}
                        </span>
                      </td>
                      <td className="table-td">{review.reviewedBy}</td>
                      <td className="table-td">
                        <button className="btn btn-secondary btn-sm">
                          View Details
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

      {/* My Reviews Tab */}
      {activeTab === 'my-reviews' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">My Assigned Reviews</h3>
          </div>
          <div className="card-body">
            <div className="text-center py-12">
              <ShieldCheckIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Reviews Assigned</h3>
              <p className="text-gray-500 mb-4">
                You don't have any reviews assigned to you at the moment.
              </p>
              <button className="btn btn-primary">
                Refresh Reviews
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerificationCentrePage;
        </div>
      )}
            <button
              onClick={() => setActiveTab('completed')}
              className={`whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium ${
                activeTab === 'completed'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }`}
            >
              Completed Reviews (15)
            </button>
            <button
              onClick={() => setActiveTab('my-reviews')}
              className={`whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium ${
                activeTab === 'my-reviews'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }`}
            >
              My Reviews
            </button>
          </nav>
        </div>
      </div>
  return (
    <div>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Verification Centre</h1>
            <p className="mt-1 text-sm text-gray-500">
              Review and approve community-submitted population data
            </p>
          </div>
        </div>
      </div>