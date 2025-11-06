import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import StatusMessage from '../components/ui/StatusMessage.jsx';
import api from '../utils/api.js';

const parseCsvText = (text) => {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return { headers: [], rows: [] };
  }

  const cells = lines.map((line) => line.split(',').map((cell) => cell.trim()));
  const headers = cells.shift() ?? [];
  return { headers, rows: cells };
};

const normalizeResponse = (payload) => {
  if (!payload) return { headers: [], rows: [] };

  if (Array.isArray(payload?.rows)) {
    const rows = payload.rows;
    if (rows.length === 0) {
      return { headers: payload.headers ?? [], rows: [] };
    }
    if (Array.isArray(rows[0])) {
      return { headers: payload.headers ?? [], rows };
    }
    if (typeof rows[0] === 'object') {
      const headers = payload.headers ?? Object.keys(rows[0]);
      const tableRows = rows.map((row) => headers.map((key) => row[key]));
      return { headers, rows: tableRows };
    }
  }

  if (Array.isArray(payload)) {
    if (payload.length === 0) return { headers: [], rows: [] };
    if (Array.isArray(payload[0])) {
      const [headers, ...rows] = payload;
      return { headers, rows };
    }
    if (typeof payload[0] === 'object') {
      const headers = Object.keys(payload[0]);
      const rows = payload.map((row) => headers.map((key) => row[key]));
      return { headers, rows };
    }
  }

  if (typeof payload === 'string') {
    return parseCsvText(payload);
  }

  if (typeof payload.content === 'string') {
    return parseCsvText(payload.content);
  }

  if (typeof payload === 'object') {
    const headers = Object.keys(payload);
    const rows = [headers.map((key) => payload[key])];
    return { headers, rows };
  }

  return { headers: [], rows: [] };
};

const UploadDetail = () => {
  const navigate = useNavigate();
  const { uploadId } = useParams();
  const [rawData, setRawData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await api.get(`/uploads/${uploadId}/content`);
        setRawData(data);
      } catch (err) {
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          'Unable to load the CSV.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, [uploadId]);

  const uploadInfo = rawData?.upload ?? null;
  const table = useMemo(
    () => normalizeResponse(rawData?.rows ?? rawData),
    [rawData],
  );

  return (
    <div className="space-y-6">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate(-1)}
        className="w-fit px-0 text-sm font-semibold text-indigo-600 hover:text-indigo-500"
      >
        ← Back to uploads
      </Button>

      <Card padding="p-8">
        <div className="space-y-4">
          <div>
            <p className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-600">
              CSV preview
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
              {uploadInfo?.filename || `Upload #${uploadId}`}
            </h1>
            <p className="text-sm text-slate-500">
              Resize the table or export directly from the backend to dig deeper into the data.
            </p>
          </div>

          {uploadInfo && (
            <dl className="grid grid-cols-1 gap-4 text-xs uppercase tracking-wide text-slate-400 sm:grid-cols-3">
              <div>
                <dt className="font-semibold text-slate-500">Upload ID</dt>
                <dd className="mt-1 text-slate-600">{uploadInfo.id}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-500">Uploaded</dt>
                <dd className="mt-1 text-slate-600">
                  {uploadInfo.uploaded_at
                    ? new Date(uploadInfo.uploaded_at).toLocaleString()
                    : 'Unknown'}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-500">Rows detected</dt>
                <dd className="mt-1 text-slate-600">{table.rows.length}</dd>
              </div>
            </dl>
          )}
        </div>

        <div className="mt-6 space-y-4">
          {loading && <StatusMessage tone="neutral">Fetching CSV data…</StatusMessage>}

          {error && (
            <StatusMessage tone="danger" title="Unable to load the CSV">
              {error}
            </StatusMessage>
          )}

          {!loading && !error && (
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="max-h-[70vh] overflow-auto">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                  <thead className="sticky top-0 bg-slate-50/95 backdrop-blur">
                    <tr>
                      {table.headers.length === 0 ? (
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Value
                        </th>
                      ) : (
                        table.headers.map((header, index) => (
                          <th
                            key={`${header}-${index}`}
                            scope="col"
                            className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                          >
                            {header}
                          </th>
                        ))
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {table.rows.length === 0 ? (
                      <tr>
                        <td className="px-4 py-6 text-center text-sm text-slate-400">
                          No rows available in this CSV.
                        </td>
                      </tr>
                    ) : (
                      table.rows.map((row, rowIndex) => (
                        <tr key={rowIndex} className="odd:bg-slate-50/50 hover:bg-indigo-50/40">
                          {Array.isArray(row) ? (
                            row.map((cell, cellIndex) => (
                              <td key={cellIndex} className="whitespace-nowrap px-4 py-2 text-slate-600">
                                {cell ?? ''}
                              </td>
                            ))
                          ) : (
                            <td className="px-4 py-2 text-slate-600">{row}</td>
                          )}
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default UploadDetail;
