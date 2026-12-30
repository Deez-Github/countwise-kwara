import React, { useEffect, useState } from 'react';
import { dataSourceApi } from '../services/api';

interface DataSource {
  id: number;
  name: string;
  url?: string | null;
  referencePeriod?: string | null;
  methodology?: string | null;
  geographicResolution?: string | null;
  datasetVersion?: string | null;
  importedAt?: string | null;
  verificationStatus: string;
  _count?: { populationRecords: number };
}

const DataSourcesPage: React.FC = () => {
  const [sources, setSources] = useState<DataSource[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    dataSourceApi.getAll()
      .then((response) => setSources(response.data.data))
      .catch(() => setError('The data source catalogue could not be loaded.'));
  }, []);

  return (
    <div>
      <div className="mb-6"><h1 className="text-2xl font-bold text-gray-900">Data Sources</h1><p className="mt-1 text-sm text-gray-500">Database-backed source catalogue</p></div>
      {error && <div className="alert alert-warning mb-6">{error}</div>}
      <section className="card">
        <div className="table-responsive">
          <table className="table">
            <thead className="table-head"><tr><th className="table-th">Source</th><th className="table-th">Reference period</th><th className="table-th">Methodology</th><th className="table-th">Records</th><th className="table-th">Verification</th></tr></thead>
            <tbody>
              {sources.map((source) => (
                <tr key={source.id}>
                  <td className="table-td font-medium">{source.url ? <a className="text-primary-700" href={source.url} target="_blank" rel="noreferrer">{source.name}</a> : source.name}</td>
                  <td className="table-td">{source.referencePeriod || 'Not recorded'}</td>
                  <td className="table-td">{source.methodology || 'Not recorded'}</td>
                  <td className="table-td">{source._count?.populationRecords ?? 0}</td>
                  <td className="table-td">{source.verificationStatus}</td>
                </tr>
              ))}
              {sources.length === 0 && <tr><td className="table-td text-gray-500" colSpan={5}>No data sources are currently catalogued.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default DataSourcesPage;
