import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import './theme.css';

// Shared app state: account, plan, dark mode and notifications.
// Everything is a demo and is saved only in this browser (localStorage).

const AppContext = createContext(null);
const KEY = 'neuromind-app';
const PLAN_KEY = 'neuromind-plan';

export const PLAN_NAMES = {
  essential: 'Neuromind Essential',
  plus: 'Neuromind Plus',
  premium: 'Neuromind Premium',
};

export const NOTIFY_TYPES = [
  { id: 'account', label: 'Account updates', text: 'Sign-ups, sign-outs and profile changes.' },
  { id: 'plan', label: 'Plan updates', text: 'When you choose or change a subscription plan.' },
  { id: 'messages', label: 'Messages', text: 'Confirmations when you use the contact form.' },
  { id: 'tips', label: 'Tips and reminders', text: 'Short tips for relaxing and sleeping better.' },
];

const DEFAULTS = {
  theme: 'light',
  account: null,
  popups: true,
  notifyPrefs: { account: true, plan: true, messages: true, tips: true },
  notifications: [],
};

let counter = 0;
const newId = () => `${Date.now()}-${counter++}`;

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    return { ...DEFAULTS, ...data, notifyPrefs: { ...DEFAULTS.notifyPrefs, ...(data.notifyPrefs || {}) } };
  } catch {
    return null;
  }
}

function loadPlan() {
  try {
    return localStorage.getItem(PLAN_KEY) || 'essential';
  } catch {
    return 'essential';
  }
}

function firstVisitState() {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  return {
    ...DEFAULTS,
    theme: prefersDark ? 'dark' : 'light',
    notifications: [
      {
        id: newId(),
        type: 'tips',
        title: 'Welcome to Neuromind',
        text: 'Try a quick start in Sound Studio, or learn how sound affects the brain in Wellness Insights.',
        time: Date.now(),
        read: false,
      },
    ],
  };
}

export function AppProvider({ children }) {
  const [state, setState] = useState(() => loadState() || firstVisitState());
  const [plan, setPlan] = useState(loadPlan);
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});
  const stateRef = useRef(state);
  stateRef.current = state;

  // Save settings, and apply the theme to the whole page
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage blocked: settings last for this visit only */
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), []);

  const dismissToast = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
    clearTimeout(timers.current[id]);
    delete timers.current[id];
  }, []);

  // Add a notification to the bell, and show a pop-up if pop-ups are on
  const notify = useCallback(
    (type, title, text = '') => {
      const s = stateRef.current;
      if (!s.notifyPrefs[type]) return;
      const item = { id: newId(), type, title, text, time: Date.now(), read: false };
      setState((prev) => ({ ...prev, notifications: [item, ...prev.notifications].slice(0, 30) }));
      if (s.popups) {
        setToasts((t) => [...t, item].slice(-3));
        timers.current[item.id] = setTimeout(() => dismissToast(item.id), 4500);
      }
    },
    [dismissToast]
  );

  const value = useMemo(() => {
    const set = (patch) => setState((prev) => ({ ...prev, ...patch }));
    return {
      ...state,
      plan,
      notify,

      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set({ theme: stateRef.current.theme === 'dark' ? 'light' : 'dark' }),

      signUp: (account) => {
        set({ account: { ...account, joined: Date.now() } });
        notify('account', `Welcome, ${account.name.split(' ')[0]}!`, 'Your Neuromind account is ready on this device.');
      },
      updateAccount: (fields) => {
        setState((prev) => ({ ...prev, account: { ...prev.account, ...fields } }));
        notify('account', 'Profile updated', 'Your name and email were saved.');
      },
      signOut: () => {
        set({ account: null });
        notify('account', 'Signed out', 'Your settings are still saved on this device.');
      },

      choosePlan: (id) => {
        setPlan(id);
        try {
          localStorage.setItem(PLAN_KEY, id);
        } catch {
          /* ignore */
        }
        notify(
          'plan',
          `You're on ${PLAN_NAMES[id]}`,
          id === 'essential' ? 'The free plan, forever.' : 'Demo plan: no payment was taken.'
        );
      },

      setPopups: (popups) => set({ popups }),
      setNotifyPref: (type, on) =>
        setState((prev) => ({ ...prev, notifyPrefs: { ...prev.notifyPrefs, [type]: on } })),
      markAllRead: () =>
        setState((prev) => ({ ...prev, notifications: prev.notifications.map((n) => ({ ...n, read: true })) })),
      clearNotifications: () => set({ notifications: [] }),

      resetAll: () => {
        try {
          localStorage.removeItem(KEY);
          localStorage.removeItem(PLAN_KEY);
        } catch {
          /* ignore */
        }
        setPlan('essential');
        setToasts([]);
        setState({ ...DEFAULTS });
      },
    };
  }, [state, plan, notify]);

  return (
    <AppContext.Provider value={value}>
      {children}
      <div className="nm-toasts" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="nm-toast" role="status">
            <div>
              <strong>{t.title}</strong>
              {t.text && <p>{t.text}</p>}
            </div>
            <button aria-label="Dismiss notification" onClick={() => dismissToast(t.id)}>
              ×
            </button>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
