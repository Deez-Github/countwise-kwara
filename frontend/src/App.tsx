import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardPage from './pages/DashboardPage';
import PopulationIntelligencePage from './pages/PopulationIntelligencePage';
import PopulationMapPage from './pages/PopulationMapPage';
import GeographicReferencesPage from './pages/GeographicReferencesPage';
import DataSourcesPage from './pages/DataSourcesPage';
import CommunitySubmissionsPage from './pages/CommunitySubmissionsPage';
import FieldProofAIPage from './pages/FieldProofAIPage';
import VerificationCentrePage from './pages/VerificationCentrePage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';

const App: React.FC = () => (
  <BrowserRouter>
    <MainLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/population-intelligence" element={<PopulationIntelligencePage />} />
        <Route path="/population-map" element={<PopulationMapPage />} />
        <Route path="/geographic-references" element={<GeographicReferencesPage />} />
        <Route path="/data-sources" element={<DataSourcesPage />} />
        <Route path="/community-submissions" element={<CommunitySubmissionsPage />} />
        <Route path="/fieldproof-ai" element={<FieldProofAIPage />} />
        <Route path="/verification-centre" element={<VerificationCentrePage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  </BrowserRouter>
);

export default App;