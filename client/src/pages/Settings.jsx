import { useEffect, useState } from 'react';
import { Eye, EyeOff, Laptop, Lock, Moon, Sun } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Toast from '../components/Toast';
import useTitle from '../hooks/useTitle';

// password box with a button to show or hide the text
function PasswordField({ id, label, value, onChange, autoComplete, error }) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <div className="input-icon">
        <Lock size={18} />
        <input
          id={id}
          type={show ? 'text' : 'password'}
          autoComplete={autoComplete}
          className={error ? 'invalid' : ''}
          value={value}
          onChange={onChange}
        />
        <button
          type="button"
          className="show-password"
          onClick={() => setShow(!show)}
          aria-label={show ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

// rough strength of a password from 0 to 4
const getStrength = password => {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
};

const strengthText = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];

const themes = [
  { value: 'light', label: 'Light', icon: <Sun size={16} /> },
  { value: 'dark', label: 'Dark', icon: <Moon size={16} /> },
  { value: 'system', label: 'System', icon: <Laptop size={16} /> }
];

const emptyPasswords = { current: '', next: '', confirm: '' };

function Settings() {
  useTitle('Settings');
  const { admin, updateAdmin } = useAuth();
  const { theme, setTheme } = useTheme();
  const [message, setMessage] = useState('');

  const [name, setName] = useState(admin.name);
  const [nameError, setNameError] = useState('');
  const [savingName, setSavingName] = useState(false);

  const [passwords, setPasswords] = useState(emptyPasswords);
  const [passwordErrors, setPasswordErrors] = useState({});
  const [savingPassword, setSavingPassword] = useState(false);

  // hide the message after 3 seconds
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  const saveName = async e => {
    e.preventDefault();
    const value = name.trim();
    if (value.length < 3) {
      setNameError('Name must be at least 3 characters');
      return;
    }

    setNameError('');
    setSavingName(true);
    try {
      const res = await api.put('/auth/me', { name: value });
      updateAdmin({ name: res.data.name });
      setName(res.data.name);
      setMessage('Name updated');
    } catch (err) {
      setNameError(err.response?.data?.message || 'Could not update the name');
    } finally {
      setSavingName(false);
    }
  };

  const changePassword = async e => {
    e.preventDefault();

    const errors = {};
    if (!passwords.current) errors.current = 'Enter your current password';
    if (passwords.next.length < 6) errors.next = 'New password must be at least 6 characters';
    else if (passwords.next === passwords.current) errors.next = 'New password must be different from the current one';
    if (passwords.confirm !== passwords.next) errors.confirm = 'Passwords do not match';
    setPasswordErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSavingPassword(true);
    try {
      await api.put('/auth/password', { currentPassword: passwords.current, newPassword: passwords.next });
      setPasswords(emptyPasswords);
      setMessage('Password changed');
    } catch (err) {
      const text = err.response?.data?.message || 'Could not change the password';
      // a wrong current password is shown under that box
      setPasswordErrors(text.includes('not correct') ? { current: text } : { next: text });
    } finally {
      setSavingPassword(false);
    }
  };

  const handlePassword = key => e => {
    setPasswords({ ...passwords, [key]: e.target.value });
    if (passwordErrors[key]) setPasswordErrors({ ...passwordErrors, [key]: '' });
  };

  const strength = getStrength(passwords.next);

  return (
    <div className="settings-page">
      <div className="page-header">
        <div>
          <h2>Settings</h2>
          <p className="muted page-sub">Your account and how the app looks</p>
        </div>
      </div>

      <section className="card settings-section">
        <div className="settings-head">
          <h3>Profile</h3>
          <p>The name shown in the top bar and on the dashboard.</p>
        </div>

        <form onSubmit={saveName} noValidate>
          <div className="account-row">
            <span className="profile-avatar big">{admin.name.charAt(0).toUpperCase()}</span>
            <div>
              <strong>{admin.name}</strong>
              <small>{admin.email}</small>
            </div>
          </div>

          <label htmlFor="admin-name">Display name</label>
          <input
            id="admin-name"
            className={nameError ? 'invalid' : ''}
            value={name}
            onChange={e => {
              setName(e.target.value);
              setNameError('');
            }}
          />
          {nameError && <p className="field-error">{nameError}</p>}

          <label htmlFor="admin-email">Email</label>
          <input id="admin-email" value={admin.email} disabled />
          <p className="help-text">The login email cannot be changed.</p>

          <div className="settings-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={savingName || name.trim() === admin.name}
            >
              {savingName ? 'Saving...' : 'Save name'}
            </button>
          </div>
        </form>
      </section>

      <section className="card settings-section">
        <div className="settings-head">
          <h3>Password</h3>
          <p>Use at least 6 characters. Longer passwords with numbers and symbols are safer.</p>
        </div>

        <form onSubmit={changePassword} noValidate>
          <PasswordField
            id="current-password"
            label="Current password"
            autoComplete="current-password"
            value={passwords.current}
            onChange={handlePassword('current')}
            error={passwordErrors.current}
          />
          <PasswordField
            id="new-password"
            label="New password"
            autoComplete="new-password"
            value={passwords.next}
            onChange={handlePassword('next')}
            error={passwordErrors.next}
          />
          {passwords.next && (
            <div className="strength" data-level={strength}>
              <span className="strength-bar">
                <span style={{ width: `${Math.max(strength, 1) * 25}%` }}></span>
              </span>
              <span className="strength-text">{strengthText[strength]}</span>
            </div>
          )}
          <PasswordField
            id="confirm-password"
            label="Confirm new password"
            autoComplete="new-password"
            value={passwords.confirm}
            onChange={handlePassword('confirm')}
            error={passwordErrors.confirm}
          />

          <div className="settings-actions">
            <button type="submit" className="btn btn-primary" disabled={savingPassword}>
              {savingPassword ? 'Changing...' : 'Change password'}
            </button>
          </div>
        </form>
      </section>

      <section className="card settings-section">
        <div className="settings-head">
          <h3>Appearance</h3>
          <p>Pick light or dark mode, or follow the setting of your computer.</p>
        </div>

        <div className="theme-options" role="radiogroup" aria-label="Theme">
          {themes.map(t => (
            <label key={t.value} className={theme === t.value ? 'theme-option active' : 'theme-option'}>
              <input
                type="radio"
                name="theme"
                value={t.value}
                checked={theme === t.value}
                onChange={() => setTheme(t.value)}
              />
              <span className={`theme-preview ${t.value}`} aria-hidden="true">
                <i></i>
                <b></b>
                <b></b>
                <b></b>
              </span>
              <span className="theme-name">
                {t.icon} {t.label}
              </span>
            </label>
          ))}
        </div>
      </section>

      <Toast message={message} />
    </div>
  );
}

export default Settings;
