import React, { useMemo, useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/24/outline';

const records = [
  { id: 1, lga: 'Ilorin West', ward: 'Gbagada', population: 15420, source: 'GRID3 Nigeria', status: 'Approved' },
  { id: 2, lga: 'Ilorin East', ward: 'Oke-Arin', population: 12890, source: 'WorldPop', status: 'Pending' },
  { id: 3, lga: 'Ilorin South', ward: 'Ajikobi', population: 9875, source: 'NBS Survey', status: 'Flagged' },
];

const PopulationIntelligencePage: React.FC = () => {
  const [search, setSearch] = useState('');
  const filteredRecords = useMemo(
    () => records.filter((record) =>
      `${record.lga} ${record.ward} ${record.source}`.toLowerCase().includes(search.toLowerCase())
    ),
    [search]
  );

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Population Intelligence</h1>
          <p className="mt-1 text-sm text-gray-500">Manage and analyze population data records</p>
        </div>
        <button type="button" className="btn btn-primary"><PlusIcon className="mr-2 h-5 w-5" />Add Record</button>
      </div>
      <section className="card mb-6">
        <div className="card-body">
          <label className="form-label" htmlFor="population-search">Search records</label>
          <div className="relative max-w-md">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              id="population-search"
              className="form-input pl-10"
              placeholder="Search by LGA, ward, or source"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>
      </section>
      <section className="card">
        <div className="table-responsive">
          <table className="table">
            <thead className="table-head">
              <tr>
                <th className="table-th">LGA</th>
                <th className="table-th">Ward</th>
                <th className="table-th">Population</th>
                <th className="table-th">Source</th>
                <th className="table-th">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.id}>
                  <td className="table-td">{record.lga}</td>
                  <td className="table-td">{record.ward}</td>
                  <td className="table-td font-medium">{record.population.toLocaleString()}</td>
                  <td className="table-td">{record.source}</td>
                  <td className="table-td">
                    <span className={`badge ${record.status === 'Approved' ? 'badge-approved' : record.status === 'Pending' ? 'badge-pending' : 'badge-warning'}`}>{record.status}</span>
                  </td>
                </tr>
              ))}
              {filteredRecords.length === 0 && (
                <tr><td className="table-td text-gray-500" colSpan={5}>No matching population records.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default PopulationIntelligencePage;
