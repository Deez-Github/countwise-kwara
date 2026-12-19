import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  HomeIcon,
  ChartBarIcon,
  MapIcon,
  GlobeAltIcon,
  DatabaseIcon,
  DocumentDuplicateIcon,
  LightBulbIcon,
  ShieldCheckIcon,
  DocumentReportIcon,
  CogIcon,
  XMarkIcon,
  Bars3Icon
} from '@heroicons/react/24/outline';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'Population Intelligence', href: '/population-intelligence', icon: ChartBarIcon },
  { name: 'Population Map', href: '/population-map', icon: MapIcon },
  { name: 'Geographic References', href: '/geographic-references', icon: GlobeAltIcon },
  { name: 'Data Sources', href: '/data-sources', icon: DatabaseIcon },
  { name: 'Community Submissions', href: '/community-submissions', icon: DocumentDuplicateIcon },
  { name: 'FieldProof AI', href: '/fieldproof-ai', icon: LightBulbIcon },
  { name: 'Verification Centre', href: '/verification-centre', icon: ShieldCheckIcon },
  { name: 'Reports', href: '/reports', icon: DocumentReportIcon },
  { name: 'Settings', href: '/settings', icon: CogIcon },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <>
      {/* Mobile sidebar overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={onClose}>
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75"></div>
        </div>
      )}

      {/* Sidebar */}
      <div 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-primary-800 text-white transition-transform duration-300 ease-in-out transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static md:inset-0`}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-primary-700">
          <div className="flex items-center">
            <span className="text-xl font-bold">CountWise Kwara</span>
          </div>
          <button
            onClick={onClose}
            className="md:hidden text-white hover:text-gray-200 focus:outline-none"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <nav className="mt-5 px-2 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`${
                  isActive
                    ? 'bg-primary-900 text-white'
                    : 'text-primary-100 hover:bg-primary-700 hover:text-white'
                } group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200`}
                onClick={onClose}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-primary-700">
          <div className="text-xs text-primary-300">
            <p>AI-Powered Population Intelligence</p>
            <p className="mt-1">Kwara State, Nigeria</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;