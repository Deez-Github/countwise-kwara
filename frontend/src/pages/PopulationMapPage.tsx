import React, { useState } from 'react';
import { MapPinIcon, FunnelIcon } from '@heroicons/react/24/outline';

const PopulationMapPage: React.FC = () => {
  const [selectedLGA, setSelectedLGA] = useState('');
  const [selectedWard, setSelectedWard] = useState('');

  const lgas = ['Ilorin West', 'Ilorin East', 'Ilorin South'];
  const wards = ['Gbagada', 'Oke-Arin', 'Ajikobi', 'Sarakiri', 'Olorunsogo'];

  return (
    <div>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Population Map</h1>
            <p className="mt-1 text-sm text-gray-500">
              Interactive map visualization of population distribution
            </p>
          </div>
        </div>
      </div>
      {/* Map Controls */}
      <div className="card mb-6">
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="form-label">LGA Filter</label>
              <select
                className="form-input"
                value={selectedLGA}
                onChange={(e) => setSelectedLGA(e.target.value)}
              >
                <option value="">All LGAs</option>
                {lgas.map((lga) => (
                  <option key={lga} value={lga}>{lga}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label">Ward Filter</label>
              <select
                className="form-input"
                value={selectedWard}
                onChange={(e) => setSelectedWard(e.target.value)}
              >
                <option value="">All Wards</option>
                {wards.map((ward) => (
                  <option key={ward} value={ward}>{ward}</option>
                ))}
              </select>
            </div>

      {/* Map Container */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Population Distribution Map</h3>
        </div>
        <div className="card-body">
          <div className="map-container bg-gray-100 flex items-center justify-center" style={{ height: '500px' }}>
            <div className="text-center">
              <MapPinIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Interactive Population Map</h3>
              <p className="text-gray-500 mb-4">
                Map visualization will be displayed here once boundary data is imported.
              </p>
              <button className="btn btn-primary">
                Upload GeoJSON Boundaries
              </button>
            </div>
          </div>
          
          {/* Map Legend */}
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-900 mb-3">Map Legend</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
                <span className="text-sm text-gray-600">High Population Density</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                <span className="text-sm text-gray-600">Medium Population Density</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
                <span className="text-sm text-gray-600">Low Population Density</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-gray-300 rounded mr-2"></div>
                <span className="text-sm text-gray-600">No Data Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="card">
          <div className="card-body">
            <h4 className="text-lg font-medium text-gray-900 mb-2">Coverage Statistics</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">LGAs with Boundaries:</span>
                <span className="font-medium">3/3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Wards with Boundaries:</span>
                <span className="font-medium">25/35</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Communities Mapped:</span>
                <span className="font-medium">142</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <h4 className="text-lg font-medium text-gray-900 mb-2">Population Summary</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Population:</span>
                <span className="font-medium">49,185</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Average per Ward:</span>
                <span className="font-medium">1,967</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Highest Density:</span>
                <span className="font-medium">Gbagada</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <h4 className="text-lg font-medium text-gray-900 mb-2">Data Quality</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Verified Boundaries:</span>
                <span className="font-medium text-green-600">85%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Needs Review:</span>
                <span className="font-medium text-yellow-600">12%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Incomplete:</span>
                <span className="font-medium text-red-600">3%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopulationMapPage;
            <div className="flex items-end">
              <button className="btn btn-secondary flex items-center w-full">
                <FunnelIcon className="h-5 w-5 mr-2" />
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      </div>