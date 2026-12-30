import React, { useEffect, useState } from 'react';
import { geographicApi } from '../services/api';

interface LGA { id: number; name: string; _count?: { wards: number } }

const GeographicReferencesPage: React.FC = () => {
  const [lgas, setLGAs] = useState<LGA[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    geographicApi.getLGAs()
      .then((response) => setLGAs(response.data.data))
      .catch(() => setError('Geographic reference records could not be loaded.'));
  }, []);

  return (
    <div>
      <div className="mb-6"><h1 className="text-2xl font-bold text-gray-900">Geographic References</h1><p className="mt-1 text-sm text-gray-500">Administrative reference directory</p></div>
      {error && <div className="alert alert-warning mb-6">{error}</div>}
      <div className="alert alert-info mb-6">Ward names and boundary information are shown only after they are present in the database. This directory does not invent community or ward records.</div>
      <div className="card">
        <div className="table-responsive">
          <table className="table">
            <thead className="table-head"><tr><th className="table-th">State</th><th className="table-th">LGA</th><th className="table-th">Reference wards</th></tr></thead>
            <tbody>
              {lgas.map((lga) => <tr key={lga.id}><td className="table-td">Kwara</td><td className="table-td font-medium">{lga.name}</td><td className="table-td">{lga._count?.wards ?? 0}</td></tr>)}
              {lgas.length === 0 && <tr><td className="table-td text-gray-500" colSpan={3}>No verified LGA reference records are available.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GeographicReferencesPage;
