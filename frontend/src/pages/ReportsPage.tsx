import React, { useState } from 'react';
import { reportApi } from '../services/api';

const ReportsPage: React.FC = () => {
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const generate = async (type: 'population' | 'coverage' | 'quality' | 'activity') => {
    setError('');
    try {
      const response = type === 'population' ? await reportApi.population()
        : type === 'coverage' ? await reportApi.coverage()
        : type === 'quality' ? await reportApi.quality()
        : await reportApi.activity();
      setResult(JSON.stringify(response.data.data, null, 2));
    } catch {
      setError('The report could not be generated from the available database records.');
    }
  };

  const downloadCsv = async () => {
    setError('');
    try {
      const response = await reportApi.exportCsv();
      const url = URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'countwise-population-report.csv';
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      setError('CSV export could not be generated from the available database records.');
    }
  };

  return (
    <div>
      <div className="mb-6"><h1 className="text-2xl font-bold text-gray-900">Reports</h1><p className="mt-1 text-sm text-gray-500">Database-backed summaries and exports</p></div>
      <div className="card">
        <div className="card-body">
          <div className="flex flex-wrap gap-3">
            <button className="btn btn-primary" onClick={() => generate('population')}>Population Summary</button>
            <button className="btn btn-primary" onClick={() => generate('coverage')}>Geographic Coverage</button>
            <button className="btn btn-primary" onClick={() => generate('quality')}>Data Quality</button>
            <button className="btn btn-primary" onClick={() => generate('activity')}>Submission Activity</button>
            <button className="btn btn-secondary" onClick={downloadCsv}>Export Population CSV</button>
          </div>
          {error && <div className="alert alert-warning mt-4">{error}</div>}
          {result && <pre className="mt-4 max-h-96 overflow-auto rounded bg-gray-900 p-4 text-xs text-white">{result}</pre>}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
