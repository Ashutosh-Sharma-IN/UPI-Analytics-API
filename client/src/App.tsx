import React, { useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE || '';

export default function App() {
  const [status, setStatus] = useState('No request yet');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('Uploading...');

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(`${API_BASE}/api/pdf/parse-production`, {
        method: 'POST',
        body: data
      });
      const text = await res.text();
      setStatus(`HTTP ${res.status}\n${text}`);
    } catch (err: any) {
      setStatus(`Error: ${err?.message || String(err)}`);
    }
  }

  return (
    <div style={{ 
      fontFamily: 'system-ui, Arial, sans-serif', 
      margin: 24, 
      maxWidth: 680 
    }}>
      <h2>UPI Analytics</h2>
      <p>Upload an IDFC PDF to test the API on Railway.</p>
      
      <form onSubmit={onSubmit}>
        <div style={{ margin: '12px 0' }}>
          <input 
            type="file" 
            name="file" 
            accept="application/pdf" 
            required 
          />
        </div>
        <div style={{ margin: '12px 0' }}>
          <button type="submit">Upload</button>
        </div>
      </form>
      
      <h3>Response</h3>
      <pre style={{ 
        background: '#f6f8fa', 
        padding: 12, 
        borderRadius: 6, 
        whiteSpace: 'pre-wrap' 
      }}>
        {status}
      </pre>
      
      <p style={{ marginTop: 24, color: '#666' }}>
        Using API: {API_BASE || '(VITE_API_BASE not set)'}
      </p>
    </div>
  );
}
