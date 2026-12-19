import React, { useState } from 'react';
import { DocumentReportIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';

const ReportsPage: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  // Mock data
  const reportTemplates = [
    {
      id: 'population-summary',
      name: 'Population Summary Report',
      description: 'Comprehensive population statistics by LGA and ward',
      category: 'Population',
      lastGenerated: '2024-01-15'
    },
    {
      id: 'data-quality',
      name: 'Data Quality Assessment',
      description: 'Analysis of data completeness and validation results',
      category: 'Quality',
      lastGenerated: '2024-01-10'
    },
    {
      id: 'geographic-coverage',
      name: 'Geographic Coverage Report',
      description: 'Mapping coverage and boundary data completeness',
      category: 'Geographic',
      lastGenerated: '2024-01-05'
    },
    {
      id: 'submission-activity',
      name: 'Submission Activity Report',
      description: 'Community submissions and review statistics',
      category: 'Activity',
      lastGenerated: '2024-01-12'
    }
  ];

  const generatedReports = [
    {
      id: 'rep-001',
      name: 'Ilorin West Population Report Q1 2024',
      type: 'Population Summary',
      generatedDate: '2024-01-15',
      fileSize: '2.4 MB',
      format: 'PDF',
      status: 'Ready'
    },
    {
      id: 'rep-002',
      name: 'Data Quality Assessment Jan 2024',
      type: 'Quality Assessment',
      generatedDate: '2024-01-10',
      fileSize: '1.8 MB',
      format: 'Excel',
      status: 'Ready'
    }
  ];

  return (
    <div>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
            <p className="mt-1 text-sm text-gray-500">
              Generate and download population intelligence reports
            </p>
          </div>
        </div>
      </div>
      {/* Report Generation */}
      <div className="card mb-6">
        <div className="card-header">
          <h3 className="card-title">Generate New Report</h3>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <label className="form-label">Select Report Template</label>
              <select
                className="form-input"
                value={selectedReport}
                onChange={(e) => setSelectedReport(e.target.value)}
              >
                <option value="">Choose a report template...</option>
                {reportTemplates.map((template) => (
                  <option key={template.id} value={template.id}>
                    {template.name}
                  </option>
                ))}
              </select>
              {selectedReport && (
                <p className="mt-2 text-sm text-gray-600">
                  {reportTemplates.find(t => t.id === selectedReport)?.description}
                </p>
              )}
            </div>
            
            <div className="flex items-end">
              <button className="btn btn-primary w-full">
                <DocumentReportIcon className="h-5 w-5 mr-2" />
                Generate Report
              </button>
            </div>
          </div>

          {selectedReport && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-3">Report Parameters</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Date Range</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      className="form-input"
                      value={dateRange.start}
                      onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                    />
                    <input
                      type="date"
                      className="form-input"
                      value={dateRange.end}
                      onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                    />
                  </div>
                </div>
                <div>
                  <label className="form-label">Location Filter</label>
                  <select className="form-input">
                    <option>All Locations</option>
                    <option>Ilorin West</option>
                    <option>Ilorin East</option>
                    <option>Ilorin South</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Generated Reports */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Generated Reports</h3>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table">
              <thead className="table-head">
                <tr>
                  <th className="table-th">Report Name</th>
                  <th className="table-th">Type</th>
                  <th className="table-th">Generated Date</th>
                  <th className="table-th">File Size</th>
                  <th className="table-th">Format</th>
                  <th className="table-th">Status</th>
                  <th className="table-th">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {generatedReports.map((report) => (
                  <tr key={report.id} className="hover:bg-gray-50">
                    <td className="table-td font-medium">{report.name}</td>
                    <td className="table-td">{report.type}</td>
                    <td className="table-td">{report.generatedDate}</td>
                    <td className="table-td">{report.fileSize}</td>
                    <td className="table-td">
                      <span className="badge badge-info">{report.format}</span>
                    </td>
                    <td className="table-td">
                      <span className="badge badge-approved">{report.status}</span>
                    </td>
                    <td className="table-td">
                      <button className="btn btn-primary btn-sm flex items-center">
                        <ArrowDownTrayIcon className="h-4 w-4 mr-1" />
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
            <div className="flex flex-1 justify-between sm:hidden">
              <button className="btn btn-secondary">Previous</button>
              <button className="btn btn-secondary">Next</button>
            </div>
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Showing <span className="font-medium">1</span> to <span className="font-medium">2</span> of{' '}
                  <span className="font-medium">2</span> results
                </p>
              </div>
              <div>
                <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                  <button className="btn btn-secondary">Previous</button>
                  <button className="btn btn-primary">1</button>
                  <button className="btn btn-secondary">Next</button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Report Templates */}
      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Available Report Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reportTemplates.map((template) => (
            <div key={template.id} className="card">
              <div className="card-body">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{template.name}</h4>
                    <p className="mt-1 text-sm text-gray-600">{template.description}</p>
                    <div className="mt-2 flex items-center text-xs text-gray-500">
                      <span className="badge badge-secondary mr-2">{template.category}</span>
                      <span>Last generated: {template.lastGenerated}</span>
                    </div>
                  </div>
                  <button 
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedReport(template.id)}
                  >
                    Select
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;