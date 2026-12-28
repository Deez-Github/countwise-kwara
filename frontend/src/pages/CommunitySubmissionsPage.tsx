import React from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';

const submissions = [
  { id: 'SUB-001', organisation: 'University of Ilorin Medical Center', lga: 'Ilorin West', status: 'Approved' },
  { id: 'SUB-002', organisation: 'Ilorin Community Health Initiative', lga: 'Ilorin East', status: 'Pending' },
  { id: 'SUB-003', organisation: 'Kwara State Education Board', lga: 'Ilorin South', status: 'Flagged' },
];

const CommunitySubmissionsPage: React.FC = () => (
  <div>
    <div className="mb-6 flex items-center justify-between">
      <div><h1 className="text-2xl font-bold text-gray-900">Community Submissions</h1><p className="mt-1 text-sm text-gray-500">Review contributed population and survey data</p></div>
      <button className="btn btn-primary"><PlusIcon className="h-5 w-5 mr-2" />New Submission</button>
    </div>
    <div className="card">
      <div className="table-responsive">
        <table className="table">
          <thead className="table-head"><tr><th className="table-th">ID</th><th className="table-th">Organisation</th><th className="table-th">LGA</th><th className="table-th">Status</th></tr></thead>
          <tbody>{submissions.map((submission) => (
            <tr key={submission.id}>
              <td className="table-td">{submission.id}</td><td className="table-td font-medium">{submission.organisation}</td>
              <td className="table-td">{submission.lga}</td>
              <td className="table-td"><span className={`badge ${submission.status === 'Approved' ? 'badge-approved' : submission.status === 'Pending' ? 'badge-pending' : 'badge-rejected'}`}>{submission.status}</span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  </div>
);

export default CommunitySubmissionsPage;
