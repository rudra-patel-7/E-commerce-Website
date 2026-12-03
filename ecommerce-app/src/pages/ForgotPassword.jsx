import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';

import PasswordInput from '../components/PasswordInput';
import { useAuth } from '../context/AuthContext';
import { MIN_PASSWORD_LENGTH, requestReset, resetPassword } from '../data/passwordReset';

// Two steps:
//   1. the person gives an email and gets a code
//   2. the person types the code and a new password
function ForgotPassword() {

  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [issued, setIssued] = useState(null);
  const [form, setForm] = useState({ code: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Already logged in: there is nothing to recover.
  if (user) {
    return (
      <Navigate
        to={user.role === 'admin' ? '/admin' : user.role === 'seller' ? '/seller/dashboard' : '/'}
        replace
      />
    );
  }

  const handleChange = (e) => {
    const value = e.target.name === 'code'
      ? e.target.value.replace(/\D/g, '')
      : e.target.value;

    setForm({ ...form, [e.target.name]: value });
  };

  const handleSendCode = (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    const result = requestReset(email);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setIssued(result);
    setStep('reset');
  };

  const handleResend = () => {
    setError('');

    const result = requestReset(email);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setIssued(result);
    setForm({ ...form, code: '' });
    setNotice('A new code was created. The old code no longer works.');
  };

  const handleReset = (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (form.password !== form.confirm) {
      setError('The two passwords do not match.');
      return;
    }

    const result = resetPassword({
      email,
      code: form.code,
      newPassword: form.password
    });

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate(result.role === 'seller' ? '/seller/login' : '/login', {
      replace: true,
      state: { message: 'Your password was changed. Please login with the new password.' }
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2>Forgot Password</h2>

        {step === 'email' && (
          <>
            <p>Enter the email of your account. We will give you a code to reset your password.</p>

            <form onSubmit={handleSendCode}>

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
                required
              />

              {error && <p className="auth-error">{error}</p>}

              <button type="submit">Get Reset Code</button>

            </form>
          </>
        )}

        {step === 'reset' && issued && (
          <>
            <p>
              Reset the password of <strong>{email.trim().toLowerCase()}</strong>.
            </p>

            {/* Demo only: with a backend this code is emailed and never shown. */}
            <div className="demo-code-box">
              <small>DEMO MODE · YOUR RESET CODE</small>
              <strong>{issued.code}</strong>
              <span>
                There is no email server yet, so the code is shown here. On the real
                site it will be emailed to you. It works for {issued.minutes} minutes.
              </span>
            </div>

            <form onSubmit={handleReset}>

              <label>Reset Code</label>
              <input
                name="code"
                inputMode="numeric"
                placeholder="6-digit code"
                value={form.code}
                onChange={handleChange}
                maxLength={6}
                autoComplete="one-time-code"
                required
              />

              <label>New Password</label>
              <PasswordInput
                name="password"
                placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
                value={form.password}
                onChange={handleChange}
                minLength={MIN_PASSWORD_LENGTH}
                autoComplete="new-password"
                required
              />

              <label>Confirm New Password</label>
              <PasswordInput
                name="confirm"
                placeholder="Type the new password again"
                value={form.confirm}
                onChange={handleChange}
                minLength={MIN_PASSWORD_LENGTH}
                autoComplete="new-password"
                required
              />

              {notice && <p className="orders-message">{notice}</p>}
              {error && <p className="auth-error">{error}</p>}

              <button type="submit">Change Password</button>

            </form>

            <p className="auth-footer">
              Did not get a working code?
              <button type="button" className="link-button" onClick={handleResend}>
                Create a new code
              </button>
            </p>
          </>
        )}

        <p className="auth-footer">
          <Link to="/login">← Back to login</Link>
        </p>

      </div>
    </div>
  );
}

export default ForgotPassword;