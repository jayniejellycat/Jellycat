import { useEffect, useMemo, useRef, useState } from 'react';
import './header.css';
import { useApp } from '../AppContext';
import AccountForm from './AccountForm';

// What the search bar can find. "page" must match a page name in App.tsx.
const SEARCH = [
  { title: 'Home', page: 'Home', desc: 'Calm. Focus. Reset.', keys: 'home start welcome main' },
  { title: 'Solutions', page: 'Solutions', desc: 'Tools for stress, focus and sleep.', keys: 'solutions tools stress focus sleep' },
  { title: 'Sound Studio', page: 'Sound Studio', desc: 'Mix ambient sounds and binaural beats.', keys: 'sound studio mixer audio play listen' },
  { title: 'Quick starts', page: 'Sound Studio', desc: 'Stress Relief, Mental Reset and Sleep mixes.', keys: 'quick start stress relief mental reset sleep mix preset' },
  { title: 'Ambient sounds', page: 'Sound Studio', desc: 'Rain, ocean waves, wind and noise colors.', keys: 'rain ocean waves wind brown pink white noise ambient layer' },
  { title: 'Binaural beats', page: 'Sound Studio', desc: 'Delta, theta, alpha and beta beats.', keys: 'binaural beat frequency hz delta theta alpha beta headphones' },
  { title: 'Sleep timer', page: 'Sound Studio', desc: 'Fade the sound out after a set time.', keys: 'sleep timer fade minutes' },
  { title: 'Relaxation Library', page: 'Relaxation Library', desc: 'Ready-made relaxation content.', keys: 'relaxation library sessions meditation guided' },
  { title: 'Wellness Insights', page: 'Wellness Insights', desc: 'Understand your brain.', keys: 'wellness insights brain learn education' },
  { title: 'Brainwave activity', page: 'Wellness Insights', desc: 'Delta, theta, alpha, beta and gamma waves.', keys: 'brainwave brain waves delta theta alpha beta gamma eeg' },
  { title: 'The science of stress', page: 'Wellness Insights', desc: 'How stress affects the brain and body.', keys: 'stress cortisol burnout anxiety' },
  { title: 'Sound and the brain', page: 'Wellness Insights', desc: 'How hearing works, from ear to cortex.', keys: 'hearing ear cochlea auditory sound brain' },
  { title: 'Sleep science', page: 'Wellness Insights', desc: 'Sleep stages and cycles.', keys: 'sleep cycle rem deep stages night' },
  { title: 'Personal listening insights', page: 'Wellness Insights', desc: 'Reflect on your routine.', keys: 'personal listening habits routine reflect' },
  { title: 'Science Behind', page: 'Science Behind', desc: 'The research behind Neuromind.', keys: 'science research evidence study neuroscience' },
  { title: 'Subscription plans', page: 'Subscription', desc: 'Essential, Plus and Premium.', keys: 'subscription plan pricing price premium plus essential free upgrade pay' },
  { title: 'Contact', page: 'Contact', desc: 'Send us a message.', keys: 'contact help support message feedback partnership' },
  { title: 'FAQ', page: 'Contact', desc: 'Frequently asked questions.', keys: 'faq questions help answers' },
  { title: 'Settings', page: 'Settings', desc: 'Account, appearance and notifications.', keys: 'settings preferences account profile' },
  { title: 'Dark mode', page: 'Settings', desc: 'Switch between light and dark.', keys: 'dark mode theme light night appearance' },
  { title: 'Notifications', page: 'Settings', desc: 'Choose which updates you get.', keys: 'notifications alerts bell popups' },
];

function timeAgo(t) {
  const s = Math.floor((Date.now() - t) / 1000);
  if (s < 60) return 'Just now';
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.floor(h / 24)} d ago`;
}

function Header({ onNavigate }) {
  const { account, notifications, markAllRead, clearNotifications } = useApp();
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [bellOpen, setBellOpen] = useState(false);
  const [newIds, setNewIds] = useState([]);
  const [signupOpen, setSignupOpen] = useState(false);
  const searchRef = useRef(null);
  const bellRef = useRef(null);

  const unread = notifications.filter((n) => !n.read).length;

  const results = useMemo(() => {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return [];
    return SEARCH.filter((item) => {
      const text = `${item.title} ${item.desc} ${item.keys}`.toLowerCase();
      return words.every((w) => text.includes(w));
    }).slice(0, 6);
  }, [query]);

  // Close the dropdowns when clicking anywhere else
  useEffect(() => {
    function onDown(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false);
      if (bellRef.current && !bellRef.current.contains(e.target)) setBellOpen(false);
    }
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  // Escape closes the sign-up window
  useEffect(() => {
    if (!signupOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setSignupOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [signupOpen]);

  function go(item) {
    onNavigate(item.page);
    setQuery('');
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function onSearchKey(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSearchOpen(true);
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === 'Escape') {
      setSearchOpen(false);
    }
  }

  function toggleBell() {
    const opening = !bellOpen;
    setBellOpen(opening);
    if (opening) {
      setNewIds(notifications.filter((n) => !n.read).map((n) => n.id));
      if (unread > 0) markAllRead();
    }
  }

  const showResults = searchOpen && query.trim() !== '';

  return (
    <header className="main-header">
      <div className="header-search" ref={searchRef}>
        <input
          type="search"
          placeholder="Search Neuromind..."
          aria-label="Search Neuromind"
          role="combobox"
          aria-expanded={showResults}
          aria-controls="header-search-results"
          aria-autocomplete="list"
          aria-activedescendant={showResults && results[active] ? `search-opt-${active}` : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setSearchOpen(true);
          }}
          onFocus={() => setSearchOpen(true)}
          onKeyDown={onSearchKey}
        />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>

        {showResults && (
          <div className="header-dropdown search-results" id="header-search-results" role="listbox">
            {results.length > 0 ? (
              results.map((r, i) => (
                <button
                  key={r.title}
                  id={`search-opt-${i}`}
                  role="option"
                  aria-selected={i === active}
                  className={`search-result ${i === active ? 'is-active' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r)}
                >
                  <span className="search-title">{r.title}</span>
                  <span className="search-meta">{r.page === r.title ? r.desc : `${r.page} · ${r.desc}`}</span>
                </button>
              ))
            ) : (
              <p className="header-empty">No results for "{query.trim()}". Try "sleep", "stress" or "plans".</p>
            )}
          </div>
        )}
      </div>

      <div className="header-right">
        <div className="header-bell-wrap" ref={bellRef}>
          <button
            className="header-bell"
            aria-label={unread > 0 ? `Notifications, ${unread} unread` : 'Notifications'}
            aria-expanded={bellOpen}
            onClick={toggleBell}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8zM10 20a2 2 0 0 0 4 0" />
            </svg>
            {unread > 0 && <span className="header-badge">{unread > 9 ? '9+' : unread}</span>}
          </button>

          {bellOpen && (
            <div className="header-dropdown bell-panel" role="dialog" aria-label="Notifications">
              <div className="bell-head">
                <strong>Notifications</strong>
                {notifications.length > 0 && (
                  <button className="bell-link" onClick={clearNotifications}>Clear all</button>
                )}
              </div>
              {notifications.length > 0 ? (
                <ul className="bell-list">
                  {notifications.map((n) => (
                    <li key={n.id} className={`bell-item ${newIds.includes(n.id) ? 'is-new' : ''}`}>
                      <strong>{n.title}</strong>
                      {n.text && <p>{n.text}</p>}
                      <span>{timeAgo(n.time)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="header-empty">You're all caught up.</p>
              )}
              <button
                className="bell-footer"
                onClick={() => {
                  setBellOpen(false);
                  onNavigate('Settings');
                }}
              >
                Notification settings
              </button>
            </div>
          )}
        </div>

        {account ? (
          <button className="header-account" onClick={() => onNavigate('Settings')} title="Account and settings">
            <span className="header-avatar" aria-hidden="true">{account.name.trim().charAt(0).toUpperCase()}</span>
            <span className="header-account-name">{account.name.trim().split(' ')[0]}</span>
          </button>
        ) : (
          <button className="header-signup" onClick={() => setSignupOpen(true)}>Sign Up</button>
        )}
      </div>

      {signupOpen && (
        <div className="nm-overlay" onClick={() => setSignupOpen(false)}>
          <div
            className="nm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="signup-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="nm-close" aria-label="Close" onClick={() => setSignupOpen(false)}>×</button>
            <h2 id="signup-title">Create your account</h2>
            <p className="nm-modal-sub">Save your settings and plan on this device.</p>
            <AccountForm submitLabel="Create account" onDone={() => setSignupOpen(false)} />
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
