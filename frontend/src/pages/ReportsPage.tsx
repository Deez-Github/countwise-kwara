import React, { useState } from 'react';

const ReportsPage: React.FC = () => {
  const [report, setReport] = useState('Population Summary');
  const [generated, setGenerated] = useState(false);

  return (
    <div>
      <div className="mb-6"><h1 className="text-2xl font-bold text-gray-900">Reports</h1><p className="mt-1 text-sm text-gray-500">Generate population intelligence reports</p></div>
      <div className="card max-w-2xl">
        <div className="card-body">
          <label className="form-label" htmlFor="report-type">Report type</label>
          <select id="report-type" className="form-input" value={report} onChange={(event) => setReport(event.target.value)}>
            <option>Population Summary</option>
            <option>Data Quality Assessment</option>
            <option>Geographic Coverage</option>
            <option>Submission Activity</option>
          </select>
          <button className="btn btn-primary mt-4" onClick={() => setGenerated(true)}>Generate Report</button>
          {generated && <div className="alert alert-success mt-4">{report} generated successfully.</div>}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
