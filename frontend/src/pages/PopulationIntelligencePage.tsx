import React, { useEffect, useMemo, useState } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { populationApi } from '../services/api';

interface PopulationRecord {
  id: number;
  population: number;
  year: number;
  datasetClass: string;
  datasetClassLabel: string;
  completeness: number;
  ward: { name: string; lga: { name: string } };
  dataSource: { name: string };
  referencePeriod?: string | null;
  methodology?: string | null;
}

const PopulationIntelligencePage: React.FC = () => {
  const [records, setRecords] = useState<PopulationRecord[]>([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    populationApi.getRecords()
      .then((response) => setRecords(response.data.data))
      .catch(() => setError('Population records could not be loaded.'));
  }, []);

  const filteredRecords = useMemo(
    () => records.filter((record) =>
      `${record.ward.lga.name} ${record.ward.name} ${record.dataSource.name}`.toLowerCase().includes(search.toLowerCase())
    ),
    [records, search]
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Population Intelligence</h1>
        <p className="mt-1 text-sm text-gray-500">Explore population records without mixing data classes or reference periods</p>
      </div>
      {error && <div className="alert alert-warning mb-6">{error}</div>}
      <section className="card mb-6">
        <div className="card-body">
          <label className="form-label" htmlFor="population-search">Search records</label>
          <div className="relative max-w-md">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input id="population-search" className="form-input pl-10" placeholder="Search by LGA, ward, or source" value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>
        </div>
      </section>
      <section className="card">
        <div className="table-responsive">
          <table className="table">
            <thead className="table-head">
              <tr><th className="table-th">LGA</th><th className="table-th">Ward</th><th className="table-th">Population</th><th className="table-th">Source / period</th><th className="table-th">Classification</th><th className="table-th">Completeness</th></tr>
            </thead>
            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.id}>
                  <td className="table-td">{record.ward.lga.name}</td>
                  <td className="table-td">{record.ward.name}</td>
                  <td className="table-td font-medium">{record.population.toLocaleString()}</td>
                  <td className="table-td">{record.dataSource.name}<br /><span className="text-xs text-gray-500">{record.referencePeriod || 'Reference period unavailable'}</span></td>
                  <td className="table-td">{record.datasetClassLabel}</td>
                  <td className="table-td">{record.completeness}%</td>
                </tr>
              ))}
              {filteredRecords.length === 0 && <tr><td className="table-td text-gray-500" colSpan={6}>No population records are currently available.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default PopulationIntelligencePage;
