import { useState } from 'react';
import './contact.css';
import { useApp } from '../AppContext';

const REASONS = [
  'General Question',
  'Technical Support',
  'Feedback or Suggestions',
  'Account or Subscription Help',
  'Partnership Opportunities',
  'Other',
];

const EMPTY = { name: '', email: '', subject: '', reason: '', message: '' };
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 1000;

const icon = (children) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const WAYS = [
  {
    title: 'General inquiries',
    reason: 'General Question',
    text: 'Questions about Neuromind and its features.',
    icon: icon(<><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5h.01" /></>),
  },
  {
    title: 'Technical support',
    reason: 'Technical Support',
    text: 'Problems with audio playback, website navigation or functionality.',
    icon: icon(<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z" />),
  },
  {
    title: 'Feedback',
    reason: 'Feedback or Suggestions',
    text: 'Ideas and suggestions for improving the platform.',
    icon: icon(<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />),
  },
  {
    title: 'Partnerships',
    reason: 'Partnership Opportunities',
    text: 'Research and collaboration inquiries.',
    icon: icon(<><path d="M8 11l3-3 3 3 3-3 4 4-7 7-3-3" /><path d="M3 12l4-4 4 4-4 4z" /></>),
  },
];

const FAQS = [
  {
    q: 'How does Neuromind work?',
    a: 'Neuromind brings together calming sound tools and plain-language neuroscience. You can build your own sound mix in Sound Studio, pick ready-made content in the Relaxation Library, and learn how stress, sleep and sound affect the brain in Wellness Insights. It is a relaxation and sleep-support tool, not a medical treatment.',
  },
  {
    q: 'Do I need an account to use the Sound Studio?',
    a: 'No. You can open Sound Studio and start listening right away in your browser. The free Essential plan includes basic Sound Studio, and the Plus and Premium plans add more sounds, beats and customization.',
  },
  {
    q: "What's the difference between Sound Studio and the Relaxation Library?",
    a: 'Sound Studio is where you create: layer sounds like rain and ocean waves, add a binaural beat, set each volume and use the sleep timer. The Relaxation Library is where you browse: choose from ready-made relaxation content when you would rather press play than build a mix.',
  },
  {
    q: 'How do I manage my subscription?',
    a: 'Open the Subscription page from the sidebar to see the three plans and switch between them. In this version of Neuromind, plans are a demo: no payment is taken, and your chosen plan is saved in your browser.',
  },
  {
    q: 'How can I report a technical issue?',
    a: 'Use the form on this page and choose Technical Support. Tell us which page you were on, what happened, and which browser and device you use. For sound problems, check that your volume is up and the tab is not muted. Browsers only allow sound after you click or tap something on the page.',
  },
];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your full name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address, like name@example.com.';
  }
  if (!values.subject.trim()) errors.subject = 'Please add a short subject.';
  if (!values.reason) errors.reason = 'Please choose a reason for contacting us.';
  if (!values.message.trim()) errors.message = 'Please write your message.';
  else if (values.message.trim().length < MESSAGE_MIN) {
    errors.message = `Please write at least ${MESSAGE_MIN} characters so we understand how to help.`;
  }
  return errors;
}

function Contact() {
  const { account, notify } = useApp();
  // If you are signed in, your name and email are filled in for you
  const blank = () => ({ ...EMPTY, name: account ? account.name : '', email: account ? account.email : '' });
  const [values, setValues] = useState(blank);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [sentTo, setSentTo] = useState(''); // first name shown in the confirmation
  const [openFaq, setOpenFaq] = useState(0);

  function update(field, value) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validate(next));
  }

  function blur(field) {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  }

  // Tapping a card fills in the reason, then moves you to the Subject field
  function pickReason(reason) {
    setSentTo('');
    setValues((v) => ({ ...v, reason }));
    setErrors((er) => {
      const next = { ...er };
      delete next.reason;
      return next;
    });
    setTimeout(() => {
      const el = document.getElementById('ct-subject');
      if (el) el.focus();
    }, 0);
  }

  function submit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, reason: true, message: true });
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      const el = document.getElementById(`ct-${first}`);
      if (el) el.focus();
      return;
    }
    setSentTo(values.name.trim().split(' ')[0]);
    notify('messages', 'Message received (demo)', `Your "${values.reason}" message was saved here only. Nothing was emailed.`);
    setValues(blank());
    setTouched({});
    setErrors({});
  }

  const show = (field) => touched[field] && errors[field];
  const fieldProps = (field) => ({
    id: `ct-${field}`,
    value: values[field],
    onChange: (e) => update(field, e.target.value),
    onBlur: () => blur(field),
    'aria-invalid': show(field) ? 'true' : 'false',
    'aria-describedby': show(field) ? `ct-${field}-error` : undefined,
    className: `ct-input ${show(field) ? 'has-error' : ''}`,
  });

  return (
    <section className="ct-wrap">
      {/* 1. Welcome */}
      <div className="ct-hero">
        <div className="ct-hero-text">
          <p className="ct-eyebrow">Contact</p>
          <h1 className="ct-title">We'd Love to Hear From You.</h1>
          <p className="ct-subtitle">
            Whether you have a question, need assistance, or want to share your experience with
            Neuromind, we're here to listen. Your feedback helps us continue improving your experience.
          </p>
        </div>
        <svg className="ct-hero-art" viewBox="0 0 200 160" aria-hidden="true">
          <circle className="ct-ring r1" cx="100" cy="80" r="30" />
          <circle className="ct-ring r2" cx="100" cy="80" r="50" />
          <circle className="ct-ring r3" cx="100" cy="80" r="70" />
          <path className="ct-wave" d="M20 80 C 40 50, 60 110, 80 80 S 120 50, 140 80 S 170 110, 180 80" />
          <circle className="ct-core" cx="100" cy="80" r="10" />
        </svg>
      </div>

      {/* 2 and 3. Form with cards alongside */}
      <div className="ct-layout">
        <div className="ct-card ct-form-card">
          {sentTo ? (
            <div className="ct-success" role="status">
              <div className="ct-success-icon" aria-hidden="true">
                {icon(<path d="M5 12.5l4.5 4.5L19 7.5" />)}
              </div>
              <h2>Thank you, {sentTo}!</h2>
              <p>Your message was received by this demo form.</p>
              <p className="ct-demo-note">
                This is a demo, so your message was not emailed or sent to a support team, and nothing
                was saved.
              </p>
              <button className="ct-btn" onClick={() => setSentTo('')}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2>Send us a message</h2>
              <p className="ct-required-note">All fields are required.</p>

              <div className="ct-row">
                <div className="ct-field">
                  <label htmlFor="ct-name">Full Name</label>
                  <input type="text" autoComplete="name" placeholder="Your full name" {...fieldProps('name')} />
                  {show('name') && <p className="ct-error" id="ct-name-error">{errors.name}</p>}
                </div>
                <div className="ct-field">
                  <label htmlFor="ct-email">Email Address</label>
                  <input type="email" autoComplete="email" placeholder="name@example.com" {...fieldProps('email')} />
                  {show('email') && <p className="ct-error" id="ct-email-error">{errors.email}</p>}
                </div>
              </div>

              <div className="ct-row">
                <div className="ct-field">
                  <label htmlFor="ct-subject">Subject</label>
                  <input type="text" placeholder="What is this about?" maxLength={120} {...fieldProps('subject')} />
                  {show('subject') && <p className="ct-error" id="ct-subject-error">{errors.subject}</p>}
                </div>
                <div className="ct-field">
                  <label htmlFor="ct-reason">Reason for Contact</label>
                  <select {...fieldProps('reason')}>
                    <option value="" disabled>Choose a reason</option>
                    {REASONS.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                  {show('reason') && <p className="ct-error" id="ct-reason-error">{errors.reason}</p>}
                </div>
              </div>

              <div className="ct-field">
                <label htmlFor="ct-message">Message</label>
                <textarea rows={6} maxLength={MESSAGE_MAX} placeholder="How can we help?" {...fieldProps('message')} />
                <div className="ct-field-foot">
                  {show('message') ? (
                    <p className="ct-error" id="ct-message-error">{errors.message}</p>
                  ) : (
                    <span />
                  )}
                  <span className="ct-count">{values.message.length} / {MESSAGE_MAX}</span>
                </div>
              </div>

              <button className="ct-btn" type="submit">Submit Message</button>
              <p className="ct-demo-note">Demo form: messages are not sent or stored.</p>
            </form>
          )}
        </div>

        <aside className="ct-ways" aria-label="What can we help with?">
          <h2 className="ct-ways-title">What can we help with?</h2>
          <p className="ct-ways-note">Tap a topic and we'll fill in the form for you.</p>
          {WAYS.map((w) => (
            <button
              key={w.title}
              type="button"
              className={`ct-way ${values.reason === w.reason ? 'is-on' : ''}`}
              onClick={() => pickReason(w.reason)}
              aria-pressed={values.reason === w.reason}
            >
              <div className="ct-way-icon">{w.icon}</div>
              <div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            </button>
          ))}
        </aside>
      </div>

      {/* 5. FAQ */}
      <div className="ct-section">
        <p className="ct-eyebrow">FAQ</p>
        <h2 className="ct-section-title">Frequently asked questions</h2>
        <div className="ct-faq">
          {FAQS.map((f, i) => {
            const open = openFaq === i;
            return (
              <div key={f.q} className={`ct-faq-item ${open ? 'is-open' : ''}`}>
                <h3>
                  <button
                    className="ct-faq-q"
                    aria-expanded={open}
                    aria-controls={`ct-faq-${i}`}
                    id={`ct-faq-btn-${i}`}
                    onClick={() => setOpenFaq(open ? -1 : i)}
                  >
                    <span>{f.q}</span>
                    <span className="ct-faq-icon" aria-hidden="true">+</span>
                  </button>
                </h3>
                <div className="ct-faq-a" id={`ct-faq-${i}`} role="region" aria-labelledby={`ct-faq-btn-${i}`}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. Closing */}
      <div className="ct-closing">
        <h2>Your Experience Matters.</h2>
        <p>
          We're continuously working to make Neuromind a more supportive space for relaxation, focus,
          and better sleep.
        </p>
      </div>
    </section>
  );
}

export default Contact;
