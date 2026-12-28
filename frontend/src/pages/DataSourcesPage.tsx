import React from 'react';

const sources = [
  { name: 'GRID3 Nigeria', type: 'Official Geographic', status: 'Active', records: 524 },
  { name: 'WorldPop', type: 'Population Estimate', status: 'Active', records: 312 },
  { name: 'National Bureau of Statistics', type: 'Survey', status: 'Active', records: 287 },
  { name: 'Community Submissions', type: 'Crowdsourced', status: 'Review', records: 124 },
];

const DataSourcesPage: React.FC = () => (
  <div>
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-gray-900">Data Sources</h1>
      <p className="mt-1 text-sm text-gray-500">Connected population and geographic datasets</p>
    </div>
    <section className="card">
      <div className="table-responsive">
        <table className="table">
          <thead className="table-head">
            <tr>
              <th className="table-th">Source</th>
              <th className="table-th">Type</th>
              <th className="table-th">Records</th>
              <th className="table-th">Status</th>
            </tr>
          </thead>
          <tbody>
            {sources.map((source) => (
              <tr key={source.name}>
                <td className="table-td font-medium">{source.name}</td>
                <td className="table-td">{source.type}</td>
                <td className="table-td">{source.records}</td>
                <td className="table-td">
                  <span className={`badge ${source.status === 'Active' ? 'badge-approved' : 'badge-pending'}`}>{source.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  </div>
);

export default DataSourcesPage;
