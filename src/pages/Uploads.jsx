import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import StatusMessage from '../components/ui/StatusMessage.jsx';
import api from '../utils/api.js';

const Uploads = () => {
  const navigate = useNavigate();
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUploads = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get('/uploads');
      setUploads(Array.isArray(data) ? data : []);
    } catch (err) {
      const message =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Could not fetch uploads.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUploads();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="CSV uploads"
        subtitle="Browse and review the CSV files shared by the admin team."
        action={
          <Button variant="secondary" size="sm" onClick={loadUploads} disabled={loading}>
            {loading ? 'Refreshing…' : 'Refresh'}
          </Button>
        }
      />

      {loading && <StatusMessage tone="neutral">Loading uploads…</StatusMessage>}

      {error && (
        <StatusMessage tone="danger" title="Unable to load uploads">
          {error}
        </StatusMessage>
      )}

      {!loading && !error && uploads.length === 0 && (
        <StatusMessage tone="info" title="No uploads yet">
          Once an admin shares a CSV, it will appear here immediately.
        </StatusMessage>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {uploads.map((upload) => (
          <Card
            key={upload.id}
            as="button"
            type="button"
            onClick={() => navigate(`/uploads/${upload.id}`)}
            className="group flex flex-col gap-3 text-left transition hover:-translate-y-0.5"
            padding="p-5"
          >
            <span className="flex items-center justify-between text-base font-semibold text-slate-800">
              {upload.filename}
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-indigo-600">
                CSV
              </span>
            </span>
            <span className="text-xs uppercase tracking-wide text-slate-400">
              {new Date(upload.uploaded_at || upload.created_at || Date.now()).toLocaleString()}
            </span>
            {upload.description ? (
              <span className="text-sm text-slate-500">{upload.description}</span>
            ) : (
              <span className="text-sm text-slate-400">
                No description provided for this upload.
              </span>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Uploads;
