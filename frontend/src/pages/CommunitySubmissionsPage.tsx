import React from 'react';

const CommunitySubmissionsPage: React.FC = () => (
  <div>
    <div className="mb-6"><h1 className="text-2xl font-bold text-gray-900">Community Submissions</h1><p className="mt-1 text-sm text-gray-500">Structured community data intake</p></div>
    <div className="alert alert-info mb-6">Submission intake is being backed by the verification workflow during a later phase. No sample submissions or organisation names are displayed.</div>
    <section className="card"><div className="card-body text-sm text-gray-600">No submissions are currently available to display.</div></section>
  </div>
);

export default CommunitySubmissionsPage;
