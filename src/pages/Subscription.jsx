import { useEffect, useState } from 'react';
import './subscription.css';

/* Edit plans here: names, prices and features all come from this list. */
const PLANS = [
  {
    id: 'essential',
    icon: '🌱',
    name: 'Neuromind Essential',
    tagline: 'Discover your sound.',
    price: '$0',
    period: 'forever',
    purpose: 'Experience the basics of Neuromind without paying.',
    intro: 'Includes:',
    features: [
      'Basic Sound Studio',
      '3 to 5 ambient sounds (rain, ocean, white noise and more)',
      'Limited binaural beat selections',
      'Basic Relaxation Library',
      'Introductory Wellness Insights',
      'Basic sleep timer',
      'Standard sound customization',
    ],
    cta: 'Start for free',
  },
  {
    id: 'plus',
    icon: '🌿',
    name: 'Neuromind Plus',
    tagline: 'Personalize your experience.',
    price: '$4.99',
    period: 'per month',
    purpose: 'A complete, personalized experience for regular listeners.',
    intro: 'Everything in Essential, plus:',
    features: [
      'Unlimited ambient sound combinations',
      'Full binaural beat library',
      'All Solfeggio frequency selections',
      'Complete Relaxation Library',
      'Guided meditation sessions',
      'Advanced sound customization',
      'Customizable sleep timers',
      'Personalized sound playlists',
      'Save favorite sound combinations',
      'Expanded Wellness Insights',
      'More sleep and relaxation recommendations',
    ],
    cta: 'Choose Plus',
    popular: true,
  },
  {
    id: 'premium',
    icon: '🌳',
    name: 'Neuromind Premium',
    tagline: 'Experience everything Neuromind offers.',
    price: '$39.99',
    period: 'per year',
    purpose: 'The complete experience at a discounted annual price.',
    intro: 'Everything in Plus, plus:',
    features: [
      'Exclusive premium sound collections',
      'Advanced personalized sound sessions',
      'Customizable sound routines',
      'Extended meditation library',
      'Personalized wellness progress dashboard',
      'Advanced listening history',
      'Exclusive relaxation programs',
      'Early access to new Sound Studio features',
      'Priority access to new content',
    ],
    cta: 'Choose Premium',
    save: 'Save about 33% vs. paying monthly',
  },
];

const COMPARE = [
  ['Ambient sounds', 'Limited', 'Unlimited', 'Unlimited'],
  ['Binaural beats', 'Limited', 'Full library', 'Full library'],
  ['Solfeggio frequencies', 'No', 'Yes', 'Yes'],
  ['Sound customization', 'Basic', 'Advanced', 'Advanced'],
  ['Relaxation Library', 'Limited', 'Full access', 'Full access'],
  ['Guided meditation', 'Limited', 'Full access', 'Extended library'],
  ['Sleep timer', 'Basic', 'Customizable', 'Customizable'],
  ['Personalized playlists', 'No', 'Yes', 'Yes'],
  ['Custom sound routines', 'No', 'Yes', 'Yes'],
  ['Listening history', 'No', 'Yes', 'Advanced'],
  ['Wellness dashboard', 'Basic', 'Expanded', 'Advanced'],
  ['Exclusive sound collections', 'No', 'No', 'Yes'],
  ['Wellness education', 'Yes', 'Yes', 'Yes'],
];

const HIGHLIGHTS = [
  {
    title: 'Personalized Sleep Sessions',
    plan: 'Premium',
    text: 'Pick what helps you unwind (rain, ocean waves, white noise, ambient music, binaural beats) and Neuromind builds a listening session around your choices.',
  },
  {
    title: 'Sound Combination Builder',
    plan: 'Plus and Premium',
    text: 'Mix sounds at your own levels, for example 40% rain, 30% ambient music, 20% ocean waves and 10% white noise, then save the mix to come back to.',
  },
  {
    title: 'Wellness Progress Dashboard',
    plan: 'Premium',
    text: 'See your listening history, most-used sound categories, favorite playlists, listening time and your own relaxation goals in one place.',
  },
];

const STORAGE_KEY = 'neuromind-plan';

function Cell({ value }) {
  if (value === 'Yes') return <span className="sub-yes" aria-label="Included">✓</span>;
  if (value === 'No') return <span className="sub-no" aria-label="Not included">–</span>;
  return <span>{value}</span>;
}

function Subscription() {
  const [current, setCurrent] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [picked, setPicked] = useState(null); // plan shown in the sign-up window
  const [form, setForm] = useState({ name: '', email: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!picked) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeModal();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [picked]);

  function openModal(plan) {
    setPicked(plan);
    setDone(false);
    setError('');
  }

  function closeModal() {
    setPicked(null);
    setDone(false);
    setError('');
  }

  function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) return setError('Please enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Please enter a valid email address.');
    try {
      localStorage.setItem(STORAGE_KEY, picked.id);
    } catch {
      /* storage blocked, the demo still works for this visit */
    }
    setCurrent(picked.id);
    setDone(true);
  }

  const currentPlan = PLANS.find((p) => p.id === current);

  return (
    <section className="sub-wrap">
      <h1 className="sub-title">Choose your Neuromind plan</h1>
      <p className="sub-subtitle">
        Start free and upgrade when you want more sounds, more personalization and deeper insights.
        Essential wellness information stays free for everyone.
      </p>

      {currentPlan && (
        <div className="sub-current" role="status">
          You're on <strong>{currentPlan.name}</strong>.
        </div>
      )}

      <div className="sub-plans">
        {PLANS.map((p) => (
          <article key={p.id} className={`sub-card ${p.popular ? 'is-popular' : ''} ${current === p.id ? 'is-current' : ''}`}>
            {p.popular && <span className="sub-ribbon">Most popular</span>}
            <div className="sub-icon" aria-hidden="true">{p.icon}</div>
            <h2>{p.name}</h2>
            <p className="sub-tagline">{p.tagline}</p>
            <div className="sub-price">
              <b>{p.price}</b>
              <span>{p.period}</span>
            </div>
            {p.save && <p className="sub-save">{p.save}</p>}
            <p className="sub-purpose">{p.purpose}</p>
            <p className="sub-intro">{p.intro}</p>
            <ul className="sub-features">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <button
              className={`sub-btn ${p.popular ? '' : 'ghost'}`}
              onClick={() => openModal(p)}
              disabled={current === p.id}
            >
              {current === p.id ? 'Your current plan' : p.cta}
            </button>
          </article>
        ))}
      </div>

      <div className="sub-section">
        <p className="sub-eyebrow">Why upgrade</p>
        <h2>Features that make Neuromind yours</h2>
        <div className="sub-highlights">
          {HIGHLIGHTS.map((h) => (
            <div key={h.title} className="sub-hcard">
              <span className="sub-chip">{h.plan}</span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="sub-section">
        <p className="sub-eyebrow">Compare plans</p>
        <h2>What's in each plan</h2>
        <div className="sub-table-wrap">
          <table className="sub-table">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Essential</th>
                <th scope="col" className="is-popular">Plus</th>
                <th scope="col">Premium</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([feature, ...vals]) => (
                <tr key={feature}>
                  <th scope="row">{feature}</th>
                  {vals.map((v, i) => (
                    <td key={i} className={i === 1 ? 'is-popular' : ''}><Cell value={v} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="sub-callout">
        <strong>Relaxation and sleep support, not treatment.</strong> Neuromind's features are tools
        for relaxing and winding down. They are not medical treatments and are not guaranteed to
        change brain activity. For ongoing stress, sleep or health problems, talk with a healthcare
        professional.
      </div>

      {picked && (
        <div className="sub-overlay" onClick={closeModal}>
          <div
            className="sub-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sub-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="sub-close" onClick={closeModal} aria-label="Close">×</button>
            {done ? (
              <div className="sub-done">
                <div className="sub-icon" aria-hidden="true">{picked.icon}</div>
                <h2 id="sub-modal-title">Welcome to {picked.name}!</h2>
                <p>Thanks, {form.name.trim()}. Your plan is active on this device.</p>
                <button className="sub-btn" onClick={closeModal}>Start listening</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h2 id="sub-modal-title">{picked.name}</h2>
                <p className="sub-modal-price">
                  <b>{picked.price}</b> {picked.period}
                </p>
                <label className="sub-field">
                  <span>Name</span>
                  <input
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    autoComplete="name"
                  />
                </label>
                <label className="sub-field">
                  <span>Email</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    autoComplete="email"
                  />
                </label>
                {error && <p className="sub-error" role="alert">{error}</p>}
                <button className="sub-btn" type="submit">
                  {picked.id === 'essential' ? 'Create free account' : 'Start subscription'}
                </button>
                <p className="sub-demo">
                  Demo only: no payment is taken and nothing is sent anywhere. Your plan is saved in
                  this browser.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Subscription;
