import React from 'react';

const PopulationMapPage: React.FC = () => (
  <div>
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-gray-900">Population Map</h1>
      <p className="mt-1 text-sm text-gray-500">Geographic visualisation status</p>
    </div>
    <div className="alert alert-info mb-6">
      This map is not currently populated with geographic boundaries or population markers. No genuine GeoJSON has been imported and no coordinates are being invented.
    </div>
    <section className="card">
      <div className="card-body">
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-10 text-center text-sm text-gray-600">
          Map unavailable until verified geographic boundaries are imported.
        </div>
      </div>
    </section>
  </div>
);

export default PopulationMapPage;
