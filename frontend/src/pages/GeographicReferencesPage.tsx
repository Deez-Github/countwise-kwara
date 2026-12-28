import React from 'react';

const GeographicReferencesPage: React.FC = () => (
  <div>
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-gray-900">Geographic References</h1>
      <p className="mt-1 text-sm text-gray-500">Administrative boundaries and geographic hierarchy</p>
    </div>
    <div className="card">
      <div className="table-responsive">
        <table className="table">
          <thead className="table-head"><tr><th className="table-th">State</th><th className="table-th">LGA</th><th className="table-th">Ward</th><th className="table-th">Communities</th></tr></thead>
          <tbody>
            {[
              ['Kwara', 'Ilorin West', 'Gbagada', '12'],
              ['Kwara', 'Ilorin East', 'Oke-Arin', '10'],
              ['Kwara', 'Ilorin South', 'Ajikobi', '9'],
            ].map((row) => <tr key={`${row[1]}-${row[2]}`}>{row.map((cell) => <td className="table-td" key={cell}>{cell}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default GeographicReferencesPage;
