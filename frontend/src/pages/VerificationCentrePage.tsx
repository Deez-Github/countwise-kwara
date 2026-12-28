import React from 'react';

const reviews = [
  { id: 'VR-001', submission: 'Ilorin West population dataset', reviewer: 'Unassigned', status: 'Pending' },
  { id: 'VR-002', submission: 'Community health survey', reviewer: 'A. Bello', status: 'In Review' },
  { id: 'VR-003', submission: 'School enrollment figures', reviewer: 'M. Yusuf', status: 'Approved' },
];

const VerificationCentrePage: React.FC = () => (
  <div>
    <div className="mb-6"><h1 className="text-2xl font-bold text-gray-900">Verification Centre</h1><p className="mt-1 text-sm text-gray-500">Manage data quality review tasks</p></div>
    <div className="card">
      <div className="table-responsive">
        <table className="table">
          <thead className="table-head"><tr><th className="table-th">ID</th><th className="table-th">Submission</th><th className="table-th">Reviewer</th><th className="table-th">Status</th></tr></thead>
          <tbody>{reviews.map((review) => (
            <tr key={review.id}>
              <td className="table-td">{review.id}</td><td className="table-td font-medium">{review.submission}</td>
              <td className="table-td">{review.reviewer}</td>
              <td className="table-td"><span className={`badge ${review.status === 'Approved' ? 'badge-approved' : 'badge-pending'}`}>{review.status}</span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  </div>
);

export default VerificationCentrePage;
