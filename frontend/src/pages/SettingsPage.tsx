import React, { useState } from 'react';

const SettingsPage: React.FC = () => {
  const [name, setName] = useState('Admin User');
  const [email, setEmail] = useState('admin@countwise-kwara.gov.ng');
  const [saved, setSaved] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <div>
      <div className="mb-6"><h1 className="text-2xl font-bold text-gray-900">Settings</h1><p className="mt-1 text-sm text-gray-500">Manage account and application preferences</p></div>
      <div className="card max-w-2xl">
        <div className="card-body">
          <form onSubmit={submit}>
            <div className="mb-4">
              <label className="form-label" htmlFor="full-name">Full name</label>
              <input id="full-name" className="form-input" value={name} onChange={(event) => setName(event.target.value)} />
            </div>
            <div className="mb-4">
              <label className="form-label" htmlFor="email">Email</label>
              <input id="email" type="email" className="form-input" value={email} onChange={(event) => setEmail(event.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary">Save Settings</button>
            {saved && <div className="alert alert-success mt-4">Settings saved successfully.</div>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
