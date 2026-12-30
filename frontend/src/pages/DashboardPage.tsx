import React, { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { dashboardApi } from '../services/api';

interface ComparisonRecord {
  name: string;
  population: number;
  year: number;
  datasetClass: string;
  source: string;
  referencePeriod: string | null;
  wardCount: number;
}

interface DashboardStats {
  totalPopulationRecords: number;
  totalDatasets: number;
  lgasCovered: number;
  totalWards: number;
  wardsWithRecords: number;
  geographicCoverage: number;
  dataCompleteness: number;
  approvedRecords: number;
  demonstrationRecords: number;
  lgaComparison: ComparisonRecord[];
}

const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState('');
  const [datasetClass, setDatasetClass] = useState('');
  const [year, setYear] = useState('');
  const [source, setSource] = useState('');
  const [referencePeriod, setReferencePeriod] = useState('');

  useEffect(() => {
    dashboardApi.getStats()
      .then((response) => setStats(response.data.data))
      .catch(() => setError('Dashboard data could not be loaded. No unverified population values are being shown.'));
  }, []);

  const classOptions = Array.from(new Set(stats?.lgaComparison.map((record) => record.datasetClass) || []));
  const yearOptions = Array.from(new Set(
    stats?.lgaComparison
      .filter((record) => !datasetClass || record.datasetClass === datasetClass)
      .map((record) => record.year) || []
  )).sort((a, b) => b - a);
  const sourceOptions = Array.from(new Set(
    stats?.lgaComparison
      .filter((record) =>
        (!datasetClass || record.datasetClass === datasetClass) &&
        (!year || record.year === Number(year))
      )
      .map((record) => record.source) || []
  )).sort();
  const referencePeriodOptions = Array.from(new Set(
    stats?.lgaComparison
      .filter((record) =>
        (!datasetClass || record.datasetClass === datasetClass) &&
        (!year || record.year === Number(year)) &&
        (!source || record.source === source)
      )
      .map((record) => record.referencePeriod)
      .filter((period): period is string => Boolean(period)) || []
  )).sort();
  const comparisonData = stats?.lgaComparison.filter((record) =>
    datasetClass &&
    year &&
    source &&
    referencePeriod &&
    record.datasetClass === datasetClass &&
    record.year === Number(year) &&
    record.source === source &&
    record.referencePeriod === referencePeriod
  ) || [];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Population intelligence overview for Kwara State</p>
      </div>

      <div className="alert alert-info mb-6">
        <strong>Transparency notice:</strong> CountWise Kwara is an independent civic-tech initiative and does not replace the National Population Commission or constitute an official census.
      </div>

      {error && <div className="alert alert-warning mb-6">{error}</div>}

      {stats && (
        <>
          {stats.demonstrationRecords > 0 && (
            <div className="alert alert-warning mb-6">
              <strong>DEMONSTRATION DATA — NOT OFFICIAL STATISTICS.</strong> Any demonstration records are excluded from official reporting claims.
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 mb-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Population Records', value: stats.totalPopulationRecords, color: 'bg-blue-500' },
              { title: 'Registered Data Sources', value: stats.totalDatasets, color: 'bg-green-500' },
              { title: 'LGAs in Database', value: stats.lgasCovered, color: 'bg-purple-500' },
              { title: 'Verified Population Records', value: stats.approvedRecords, color: 'bg-orange-500' },
            ].map((stat) => (
              <section className="card" key={stat.title}>
                <div className="card-body">
                  <div className={`mb-3 h-2 w-12 rounded ${stat.color}`} />
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <p className="mt-1 text-2xl font-bold text-gray-900">{stat.value.toLocaleString()}</p>
                </div>
              </section>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 mb-6 md:grid-cols-2">
            <section className="card">
              <div className="card-body">
                <p className="text-sm text-gray-500">Data completeness</p>
                <p className="mt-1 text-2xl font-bold text-gray-900">{stats.dataCompleteness}%</p>
                <p className="mt-2 text-xs text-gray-500">Share of required record fields completed, including source and reference information.</p>
              </div>
            </section>
            <section className="card">
              <div className="card-body">
                <p className="text-sm text-gray-500">Geographic record coverage</p>
                <p className="mt-1 text-2xl font-bold text-gray-900">{stats.geographicCoverage}%</p>
                <p className="mt-2 text-xs text-gray-500">{stats.wardsWithRecords} of {stats.totalWards} database ward records contain population information.</p>
              </div>
            </section>
          </div>

          <section className="card">
            <div className="card-header"><h2 className="card-title">Population records by LGA</h2></div>
            <div className="card-body">
              {classOptions.length === 0 ? (
                <div className="rounded border border-gray-200 bg-gray-50 p-6 text-sm text-gray-600">
                  No verified, non-demonstration records are currently eligible for comparison.
                </div>
              ) : (
                <>
                  <p className="mb-4 text-xs text-gray-500">
                    Comparisons include verified records from exactly one classification, year, source, and reference period. Groups with duplicate ward records or missing reference periods are omitted. These are not current population totals.
                  </p>
                  <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <label className="form-label" htmlFor="comparison-class">Dataset classification</label>
                      <select id="comparison-class" className="form-input" value={datasetClass} onChange={(event) => { setDatasetClass(event.target.value); setYear(''); setSource(''); setReferencePeriod(''); }}>
                        <option value="">Select classification</option>
                        {classOptions.map((value) => <option key={value} value={value}>{value.replace(/_/g, ' ')}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="form-label" htmlFor="comparison-year">Reference year</label>
                      <select id="comparison-year" className="form-input" value={year} onChange={(event) => { setYear(event.target.value); setSource(''); setReferencePeriod(''); }}>
                        <option value="">Select year</option>
                        {yearOptions.map((value) => <option key={value} value={value}>{value}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="form-label" htmlFor="comparison-source">Data source</label>
                      <select id="comparison-source" className="form-input" value={source} onChange={(event) => { setSource(event.target.value); setReferencePeriod(''); }}>
                        <option value="">Select source</option>
                        {sourceOptions.map((value) => <option key={value} value={value}>{value}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="form-label" htmlFor="comparison-period">Reference period</label>
                      <select id="comparison-period" className="form-input" value={referencePeriod} onChange={(event) => setReferencePeriod(event.target.value)}>
                        <option value="">Select period</option>
                        {referencePeriodOptions.map((value) => <option key={value} value={value}>{value}</option>)}
                      </select>
                    </div>
                  </div>
                  {comparisonData.length === 0 ? (
                    <div className="rounded border border-gray-200 bg-gray-50 p-6 text-sm text-gray-600">
                      Select one classification, year, source, and reference period to see comparable ward-record sums. No different periods or dataset classes are combined.
                    </div>
                  ) : (
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={comparisonData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="population" fill="#0072ff" name={`Verified ward-record sum (${year})`} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default DashboardPage;
