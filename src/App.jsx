import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EmailCard from './components/EmailCard';
import { RefreshCw, Mail } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
const TEST_EMAIL = import.meta.env.VITE_TEST_EMAIL || 'your-imap@example.com';
const TEST_SUBJECT =
  (import.meta.env.VITE_TEST_SUBJECT_PREFIX || '[LUCID-GROWTH-TEST]') +
  ' your-name';

export default function App() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchEmails() {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/emails`);
      setEmails(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchEmails();
  }, []);

  return (
    <div className="container">
      {/* Header */}
      <header
        style={{
          padding: '20px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #5AC268, #3BB273)',
          color: 'white',
          marginBottom: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Mail size={28} /> Lucid Growth — ESP Analyzer
        </h1>
        <p>
          Send a test email to:{' '}
          <strong style={{ background: '#ffffff33', padding: '4px 8px', borderRadius: '6px' }}>
            {TEST_EMAIL}
          </strong>
        </p>
        <p>
          Use subject starting with:{' '}
          <code
            style={{
              background: '#ffffff33',
              padding: '4px 8px',
              borderRadius: '6px',
            }}
          >
            {TEST_SUBJECT}
          </code>
        </p>
        <div>
          <button
            onClick={fetchEmails}
            style={{
              marginTop: 12,
              background: '#fff',
              border: 'none',
              borderRadius: '50%',
              width: '42px',
              height: '42px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'transform 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'rotate(90deg)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'rotate(0deg)')}
          >
            <RefreshCw color="#3BB273" size={20} />
          </button>
        </div>
      </header>

      {/* Main */}
      <main>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>⏳ Loading…</div>
        ) : emails.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '40px',
              background: '#fff',
              borderRadius: '12px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
            }}
          >
            No emails processed yet
          </div>
        ) : (
          emails.map((e) => <EmailCard key={e._id} email={e} />)
        )}
      </main>
    </div>
  );
}
