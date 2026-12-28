import React, { useState } from 'react';
import { MapPinIcon } from '@heroicons/react/24/outline';

const PopulationMapPage: React.FC = () => {
  const [lga, setLga] = useState('');
  const locations = [
    { name: 'Ilorin West', population: 180000, left: '28%', top: '40%' },
    { name: 'Ilorin East', population: 165000, left: '58%', top: '32%' },
    { name: 'Ilorin South', population: 155000, left: '48%', top: '68%' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Population Map</h1>
        <p className="mt-1 text-sm text-gray-500">Population distribution by LGA</p>
      </div>
      <div className="card mb-6">
        <div className="card-body">
          <label className="form-label" htmlFor="lga-filter">LGA</label>
          <select id="lga-filter" className="form-input max-w-xs" value={lga} onChange={(event) => setLga(event.target.value)}>
            <option value="">All LGAs</option>
            {locations.map((location) => <option key={location.name} value={location.name}>{location.name}</option>)}
          </select>
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <div className="relative h-96 rounded-lg bg-green-50 border border-green-100 overflow-hidden">
            {locations.filter((location) => !lga || location.name === lga).map((location) => (
              <div key={location.name} className="absolute flex flex-col items-center" style={{ left: location.left, top: location.top }}>
                <MapPinIcon className="h-8 w-8 text-primary-600" />
                <div className="mt-1 rounded bg-white px-2 py-1 text-xs shadow">
                  <strong>{location.name}</strong><br />{location.population.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopulationMapPage;
