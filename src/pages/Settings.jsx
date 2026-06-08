import { useState, useEffect } from 'react';
import storage from '../utils/storage';

export default function Settings() {
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [saved, setSaved] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setEmail(storage.getUserEmail());
    setWhatsapp(storage.getUserWhatsApp());
  }, []);

  const validate = () => {
    const errs = {};
    if (!email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email';
    if (!whatsapp.trim()) errs.whatsapp = 'WhatsApp number is required';
    else if (!/^\+?[\d\s-]{7,15}$/.test(whatsapp)) errs.whatsapp = 'Enter a valid phone number';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!validate()) return;
    storage.setUserEmail(email.trim());
    storage.setUserWhatsApp(whatsapp.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 text-sm mt-1">Manage your account and notification preferences.</p>
      </div>

      <div className="bg-card border border-card-border rounded-2xl p-6 shadow-2xl">
        <h2 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
          <svg className="w-5 h-5 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
          </svg>
          Account Information
        </h2>

        <form onSubmit={handleSave} className="space-y-5" id="settings-form">
          {/* Email */}
          <div>
            <label htmlFor="settings-email" className="block text-sm font-medium text-gray-300 mb-1.5">
              Email Address
            </label>
            <input
              id="settings-email"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: '' })); }}
              placeholder="you@example.com"
              className={`input-field ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* WhatsApp */}
          <div>
            <label htmlFor="settings-whatsapp" className="block text-sm font-medium text-gray-300 mb-1.5">
              WhatsApp Number
            </label>
            <input
              id="settings-whatsapp"
              type="tel"
              value={whatsapp}
              onChange={(e) => { setWhatsapp(e.target.value); if (errors.whatsapp) setErrors((p) => ({ ...p, whatsapp: '' })); }}
              placeholder="+91 98765 43210"
              className={`input-field ${errors.whatsapp ? 'border-red-500 focus:ring-red-500' : ''}`}
            />
            {errors.whatsapp && <p className="text-red-400 text-xs mt-1">{errors.whatsapp}</p>}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button type="submit" className="btn-primary" id="settings-save">
              Save Changes
            </button>
            {saved && (
              <span className="text-emerald-400 text-sm font-medium flex items-center gap-1 animate-fade-in">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                Saved successfully
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Logout */}
      <div className="bg-card border border-card-border rounded-2xl p-6 mt-6">
        <h2 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
          <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15" />
          </svg>
          Logout
        </h2>
        <p className="text-gray-400 text-sm mb-4">Sign out of your account. Your tasks will be preserved.</p>
        <button
          onClick={() => {
            storage.setSetupComplete(false);
            window.location.href = '/setup';
          }}
          className="btn-secondary text-sm flex items-center gap-2"
          id="settings-logout"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15" />
          </svg>
          Log Out
        </button>
      </div>

      {/* Danger zone */}
      <div className="bg-card border border-red-500/20 rounded-2xl p-6 mt-6">
        <h2 className="text-lg font-semibold text-white mb-2">Danger Zone</h2>
        <p className="text-gray-400 text-sm mb-4">Clear all local data including tasks and account information.</p>
        <button
          onClick={() => {
            if (window.confirm('Are you sure? This will clear all your data.')) {
              localStorage.clear();
              window.location.href = '/setup';
            }
          }}
          className="btn-danger text-sm"
          id="settings-clear-data"
        >
          Clear All Data
        </button>
      </div>
    </div>
  );
}
