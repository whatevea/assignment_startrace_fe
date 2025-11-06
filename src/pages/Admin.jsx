import { useEffect, useRef, useState } from 'react';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import StatusMessage from '../components/ui/StatusMessage.jsx';
import api from '../utils/api.js';

const Admin = () => {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState({ loading: false, message: null, error: null });
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    setSelectedFile(file ?? null);
    setUploadStatus({ loading: false, message: null, error: null });
  };

  const fetchUsers = async () => {
    setUsersLoading(true);
    setUsersError(null);
    try {
      const { data } = await api.get('/admin/users');
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      const message =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Unable to load users.';
      setUsersError(message);
    } finally {
      setUsersLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const resetForm = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!selectedFile) {
      setUploadStatus({
        loading: false,
        message: null,
        error: 'Pick a CSV file before uploading.',
      });
      return;
    }

    setUploadStatus({ loading: true, message: null, error: null });
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const { data } = await api.post('/admin/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setUploadStatus({
        loading: false,
        message: `${data?.filename || selectedFile.name} uploaded successfully.`,
        error: null,
      });
      resetForm();
    } catch (err) {
      const message =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Upload failed.';
      setUploadStatus({ loading: false, message: null, error: message });
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user? This action cannot be undone.')) {
      return;
    }
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch (err) {
      const message =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Unable to delete the user.';
      alert(message);
    }
  };

  return (
    <div className="space-y-10">
      <Card>
        <SectionHeader
          title="Upload CSV"
          subtitle="Drop a CSV file to share it with clients. Duplicate filenames are versioned automatically."
        />
        <form className="mt-6 space-y-4" onSubmit={handleUpload}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="flex h-12 w-full cursor-pointer items-center justify-between rounded-xl border border-dashed border-indigo-200 bg-indigo-50/40 px-4 text-sm text-indigo-600 transition hover:border-indigo-300 hover:bg-indigo-50 sm:max-w-lg">
              <span className="font-semibold">Choose CSV</span>
              <span className="rounded-full bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-500 shadow-sm">
                Browse files
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,text/csv"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            <Button type="submit" disabled={uploadStatus.loading} className="w-full sm:w-auto">
              {uploadStatus.loading ? 'Uploading…' : 'Upload CSV'}
            </Button>
          </div>

          {selectedFile && (
            <StatusMessage tone="info" title="Ready to upload">
              {selectedFile.name}
            </StatusMessage>
          )}

          {uploadStatus.error && (
            <StatusMessage tone="danger" title="Upload failed">
              {uploadStatus.error}
            </StatusMessage>
          )}
          {uploadStatus.message && (
            <StatusMessage tone="success" title="Upload complete">
              {uploadStatus.message}
            </StatusMessage>
          )}
        </form>
      </Card>

      <Card>
        <SectionHeader
          title="Manage users"
          subtitle="Remove access for inactive accounts or refresh to sync with the latest data."
          action={
            <Button variant="secondary" size="sm" onClick={fetchUsers} disabled={usersLoading}>
              {usersLoading ? 'Refreshing…' : 'Refresh list'}
            </Button>
          }
        />

        <div className="mt-6 space-y-4">
          {usersLoading && <StatusMessage tone="neutral">Loading users…</StatusMessage>}

          {usersError && (
            <StatusMessage tone="danger" title="Unable to load users">
              {usersError}
            </StatusMessage>
          )}

          {!usersLoading && !usersError && (
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Created</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-sm text-slate-400">
                        No other users found.
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user.id} className="transition hover:bg-indigo-50/40">
                        <td className="px-4 py-3 font-medium text-slate-700">
                          {user.full_name || 'N/A'}
                        </td>
                        <td className="px-4 py-3 text-slate-500">{user.email}</td>
                        <td className="px-4 py-3 capitalize text-slate-500">{user.role}</td>
                        <td className="px-4 py-3 text-slate-400">
                          {user.created_at
                            ? new Date(user.created_at).toLocaleString()
                            : 'Unknown'}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default Admin;
