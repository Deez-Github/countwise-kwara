import React, { useState } from 'react';

const FieldProofAIPage: React.FC = () => {
  const [address, setAddress] = useState('');
  const [result, setResult] = useState('');

  const verify = (event: React.FormEvent) => {
    event.preventDefault();
    setResult(address.trim() ? 'The submitted location is ready for field verification.' : 'Enter a location before verifying.');
  };

  return (
    <div>
      <div className="mb-6"><h1 className="text-2xl font-bold text-gray-900">FieldProof AI</h1><p className="mt-1 text-sm text-gray-500">Prepare and verify population field evidence</p></div>
      <div className="card max-w-2xl">
        <div className="card-body">
          <form onSubmit={verify}>
            <label className="form-label" htmlFor="field-address">Location or address</label>
            <input id="field-address" className="form-input" value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Enter LGA, ward, or community" />
            <button type="submit" className="btn btn-primary mt-4">Verify Location</button>
          </form>
          {result && <div className="alert alert-info mt-4">{result}</div>}
        </div>
      </div>
    </div>
  );
};

export default FieldProofAIPage;
