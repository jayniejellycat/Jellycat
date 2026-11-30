import { useState } from 'react';
import './SolutionsGuide.css';

const NEEDS = [
  { id: 'unwind', title: 'Wind down after work', text: 'My head is still in work mode.' },
  { id: 'reset', title: 'A quick reset', text: 'I need a few minutes between tasks.' },
  { id: 'sleep', title: 'Help falling asleep', text: 'I want a calmer evening and an easier night.' },
  { id: 'learn', title: 'Understand it', text: 'I want to know how sound relates to the brain.' },
];

const STYLES = [
  { id: 'build', title: 'Build my own mix', text: 'I want to choose and adjust the sounds.' },
  { id: 'play', title: 'Just let me listen', text: 'I would rather not set anything up.' },
];

const RESULTS = {
  'unwind-build': {
    page: 'Sound Studio',
    headline: 'Layer a calming mix in Sound Studio',
    why: 'Rain, ocean waves and wind at a low volume give your mind something steady to settle on.',
    steps: [
      'Open the Stress Relief quick start.',
      'Raise or lower each sound until it feels right.',
      'Keep the volume low and give it ten minutes.',
    ],
    other: { page: 'Relaxation Library', label: 'Prefer something ready-made? Try the Relaxation Library' },
  },
  'unwind-play': {
    page: 'Relaxation Library',
    headline: 'Press play on an after-work unwind',
    why: 'Ready-made sessions help you step out of work mode without any set-up.',
    steps: [
      'Open the Relaxation Library.',
      'Choose an after-work or calming session.',
      'Sit back and let it run.',
    ],
    other: { page: 'Sound Studio', label: 'Want to adjust the sound yourself? Try Sound Studio' },
  },
  'reset-build': {
    page: 'Sound Studio',
    headline: 'Take a five-minute reset',
    why: 'A short, steady sound can give you a pause between tasks.',
    steps: [
      'Open the Mental Reset quick start. It stops by itself after five minutes.',
      'Close your eyes and breathe slowly.',
      'Go back to your work when the sound fades out.',
    ],
    other: { page: 'Relaxation Library', label: 'Prefer a ready-made break? Try the Relaxation Library' },
  },
  'reset-play': {
    page: 'Relaxation Library',
    headline: 'Pick a short break session',
    why: 'A short listening break gives you a pause with nothing to set up.',
    steps: [
      'Open the Relaxation Library.',
      'Choose a short stress-relief break.',
      'Press play and give yourself those few minutes.',
    ],
    other: { page: 'Sound Studio', label: 'Want to build your own break? Try Sound Studio' },
  },
  'sleep-build': {
    page: 'Sound Studio',
    headline: 'Set up a sleep mix with a timer',
    why: 'Steady sound can cover small noises, and a slow beat is one option people try for sleep. The research on beats is mixed, so see what works for you.',
    steps: [
      'Open the Sleep quick start.',
      'Use headphones if you add the beat, because each ear needs to hear its own tone.',
      'Keep the volume low. The timer fades the sound out for you.',
    ],
    other: { page: 'Relaxation Library', label: 'Prefer something ready-made? Try the Relaxation Library' },
  },
  'sleep-play': {
    page: 'Relaxation Library',
    headline: 'Choose a longer sleep session',
    why: 'A longer session gives you a calm soundscape for bedtime without any set-up.',
    steps: [
      'Open the Relaxation Library.',
      'Pick a longer sleep or night-time soundscape.',
      'Set your device volume low and let it play.',
    ],
    other: { page: 'Sound Studio', label: 'Want a timer and your own mix? Try Sound Studio' },
  },
  learn: {
    page: 'Wellness Insights',
    headline: 'Start with Wellness Insights',
    why: 'It explains brainwaves, stress, how the brain processes sound, and sleep, in plain language.',
    steps: [
      'Open Wellness Insights.',
      'Look at the brainwave section first.',
      'Then read how stress and sleep connect.',
    ],
    other: { page: 'Science Behind', label: 'Want the research behind it? Read The Science Behind' },
  },
};

function Solutions({ onNavigate }) {
  const [need, setNeed] = useState(null);
  const [style, setStyle] = useState(null);

  const result = need === 'learn' ? RESULTS.learn : need && style ? RESULTS[`${need}-${style}`] : null;
  const totalSteps = need === 'learn' ? 1 : 2;
  const currentStep = !need ? 1 : result ? totalSteps : 2;

  function restart() {
    setNeed(null);
    setStyle(null);
  }

  function open(page) {
    if (onNavigate) onNavigate(page);
  }

  return (
    <section className="sol-wrap">
      <h1 className="page-title">Solutions</h1>
      <p className="page-subtitle">
        Not sure where to start? Answer {totalSteps === 1 ? 'a question' : 'two quick questions'} and we'll
        point you to the right place.
      </p>

      <div className="sol-card" aria-live="polite">
        {!result && (
          <>
            <p className="sol-progress">
              Step {currentStep} of {totalSteps}
            </p>

            {!need && (
              <>
                <h2>What do you need right now?</h2>
                <div className="sol-options">
                  {NEEDS.map((n) => (
                    <button key={n.id} className="sol-option" onClick={() => setNeed(n.id)}>
                      <strong>{n.title}</strong>
                      <span>{n.text}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {need && need !== 'learn' && (
              <>
                <h2>How would you like to do it?</h2>
                <div className="sol-options two">
                  {STYLES.map((s) => (
                    <button key={s.id} className="sol-option" onClick={() => setStyle(s.id)}>
                      <strong>{s.title}</strong>
                      <span>{s.text}</span>
                    </button>
                  ))}
                </div>
                <button className="sol-link" onClick={restart}>
                  ← Change my first answer
                </button>
              </>
            )}
          </>
        )}

        {result && (
          <>
            <p className="sol-progress">Our suggestion</p>
            <h2>{result.headline}</h2>
            <p className="sol-why">{result.why}</p>
            <ol className="sol-steps">
              {result.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <div className="sol-actions">
              <button className="sol-btn" onClick={() => open(result.page)} disabled={!onNavigate}>
                Open {result.page} →
              </button>
              <button className="sol-btn ghost" onClick={restart}>
                Start over
              </button>
            </div>
            <button className="sol-link" onClick={() => open(result.other.page)} disabled={!onNavigate}>
              {result.other.label}
            </button>
          </>
        )}
      </div>

      <p className="sol-note">
        These are suggestions for relaxing, not medical advice or treatment. If stress or sleep problems
        continue, talk with a healthcare professional.
      </p>
    </section>
  );
}

export default Solutions;