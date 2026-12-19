import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-500">
            © {new Date().getFullYear()} CountWise Kwara. All rights reserved.
          </div>
          <div className="mt-2 md:mt-0 flex space-x-6 text-sm text-gray-500">
            <span>Built for Kwara AI Summit 2.0</span>
            <span>•</span>
            <span>FieldProof AI Engine</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;