import { useState } from 'react';
import './Science.css';

// How a calming sound travels from the ear to the body, step by step
const PATH = [
  {
    title: 'The ear',
    short: 'Sound becomes a signal',
    text: 'Sound waves move tiny bones in the middle ear. In the cochlea, hair cells turn those vibrations into electrical signals that travel along the auditory nerve.',
  },
  {
    title: 'The brainstem',
    short: 'A quick safety check',
    text: 'Before you are even aware of a sound, the brainstem checks it. Sudden, loud or sharp sounds can trigger a startle, while steady, predictable sounds are easier to tune out.',
  },
  {
    title: 'The emotional brain',
    short: 'Is this sound safe?',
    text: 'The amygdala and the hippocampus, both part of the limbic system, work together to link sounds to memories and emotions, which is why a song can bring back a feeling (Eck, 2024). They connect to the hypothalamus, which helps control the "fight or flight" response. Gentle, familiar sounds like rain or soft music are usually read as safe.',
  },
  {
    title: 'The nervous system',
    short: 'Switching to rest mode',
    text: 'When a sound feels safe, the parasympathetic "rest and digest" system can take over from the "fight or flight" stress response. Calming music may help nudge the body toward this relaxation response through the vagus nerve (Corliss, 2022).',
  },
  {
    title: 'The body',
    short: 'You feel calmer',
    text: 'Breathing can slow and heart rate can settle. Over time, a calm listening routine may make it easier to wind down and fall asleep.',
  },
];

// Strength: 'strong' = several good studies agree, 'promising' = good early results, 'mixed' = results disagree
const STUDIES = [
  {
    topic: 'Sleep',
    strength: 'strong',
    title: 'Music can improve sleep quality',
    text: 'A large Cochrane review of studies in adults with insomnia found that listening to music for 25 to 60 minutes a day, for several weeks, may improve how well people say they sleep.',
    source: 'Jespersen et al., Cochrane Database of Systematic Reviews, 2022',
  },
  {
    topic: 'Stress',
    strength: 'strong',
    title: 'Music can ease anxiety before surgery',
    text: 'A Cochrane review found that patients who listened to music before an operation reported less anxiety than patients who did not.',
    source: 'Bradt, Dileo & Shim, Cochrane Database of Systematic Reviews, 2013',
  },
  {
    topic: 'Stress',
    strength: 'promising',
    title: 'Nature sounds help the body recover from stress',
    text: 'After a stressful task, people who listened to nature sounds recovered faster on a measure of the stress response than people who listened to road noise.',
    source: 'Alvarsson, Wiens & Nilsson, International Journal of Environmental Research and Public Health, 2010',
  },
  {
    topic: 'Body',
    strength: 'promising',
    title: 'Music may help balance the nervous system',
    text: 'A review of 26 studies with 1,342 people found a trend toward healthier heart rate variability in people who listened to music for 7 to 70 minutes, a sign of a more relaxed nervous system.',
    source: 'Corliss, Harvard Health Publishing, 2022',
  },
  {
    topic: 'Focus',
    strength: 'promising',
    title: 'Music activates almost the whole brain',
    text: 'Music lights up hearing, emotion, memory and movement areas at once. Using these networks may help keep them strong, though the survey behind this shows a link, not proof.',
    source: 'Budson, Harvard Health Publishing, 2020',
  },
  {
    topic: 'Sleep',
    strength: 'mixed',
    title: 'White noise and sleep',
    text: 'Some studies found white noise helps people fall asleep by covering outside sounds, but a systematic review found little overall benefit. Results are mixed.',
    source: 'Catanese, Harvard Health Publishing, 2025',
  },
  {
    topic: 'Body',
    strength: 'promising',
    title: 'Slow music can slow your breathing',
    text: 'Breathing and heart rate tended to follow the tempo of music. Slow music, and especially pauses between songs, had a calming effect.',
    source: 'Bernardi, Porta & Sleight, Heart, 2006',
  },
  {
    topic: 'Sleep',
    strength: 'promising',
    title: 'Soft sounds timed to deep sleep',
    text: 'In a lab study, quiet clicks of pink noise timed to slow brain waves during deep sleep made those waves stronger and improved memory the next morning.',
    source: 'Ngo et al., Neuron, 2013',
  },
  {
    topic: 'Focus',
    strength: 'mixed',
    title: 'Binaural beats',
    text: 'A review of many studies found some effects of binaural beats on anxiety, memory and attention, but results varied a lot between studies. They are worth trying, not guaranteed.',
    source: 'Garcia-Argibay, Santed & Reales, Psychological Research, 2019',
  },
];

const STRENGTH = {
  strong: 'Stronger evidence',
  promising: 'Promising',
  mixed: 'Mixed results',
};

const TOPICS = ['All', 'Sleep', 'Stress', 'Body', 'Focus'];

const MYTHS = [
  {
    myth: 'Louder sound relaxes you faster.',
    fact: 'Calming sound works best at a low, comfortable volume. Loud sound keeps the brain alert, and long listening at high volume can damage hearing.',
  },
  {
    myth: 'Binaural beats work through speakers.',
    fact: 'A binaural beat only happens when each ear hears a slightly different tone, so you need stereo headphones.',
  },
  {
    myth: 'Sound can cure insomnia or anxiety.',
    fact: 'Sound is a helpful tool for relaxing and winding down. It is not a medical treatment. Ongoing sleep or stress problems are worth talking about with a doctor.',
  },
  {
    myth: 'Every relaxing sound works the same for everyone.',
    fact: 'People respond differently. The sound you personally find pleasant and familiar is often the one that helps most, which is why Neuromind lets you build your own mix.',
  },
];

// Noise colors, from Harvard Health Publishing (Catanese, 2025)
const NOISES = [
  {
    id: 'white',
    name: 'White noise',
    sound: 'Like static from a radio that is not tuned to a station.',
    how: 'Every frequency people can hear, in equal parts.',
    best: 'Results are mixed. It may help some people fall asleep by covering outside noises.',
  },
  {
    id: 'pink',
    name: 'Pink noise',
    sound: 'Deeper and softer, like gentle rain or a waterfall.',
    how: 'Stronger low frequencies, so it sounds deeper than white noise.',
    best: 'Some studies found it can deepen sleep in older adults, but only when researchers timed it carefully during the night.',
  },
  {
    id: 'brown',
    name: 'Brown noise',
    sound: 'Grainier and rougher, like ocean waves crashing.',
    how: 'Cuts the high frequencies even more than pink noise.',
    best: 'Experts say more research is needed. Try it for a set time to help you fall asleep.',
  },
];

// APA 7 reference list, in alphabetical order
const REFERENCES = [
  { text: 'Alvarsson, J. J., Wiens, S., & Nilsson, M. E. (2010). Stress recovery during exposure to nature sound and environmental noise. ', journal: 'International Journal of Environmental Research and Public Health, 7', rest: '(3), 1036–1046. ', url: 'https://doi.org/10.3390/ijerph7031036' },
  { text: 'Bernardi, L., Porta, C., & Sleight, P. (2006). Cardiovascular, cerebrovascular, and respiratory changes induced by different types of music in musicians and non-musicians: The importance of silence. ', journal: 'Heart, 92', rest: '(4), 445–452. ', url: 'https://doi.org/10.1136/hrt.2005.064600' },
  { text: 'Bradt, J., Dileo, C., & Shim, M. (2013). Music interventions for preoperative anxiety. ', journal: 'Cochrane Database of Systematic Reviews, 2013', rest: '(6), Article CD006908. ', url: 'https://doi.org/10.1002/14651858.CD006908.pub2' },
  { text: 'Budson, A. E. (2020, October 7). ', journal: 'Why is music good for the brain?', rest: ' Harvard Health Publishing. ', url: 'https://www.health.harvard.edu/blog/why-is-music-good-for-the-brain-2020100721062' },
  { text: 'Catanese, L. (2025, March 31). ', journal: 'Can white noise really help you sleep better?', rest: ' Harvard Health Publishing. ', url: 'https://www.health.harvard.edu/healthy-aging-and-longevity/can-white-noise-really-help-you-sleep-better' },
  { text: 'Corliss, J. (2022, November 1). ', journal: 'Put a song in your heart', rest: '. Harvard Health Publishing. ', url: 'https://www.health.harvard.edu/heart-health/put-a-song-in-your-heart' },
  { text: 'Eck, A. (2024, March). How music resonates in the brain. ', journal: 'Harvard Medicine Magazine', rest: '. ', url: 'https://magazine.hms.harvard.edu/articles/how-music-resonates-brain' },
  { text: 'Garcia-Argibay, M., Santed, M. A., & Reales, J. M. (2019). Efficacy of binaural auditory beats in cognition, anxiety, and pain perception: A meta-analysis. ', journal: 'Psychological Research, 83', rest: '(2), 357–372. ', url: 'https://doi.org/10.1007/s00426-018-1066-8' },
  { text: 'Jespersen, K. V., Pando-Naude, V., Koenig, J., Jennum, P., & Vuust, P. (2022). Listening to music for insomnia in adults. ', journal: 'Cochrane Database of Systematic Reviews, 2022', rest: '(8), Article CD010459. ', url: 'https://doi.org/10.1002/14651858.CD010459.pub3' },
  { text: 'Ngo, H.-V. V., Martinetz, T., Born, J., & Mölle, M. (2013). Auditory closed-loop stimulation of the sleep slow oscillation enhances memory. ', journal: 'Neuron, 78', rest: '(3), 545–553. ', url: 'https://doi.org/10.1016/j.neuron.2013.03.006' },
];

function Science({ onNavigate }) {
  const [step, setStep] = useState(0);
  const [topic, setTopic] = useState('All');
  const [openMyth, setOpenMyth] = useState(null);
  const [noise, setNoise] = useState('pink');
  const pickedNoise = NOISES.find((n) => n.id === noise);

  const shown = topic === 'All' ? STUDIES : STUDIES.filter((s) => s.topic === topic);
  const current = PATH[step];

  return (
    <section className="sci-wrap">
      <p className="eyebrow">The research</p>
      <h1 className="page-title">Science Behind</h1>
      <p className="page-subtitle">
        Discover how sound can calm the mind, help the nervous system shift into rest mode, and
        support better sleep, and what the research really says.
      </p>

      {/* Key facts */}
      <div className="sci-facts">
        <div className="sci-fact">
          <b>Whole brain</b>
          <span>Music activates hearing, emotion, memory and movement areas all at once (Budson, 2020)</span>
        </div>
        <div className="sci-fact">
          <b>25–60 min</b>
          <span>of daily music listening was used in studies that found better sleep quality</span>
        </div>
        <div className="sci-fact">
          <b>Rest mode</b>
          <span>Safe, steady sounds can help switch on the body's "rest and digest" system</span>
        </div>
        <div className="sci-fact">
          <b>Low volume</b>
          <span>Calming sound works best quiet, and quiet listening protects your hearing</span>
        </div>
      </div>

      {/* Interactive path */}
      <div className="sci-section">
        <p className="sci-eyebrow">From ear to calm</p>
        <h2>How a calming sound reaches your body</h2>
        <p className="sci-lead">Tap each step to follow a sound, like soft rain, on its way through you.</p>

        <div className="sci-path" role="tablist" aria-label="Steps from ear to calm">
          {PATH.map((p, i) => (
            <button
              key={p.title}
              role="tab"
              aria-selected={step === i}
              aria-controls="sci-path-panel"
              className={`sci-step ${step === i ? 'is-on' : ''} ${i < step ? 'is-done' : ''}`}
              onClick={() => setStep(i)}
            >
              <span className="sci-badge">{i + 1}</span>
              <span className="sci-step-title">{p.title}</span>
            </button>
          ))}
        </div>

        <div className="sci-panel" id="sci-path-panel" role="tabpanel" aria-live="polite">
          <p className="sci-eyebrow">Step {step + 1} of {PATH.length}</p>
          <h3>{current.short}</h3>
          <p>{current.text}</p>
          <div className="sci-panel-nav">
            <button className="sci-btn ghost" onClick={() => setStep((s) => s - 1)} disabled={step === 0}>
              Back
            </button>
            <button className="sci-btn" onClick={() => setStep((s) => s + 1)} disabled={step === PATH.length - 1}>
              Next step
            </button>
          </div>
        </div>
      </div>

      {/* Research */}
      <div className="sci-section">
        <p className="sci-eyebrow">What studies found</p>
        <h2>The evidence, in plain words</h2>
        <p className="sci-lead">Each finding is labeled by how strong the evidence is, so you know what to expect.</p>

        <div className="sci-chips" role="group" aria-label="Filter by topic">
          {TOPICS.map((t) => (
            <button
              key={t}
              className={`sci-chip ${topic === t ? 'is-on' : ''}`}
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="sci-grid">
          {shown.map((s) => (
            <article key={s.title} className="sci-card">
              <div className="sci-card-top">
                <span className="sci-topic">{s.topic}</span>
                <span className={`sci-strength ${s.strength}`}>{STRENGTH[s.strength]}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <p className="sci-source">{s.source}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Noise colors */}
      <div className="sci-section">
        <p className="sci-eyebrow">Noise colors</p>
        <h2>White, pink or brown noise?</h2>
        <p className="sci-lead">
          The "color" of a noise describes how its energy is spread across low and high sounds.
          Some people find steady noise helps them fall asleep, but the research is still mixed (Catanese, 2025).
        </p>
        <div className="sci-chips" role="group" aria-label="Choose a noise color">
          {NOISES.map((n) => (
            <button
              key={n.id}
              className={`sci-chip ${noise === n.id ? 'is-on' : ''}`}
              aria-pressed={noise === n.id}
              onClick={() => setNoise(n.id)}
            >
              <span className={`sci-dot ${n.id}`} aria-hidden="true" />
              {n.name}
            </button>
          ))}
        </div>
        <div className="sci-panel sci-noise" aria-live="polite">
          <h3>{pickedNoise.name}</h3>
          <dl>
            <dt>Sounds like</dt>
            <dd>{pickedNoise.sound}</dd>
            <dt>How it works</dt>
            <dd>{pickedNoise.how}</dd>
            <dt>Best for</dt>
            <dd>{pickedNoise.best}</dd>
          </dl>
          <p className="sci-tip">
            Tip: keep it no louder than a background conversation, and try a timer so it plays only while you fall asleep.
          </p>
        </div>
      </div>

      {/* Myths */}
      <div className="sci-section">
        <p className="sci-eyebrow">Myth or fact</p>
        <h2>Common questions about sound and the brain</h2>
        <div className="sci-myths">
          {MYTHS.map((m, i) => {
            const open = openMyth === i;
            return (
              <div key={m.myth} className={`sci-myth ${open ? 'is-open' : ''}`}>
                <button
                  className="sci-myth-q"
                  aria-expanded={open}
                  aria-controls={`sci-myth-${i}`}
                  onClick={() => setOpenMyth(open ? null : i)}
                >
                  <span className="sci-tag">Myth</span>
                  <span>{m.myth}</span>
                  <span className="sci-plus" aria-hidden="true">{open ? '−' : '+'}</span>
                </button>
                {open && (
                  <p className="sci-myth-a" id={`sci-myth-${i}`}>
                    <span className="sci-tag fact">Fact</span>
                    {m.fact}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="sci-callout">
        <strong>Relaxation support, not treatment.</strong> Neuromind is built on research about sound,
        stress and sleep, but it is not a medical product and results differ from person to person.
        For ongoing sleep, stress, hearing or health problems, talk with a healthcare professional.
      </div>

      {/* References */}
      <div className="sci-section">
        <p className="sci-eyebrow">Sources</p>
        <h2>References</h2>
        <ol className="sci-refs">
          {REFERENCES.map((r) => (
            <li key={r.text}>
              {r.text}
              <i>{r.journal}</i>
              {r.rest}
              {r.url && (
                <a href={r.url} target="_blank" rel="noreferrer">{r.url}</a>
              )}
            </li>
          ))}
        </ol>
      </div>

      {onNavigate && (
        <div className="sci-closing">
          <h2>Put the science into practice</h2>
          <p>Build your own calming mix with rain, ocean waves and binaural beats.</p>
          <button className="sci-btn light" onClick={() => onNavigate('Sound Studio')}>
            Open Sound Studio
          </button>
        </div>
      )}
    </section>
  );
}

export default Science;
