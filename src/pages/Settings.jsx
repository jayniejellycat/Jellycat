import { useState } from 'react';
import './settings.css';
import { useApp, NOTIFY_TYPES, PLAN_NAMES } from '../AppContext';
import AccountForm from '../components/AccountForm';

const TIPS = [
  'Keep the volume low. Calming sound works best when it is quiet.',
  'Binaural beats need stereo headphones to work.',
  'Try five minutes of slow breathing with ocean waves between tasks.',
  'Going to bed at the same time each night helps protect your sleep.',
  'Use the sleep timer so the sound fades out after you fall asleep.',
];

function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`set-switch ${checked ? 'is-on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  );
}

function Settings({ onNavigate }) {
  const {
    account, plan, theme, setTheme, popups, setPopups, notifyPrefs, setNotifyPref,
    notify, signOut, clearNotifications, notifications, resetAll,
  } = useApp();
  const [editing, setEditing] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  function sendTip() {
    const tip = TIPS[Math.floor(Math.random() * TIPS.length)];
    notify('tips', 'Neuromind tip', tip);
  }

  return (
    <section className="set-wrap">
      <p className="eyebrow">Your space</p>
      <h1 className="page-title">Settings</h1>
      <p className="page-subtitle">Manage your account, how Neuromind looks, and which updates you get.</p>

      {/* Account */}
      <div className="set-card">
        <h2>Account</h2>
        {!account ? (
          <>
            <p className="set-muted">You're browsing as a guest. Create a free account to keep your name and plan on this device.</p>
            <div className="set-form"><AccountForm submitLabel="Create account" /></div>
          </>
        ) : editing ? (
          <div className="set-form"><AccountForm submitLabel="Save changes" onDone={() => setEditing(false)} /></div>
        ) : (
          <div className="set-profile">
            <span className="set-avatar" aria-hidden="true">{account.name.trim().charAt(0).toUpperCase()}</span>
            <div>
              <strong>{account.name}</strong>
              <p className="set-muted">{account.email}</p>
              {account.joined && (
                <p className="set-muted">Member since {new Date(account.joined).toLocaleDateString()}</p>
              )}
            </div>
            <div className="set-actions">
              <button className="set-btn ghost" onClick={() => setEditing(true)}>Edit profile</button>
              <button className="set-btn ghost" onClick={signOut}>Sign out</button>
            </div>
          </div>
        )}

        <div className="set-row set-plan">
          <div>
            <strong>Current plan</strong>
            <p className="set-muted">{PLAN_NAMES[plan] || PLAN_NAMES.essential}</p>
          </div>
          <button className="set-btn" onClick={() => onNavigate('Subscription')}>Change plan</button>
        </div>
      </div>

      {/* Appearance */}
      <div className="set-card">
        <h2>Appearance</h2>
        <p className="set-muted">Dark mode is easier on the eyes at night. You can also use the moon button in the sidebar.</p>
        <div className="set-themes" role="radiogroup" aria-label="Theme">
          {['light', 'dark'].map((t) => (
            <button
              key={t}
              role="radio"
              aria-checked={theme === t}
              className={`set-theme ${theme === t ? 'is-selected' : ''}`}
              onClick={() => setTheme(t)}
            >
              <span className={`set-preview ${t}`} aria-hidden="true"><i /><i /><i /></span>
              {t === 'light' ? 'Light' : 'Dark'}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="set-card">
        <h2>Notifications</h2>
        <div className="set-row">
          <div>
            <strong>Pop-up notifications</strong>
            <p className="set-muted">Show a short message in the corner. Updates always stay in the bell.</p>
          </div>
          <Switch checked={popups} onChange={setPopups} label="Pop-up notifications" />
        </div>
        {NOTIFY_TYPES.map((t) => (
          <div className="set-row" key={t.id}>
            <div>
              <strong>{t.label}</strong>
              <p className="set-muted">{t.text}</p>
            </div>
            <Switch checked={notifyPrefs[t.id]} onChange={(on) => setNotifyPref(t.id, on)} label={t.label} />
          </div>
        ))}
        <button className="set-btn ghost set-tip" onClick={sendTip} disabled={!notifyPrefs.tips}>
          Send me a tip
        </button>
        {!notifyPrefs.tips && <p className="set-muted">Turn on Tips and reminders to try this.</p>}
      </div>

      {/* Data */}
      <div className="set-card">
        <h2>Your data</h2>
        <p className="set-muted">
          This is a demo. Your account, plan and settings are saved only in this browser, and nothing is sent anywhere.
        </p>
        <div className="set-actions">
          <button className="set-btn ghost" onClick={clearNotifications} disabled={notifications.length === 0}>
            Clear notifications
          </button>
          {confirmReset ? (
            <>
              <button
                className="set-btn danger"
                onClick={() => {
                  resetAll();
                  setConfirmReset(false);
                  setEditing(false);
                }}
              >
                Yes, reset everything
              </button>
              <button className="set-btn ghost" onClick={() => setConfirmReset(false)}>Cancel</button>
            </>
          ) : (
            <button className="set-btn ghost" onClick={() => setConfirmReset(true)}>Reset all data</button>
          )}
        </div>
      </div>
    </section>
  );
}

export default Settings;
