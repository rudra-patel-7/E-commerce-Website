import { useState } from 'react';

import { changeAdminPassword } from '../data/admin';
import PasswordInput from './PasswordInput';

function AdminSettings({ user }) {

  const [form, setForm] = useState({ current: '', next: '', confirm: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.next !== form.confirm) {
      setError('The new passwords do not match.');
      return;
    }

    const result = changeAdminPassword(user.id, form.current, form.next);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setForm({ current: '', next: '', confirm: '' });
    setSuccess('Password changed successfully.');
  };

  return (
    <div className="seller-panel">

      <h4>Admin Account</h4>

      <label>Name</label>
      <input value={user.name} readOnly />

      <label>Email Address</label>
      <input value={user.email} readOnly />

      <hr className="my-4" />

      <h4>Change Password</h4>

      <form onSubmit={handleSubmit} className="admin-password-form">

        <label>Current Password</label>
        <PasswordInput
          name="current"
          value={form.current}
          onChange={handleChange}
          required
          autoComplete="current-password"
        />

        <label>New Password (at least 8 characters)</label>
        <PasswordInput
          name="next"
          value={form.next}
          onChange={handleChange}
          minLength={8}
          required
          autoComplete="new-password"
        />

        <label>Confirm New Password</label>
        <PasswordInput
          name="confirm"
          value={form.confirm}
          onChange={handleChange}
          minLength={8}
          required
          autoComplete="new-password"
        />

        {error && <p className="auth-error mt-3 mb-0">{error}</p>}
        {success && <p className="orders-message mt-3 mb-0">{success}</p>}

        <button type="submit" className="seller-add-btn mt-3">
          Update Password
        </button>

      </form>

    </div>
  );
}

export default AdminSettings;