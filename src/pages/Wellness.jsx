import { useMemo, useState } from 'react';
import './wellness.css';

/* ---------- 1. Brainwave Activity ---------- */
const WAVES = [
  {
    id: 'delta',
    name: 'Delta',
    range: '0.5 to 4 Hz',
    state: 'Deep, dreamless sleep',
    cycles: 2,
    amp: 38,
    text: 'The slowest and largest brainwaves. They dominate deep sleep (stage N3), when the body does much of its physical recovery. Awake adults show very little delta.',
    tip: 'Seen most in the first half of the night.',
  },
  {
    id: 'theta',
    name: 'Theta',
    range: '4 to 8 Hz',
    state: 'Drowsiness and light sleep',
    cycles: 4,
    amp: 30,
    text: 'Theta shows up as you drift off and during light sleep. Some studies also link it to memory and to deep relaxation or meditation.',
    tip: 'The in-between state on the edge of sleep.',
  },
  {
    id: 'alpha',
    name: 'Alpha',
    range: '8 to 12 Hz',
    state: 'Relaxed and awake',
    cycles: 6,
    amp: 24,
    text: 'Alpha is strongest when you are awake but calm, especially with your eyes closed. It usually drops when you open your eyes or start concentrating hard.',
    tip: 'Close your eyes for a minute and alpha usually rises.',
  },
  {
    id: 'beta',
    name: 'Beta',
    range: '12 to 30 Hz',
    state: 'Alert, focused thinking',
    cycles: 11,
    amp: 14,
    text: 'Beta dominates normal waking life: problem solving, conversation, decisions. Very high beta activity is often seen alongside anxiety and racing thoughts.',
    tip: 'Useful for work, but the brain also needs time out of it.',
  },
  {
    id: 'gamma',
    name: 'Gamma',
    range: '30 Hz and above',
    state: 'Processing and integration',
    cycles: 20,
    amp: 8,
    text: 'The fastest waves, linked to combining information from different senses and to focused perception. Researchers are still working out exactly what gamma does.',
    tip: 'An active research area, so treat big claims about it carefully.',
  },
];

function wavePath(cycles, amp, width = 600, height = 100) {
  const mid = height / 2;
  const steps = 800;
  const total = width * 2;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * total;
    const y = mid - amp * Math.sin((x / width) * cycles * 2 * Math.PI);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return 'M' + pts.join(' L');
}

/* ---------- 2. The Science of Stress ---------- */
const HPA = [
  { name: 'Hypothalamus', text: 'Spots a threat or pressure and sends a signal.' },
  { name: 'Pituitary gland', text: 'Passes the signal on with a hormone message.' },
  { name: 'Adrenal glands', text: 'Release cortisol and adrenaline into the body.' },
];

const STRESS = {
  short: {
    label: 'Short-term stress',
    intro: 'A quick stress response is normal and helpful. It gets you ready to act, then switches off.',
    brain: ['Sharper attention for a short time', 'Faster reactions', 'Memory of the event is strengthened'],
    body: ['Heart rate and breathing speed up', 'Energy released into the blood', 'Returns to normal once the pressure passes'],
  },
  long: {
    label: 'Prolonged stress',
    intro: 'When the stress response stays switched on for weeks or months, it starts to wear the brain and body down.',
    brain: [
      'The amygdala (threat detector) becomes more reactive',
      'The prefrontal cortex (focus and planning) works less effectively',
      'The hippocampus (memory) can be affected by long exposure to cortisol',
    ],
    body: ['Poorer, lighter sleep', 'Higher blood pressure over time', 'Weaker immune defences and digestion problems', 'Constant tiredness'],
  },
};

/* ---------- 3. Sound & the Brain ---------- */
const PATHWAY = [
  { name: 'Outer ear', text: 'Sound waves are collected and funnelled down the ear canal to the eardrum.' },
  { name: 'Middle ear', text: 'The eardrum vibrates and three tiny bones pass those vibrations inward, making them stronger.' },
  { name: 'Cochlea', text: 'In the fluid-filled cochlea, thousands of hair cells turn vibrations into electrical signals. Different hair cells respond to different pitches.' },
  { name: 'Brainstem', text: 'Signals from both ears meet here for the first time. The brainstem compares them to work out where a sound comes from. This is also where a binaural beat is thought to be created.' },
  { name: 'Thalamus', text: 'A relay station that sends the sound on to the cortex, and also to emotional areas like the amygdala.' },
  { name: 'Auditory cortex', text: 'In the temporal lobe, the brain recognises the sound: rain, a voice, music. Links to emotion and memory explain why some sounds feel calming and others alarming.' },
];

/* ---------- 4. Sleep Science ---------- */
const STAGES = {
  awake: {
    name: 'Awake',
    level: 0,
    color: '#c9a66b',
    text: 'Short awakenings during the night are normal. Most are so brief you never remember them.',
  },
  rem: {
    name: 'REM',
    level: 1,
    color: '#8a6fa8',
    text: 'Rapid eye movement sleep: vivid dreams, while most muscles relax completely. REM is linked to memory and emotional processing, and REM periods get longer toward morning.',
  },
  n1: {
    name: 'N1 (light)',
    level: 2,
    color: '#a9b38f',
    text: 'The first few minutes of drifting off. You are easy to wake, and theta waves appear.',
  },
  n2: {
    name: 'N2',
    level: 3,
    color: '#77795b',
    text: 'About half of the night. Heart rate and body temperature drop, and short bursts called sleep spindles are linked to memory.',
  },
  n3: {
    name: 'N3 (deep)',
    level: 4,
    color: '#4a4e38',
    text: 'Deep sleep with slow delta waves. It is hardest to wake from, and the body does much of its physical repair here. Most deep sleep happens in the first half of the night.',
  },
};

// A typical night: about 7.5 hours, 5 cycles of roughly 90 minutes
const NIGHT = [
  ['awake', 5], ['n1', 5], ['n2', 20], ['n3', 40], ['n2', 15], ['rem', 10],
  ['n2', 25], ['n3', 30], ['n2', 15], ['rem', 20],
  ['n2', 40], ['n3', 15], ['n2', 15], ['rem', 20],
  ['n2', 50], ['awake', 3], ['n1', 2], ['rem', 35],
  ['n2', 45], ['rem', 40], ['awake', 5],
];

/* ---------- 5. Personal Listening Insights ---------- */
const WHEN = ['Morning', 'During work', 'Evening', 'Falling asleep'];
const VOLUME = ['Low', 'Medium', 'High'];

function buildInsights({ sleep, stress, minutes, when, volume }) {
  const out = [];
  if (sleep < 7) {
    out.push('You are sleeping less than the 7 or more hours recommended for most adults. A calm sound routine before bed, like the Sleep quick start in Sound Studio, may help you wind down.');
  } else {
    out.push('Your sleep is in the recommended range of 7 or more hours. Keeping a regular bedtime helps protect it.');
  }
  if (stress >= 4) {
    out.push('Your stress feels high. Short breaks matter: try a 5 minute Mental Reset between tasks. If stress stays high for weeks, talking to someone you trust or a professional can help.');
  } else if (stress <= 2) {
    out.push('Your stress feels manageable right now. Notice what is working, so you can come back to it on harder days.');
  } else {
    out.push('Your stress is moderate. A few minutes of steady background sound and slow breathing can take the edge off a busy day.');
  }
  if (minutes === 0) {
    out.push('You are not using relaxing sound yet. Starting with just 5 minutes a day is enough to see whether it helps you.');
  } else if (minutes > 120) {
    out.push('You listen for a long time each day. Give your ears regular breaks, especially with headphones.');
  }
  if (volume === 'High') {
    out.push('Long listening at high volume can damage hearing. Relaxing sound works best quietly, just loud enough to soften the noise around you.');
  }
  if (when === 'Falling asleep') {
    out.push('Listening as you fall asleep? A sleep timer that fades the sound out means it will not keep playing all night.');
  }
  if (when === 'During work') {
    out.push('For focus while working, steady sounds like rain or pink noise are less distracting than music with lyrics for many people.');
  }
  return out;
}

function Wellness() {
  const [wave, setWave] = useState('alpha');
  const [stressMode, setStressMode] = useState('short');
  const [step, setStep] = useState(0);
  const [stage, setStage] = useState('n3');
  const [habits, setHabits] = useState({ sleep: 7, stress: 3, minutes: 20, when: 'Evening', volume: 'Medium' });

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const current = WAVES.find((w) => w.id === wave);
  const path = useMemo(() => wavePath(current.cycles, current.amp), [current]);
  const stress = STRESS[stressMode];
  const insights = buildInsights(habits);

  // Sleep chart layout
  const totalMinutes = NIGHT.reduce((sum, [, m]) => sum + m, 0);
  const chartW = 600;
  const rowH = 30;
  let cursor = 0;
  const blocks = NIGHT.map(([id, m], i) => {
    const x = (cursor / totalMinutes) * chartW;
    const w = (m / totalMinutes) * chartW;
    cursor += m;
    return { id, x, w, y: STAGES[id].level * rowH + 4, key: i };
  });
  const hours = Array.from({ length: Math.floor(totalMinutes / 60) + 1 }, (_, h) => h);

  function setHabit(key, value) {
    setHabits((h) => ({ ...h, [key]: value }));
  }

  return (
    <section className="wi-wrap">
      <h1 className="wi-title">Wellness Insights</h1>
      <p className="wi-subtitle">
        Understanding your brain. For workers who want to know what is happening in their heads when
        they feel stressed, tired or calm, and how sound fits into relaxation.
      </p>

      <div className="wi-callout">
        <strong>Education, not diagnosis.</strong> This page explains general neuroscience in plain
        language. It cannot measure your brain or tell you what is happening in your own body. For
        health concerns, talk with a healthcare professional.
      </div>

      {/* 1. Brainwaves */}
      <div className="wi-section">
        <p className="wi-eyebrow">1 · Brainwave activity</p>
        <h2>Your brain's electrical rhythms</h2>
        <p className="wi-lead">
          Brain cells communicate with tiny electrical signals. When many fire together, they create
          rhythms called brainwaves, measured in hertz (Hz, cycles per second). Pick a wave to see it.
        </p>
        <div className="wi-card">
          <div className="wi-chips">
            {WAVES.map((w) => (
              <button
                key={w.id}
                className={`wi-chip ${wave === w.id ? 'is-on' : ''}`}
                onClick={() => setWave(w.id)}
              >
                {w.name}
              </button>
            ))}
          </div>
          <svg className="wi-wave" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
            <g>
            <path d={path} vectorEffect="non-scaling-stroke" />
              {!reduceMotion && (
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  from="0 0"
                  to="-600 0"
                  dur="6s"
                  repeatCount="indefinite"
                />
              )}
            </g>
          </svg>
          <div className="wi-wave-info">
            <div>
              <h3>{current.name} <span className="wi-muted">· {current.range}</span></h3>
              <p className="wi-tag">{current.state}</p>
              <p>{current.text}</p>
              <p className="wi-muted">{current.tip}</p>
            </div>
          </div>
          <p className="wi-note">
            The wave shown is a simplified drawing: slower waves are larger, faster waves are smaller.
            Real brainwaves are measured with an EEG and are much messier. The beats in Sound Studio use
            these same ranges, but research on whether sound can change brainwaves is mixed.
          </p>
        </div>
      </div>

      {/* 2. Stress */}
      <div className="wi-section">
        <p className="wi-eyebrow">2 · The science of stress</p>
        <h2>What stress does to the brain and body</h2>
        <p className="wi-lead">When you face pressure, your body runs a chain reaction called the stress response.</p>
        <div className="wi-chain">
          {HPA.map((s, i) => (
            <div key={s.name} className="wi-chain-step">
              <span className="wi-badge">{i + 1}</span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>

        <div className="wi-card" style={{ marginTop: 16 }}>
          <div className="wi-toggle" role="tablist">
            {Object.entries(STRESS).map(([key, s]) => (
              <button
                key={key}
                role="tab"
                aria-selected={stressMode === key}
                className={`wi-chip ${stressMode === key ? 'is-on' : ''}`}
                onClick={() => setStressMode(key)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p>{stress.intro}</p>
          <div className="wi-two">
            <div>
              <h3>In the brain</h3>
              <ul>{stress.brain.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
            <div>
              <h3>In the body</h3>
              <ul>{stress.body.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
          </div>
          {stressMode === 'long' && (
            <p className="wi-note">
              The World Health Organization describes burnout as a result of chronic workplace stress
              that has not been managed, with exhaustion, mental distance from work and feeling less
              effective.
            </p>
          )}
        </div>
      </div>

      {/* 3. Sound */}
      <div className="wi-section">
        <p className="wi-eyebrow">3 · Sound and the brain</p>
        <h2>How a sound reaches your mind</h2>
        <p className="wi-lead">Follow a sound from the air to the moment you recognise it.</p>
        <div className="wi-card">
          <ol className="wi-steps">
            {PATHWAY.map((p, i) => (
              <li key={p.name}>
                <button
                  className={`wi-step ${i === step ? 'is-on' : ''} ${i < step ? 'is-done' : ''}`}
                  onClick={() => setStep(i)}
                >
                  <span className="wi-badge">{i + 1}</span>
                  {p.name}
                </button>
              </li>
            ))}
          </ol>
          <div className="wi-step-body">
            <h3>{PATHWAY[step].name}</h3>
            <p>{PATHWAY[step].text}</p>
          </div>
          <div className="wi-nav">
            <button className="wi-btn ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              Back
            </button>
            <button
              className="wi-btn"
              onClick={() => setStep((s) => Math.min(PATHWAY.length - 1, s + 1))}
              disabled={step === PATHWAY.length - 1}
            >
              Next
            </button>
          </div>
          <p className="wi-note">
            Your hearing never fully switches off, even in sleep. The brain keeps checking sounds for
            danger, which is why sudden noises wake you and steady, predictable sounds are easier to
            relax to.
          </p>
        </div>
      </div>

      {/* 4. Sleep */}
      <div className="wi-section">
        <p className="wi-eyebrow">4 · Sleep science</p>
        <h2>A night of sleep, cycle by cycle</h2>
        <p className="wi-lead">
          Sleep is not one long state. You move through stages in cycles of about 90 minutes, four to
          six times a night. Tap a stage to highlight it.
        </p>
        <div className="wi-card">
          <div className="wi-chips">
            {Object.entries(STAGES).map(([id, s]) => (
              <button
                key={id}
                className={`wi-chip ${stage === id ? 'is-on' : ''}`}
                onClick={() => setStage(id)}
              >
                <span className="wi-dot" style={{ background: s.color }} />
                {s.name}
              </button>
            ))}
          </div>
          <svg className="wi-sleep" viewBox={`0 0 ${chartW} ${rowH * 5 + 24}`} role="img" aria-label="Typical sleep stages across one night">
            {blocks.map((b) => (
              <rect
                key={b.key}
                x={b.x}
                y={b.y}
                width={Math.max(b.w, 1)}
                height={rowH - 8}
                rx="3"
                fill={STAGES[b.id].color}
                opacity={stage === b.id ? 1 : 0.25}
                onClick={() => setStage(b.id)}
                style={{ cursor: 'pointer' }}
              />
            ))}
            {hours.map((h) => (
              <text key={h} x={(h * 60 / totalMinutes) * chartW + 2} y={rowH * 5 + 18} className="wi-axis">
                {h}h
              </text>
            ))}
          </svg>
          <div className="wi-step-body">
            <h3>{STAGES[stage].name}</h3>
            <p>{STAGES[stage].text}</p>
          </div>
          <div className="wi-facts">
            <div><b>~90 min</b><span>one sleep cycle</span></div>
            <div><b>4 to 6</b><span>cycles a night</span></div>
            <div><b>7+ hours</b><span>recommended for adults</span></div>
          </div>
          <p className="wi-note">This chart shows a typical night. Everyone's night looks a little different.</p>
        </div>
      </div>

      {/* 5. Personal insights */}
      <div className="wi-section">
        <p className="wi-eyebrow">5 · Personal listening insights</p>
        <h2>Reflect on your routine</h2>
        <p className="wi-lead">
          Answer a few quick questions to get reflections on your habits. Nothing is saved or sent
          anywhere.
        </p>
        <div className="wi-card wi-two">
          <div>
            <label className="wi-field">
              <span>Hours of sleep on a typical night <b>{habits.sleep}</b></span>
              <input type="range" min="3" max="12" step="0.5" value={habits.sleep}
                onChange={(e) => setHabit('sleep', Number(e.target.value))} />
            </label>
            <label className="wi-field">
              <span>How stressed do you feel? <b>{habits.stress} / 5</b></span>
              <input type="range" min="1" max="5" step="1" value={habits.stress}
                onChange={(e) => setHabit('stress', Number(e.target.value))} />
            </label>
            <label className="wi-field">
              <span>Minutes of relaxing sound per day <b>{habits.minutes}</b></span>
              <input type="range" min="0" max="180" step="5" value={habits.minutes}
                onChange={(e) => setHabit('minutes', Number(e.target.value))} />
            </label>
            <div className="wi-field">
              <span>When do you usually listen?</span>
              <div className="wi-chips">
                {WHEN.map((w) => (
                  <button key={w} className={`wi-chip ${habits.when === w ? 'is-on' : ''}`} onClick={() => setHabit('when', w)}>
                    {w}
                  </button>
                ))}
              </div>
            </div>
            <div className="wi-field">
              <span>Your usual volume</span>
              <div className="wi-chips">
                {VOLUME.map((v) => (
                  <button key={v} className={`wi-chip ${habits.volume === v ? 'is-on' : ''}`} onClick={() => setHabit('volume', v)}>
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="wi-insights" aria-live="polite">
            <h3>Your reflections</h3>
            <ul>{insights.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </div>

      <div className="wi-callout">
        <strong>Sources.</strong> National Institute of Neurological Disorders and Stroke, "Brain
        Basics: Understanding Sleep". National Institute on Deafness and Other Communication
        Disorders, "How Do We Hear?". Centers for Disease Control and Prevention, sleep guidance for
        adults. World Health Organization, "Burn-out an occupational phenomenon" (ICD-11).
      </div>
    </section>
  );
}

export default Wellness;
