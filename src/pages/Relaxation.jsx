import { useState, useEffect, useRef, useMemo } from 'react';
import './Relaxation.css';

/* ------------------------------------------------------------------ */
/*  Data – audio files live in /public/audio/                         */
/*  Each file is named after the sound's id, e.g. rainfall.wav        */
/* ------------------------------------------------------------------ */

const CATEGORIES = [
  'After-Work Unwind',
  'Deep Sleep',
  'Stress Relief Breaks',
  'Guided Relaxation',
  'Nature Soundscapes',
];

const DURATION_FILTERS = [
  { id: 'all', label: 'All durations' },
  { id: 'under5', label: 'Under 5 min' },
  { id: '5to15', label: '5–15 min' },
  { id: '15to30', label: '15–30 min' },
  { id: '30plus', label: '30+ min' },
];

const EXPERIENCES = [
  // Featured
  {
    id: 'unwind-after-work',
    title: 'Unwind After Work',
    description: 'Gentle ambient music and soft nature tones to help you leave the day behind.',
    category: 'After-Work Unwind',
    duration: 10,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
    audioSrc: '/audio/unwind-after-work.wav',
    featured: true,
  },
  {
    id: 'rainy-night-sleep',
    title: 'Rainy Night Sleep',
    description: 'Steady rainfall and distant thunder for deep, uninterrupted rest.',
    category: 'Deep Sleep',
    duration: 60,
    image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=600&q=80',
    audioSrc: '/audio/rainy-night-sleep.wav',
    featured: true,
  },
  {
    id: 'reset-your-mind',
    title: 'Reset Your Mind',
    description: 'A short guided breathing session to clear mental clutter in five minutes.',
    category: 'Stress Relief Breaks',
    duration: 5,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
    audioSrc: '/audio/reset-your-mind.wav',
    featured: true,
  },
  {
    id: 'forest-escape',
    title: 'Forest Escape',
    description: 'Immersive woodland ambience with soft birdsong and rustling leaves.',
    category: 'Nature Soundscapes',
    duration: 15,
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80',
    audioSrc: '/audio/forest-escape.wav',
    featured: true,
  },

  // After-Work Unwind
  {
    id: 'soft-ambient-dusk',
    title: 'Soft Ambient Dusk',
    description: 'Warm pads and distant evening birds to ease the transition home.',
    category: 'After-Work Unwind',
    duration: 12,
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600&q=80',
    audioSrc: '/audio/soft-ambient-dusk.wav',
  },
  {
    id: 'evening-breeze',
    title: 'Evening Breeze',
    description: 'Light wind through trees mixed with gentle piano phrases.',
    category: 'After-Work Unwind',
    duration: 18,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    audioSrc: '/audio/evening-breeze.wav',
  },

  // Deep Sleep
  {
    id: 'ocean-night',
    title: 'Ocean Night',
    description: 'Slow rolling waves under a quiet night sky.',
    category: 'Deep Sleep',
    duration: 45,
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600&q=80',
    audioSrc: '/audio/ocean-night.wav',
  },
  {
    id: 'nighttime-ambience',
    title: 'Nighttime Ambience',
    description: 'Soft cricket chorus and distant low tones for deep sleep.',
    category: 'Deep Sleep',
    duration: 90,
    image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=600&q=80',
    audioSrc: '/audio/nighttime-ambience.wav',
  },
  {
    id: 'gentle-sleep-music',
    title: 'Gentle Sleep Music',
    description: 'Slow, repeating melodic phrases designed for bedtime.',
    category: 'Deep Sleep',
    duration: 40,
    image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&q=80',
    audioSrc: '/audio/gentle-sleep-music.wav',
  },

  // Stress Relief Breaks
  {
    id: 'three-minute-reset',
    title: '3-Minute Reset',
    description: 'Quick body scan and breath focus for a mid-day pause.',
    category: 'Stress Relief Breaks',
    duration: 3,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
    audioSrc: '/audio/three-minute-reset.wav',
  },
  {
    id: 'five-minute-breath',
    title: '5-Minute Breathing',
    description: 'Simple box-breathing guidance you can do at your desk.',
    category: 'Stress Relief Breaks',
    duration: 5,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
    audioSrc: '/audio/five-minute-breath.wav',
  },
  {
    id: 'ten-minute-calm',
    title: '10-Minute Calm',
    description: 'Guided mindfulness to lower stress before your next meeting.',
    category: 'Stress Relief Breaks',
    duration: 10,
    image: 'https://images.unsplash.com/photo-1499209974431-9edd3ac35811?w=600&q=80',
    audioSrc: '/audio/ten-minute-calm.wav',
  },

  // Guided Relaxation
  {
    id: 'guided-breathing',
    title: 'Guided Breathing',
    description: 'Slow inhale-exhale cycles with soft voice guidance.',
    category: 'Guided Relaxation',
    duration: 8,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
    audioSrc: '/audio/guided-breathing.wav',
  },
  {
    id: 'body-relaxation',
    title: 'Body Relaxation',
    description: 'Progressive muscle release from head to toe.',
    category: 'Guided Relaxation',
    duration: 15,
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&q=80',
    audioSrc: '/audio/body-relaxation.wav',
  },
  {
    id: 'mindfulness-session',
    title: 'Mindfulness Session',
    description: 'Open awareness practice for everyday calm.',
    category: 'Guided Relaxation',
    duration: 12,
    image: 'https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=600&q=80',
    audioSrc: '/audio/mindfulness-session.wav',
  },

  // Nature Soundscapes
  {
    id: 'rainfall',
    title: 'Rainfall',
    description: 'Steady, natural rain on leaves and soft ground.',
    category: 'Nature Soundscapes',
    duration: 30,
    image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=600&q=80',
    audioSrc: '/audio/rainfall.wav',
  },
  {
    id: 'forest-ambience',
    title: 'Forest Ambience',
    description: 'Deep woodland with distant birds and a light breeze.',
    category: 'Nature Soundscapes',
    duration: 25,
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80',
    audioSrc: '/audio/forest-ambience.wav',
  },
  {
    id: 'ocean-waves',
    title: 'Ocean Waves',
    description: 'Rhythmic shore waves for focus or rest.',
    category: 'Nature Soundscapes',
    duration: 20,
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600&q=80',
    audioSrc: '/audio/ocean-waves.wav',
  },
  {
    id: 'birds-chirping',
    title: 'Birds Chirping',
    description: 'Morning chorus in a quiet meadow.',
    category: 'Nature Soundscapes',
    duration: 15,
    image: 'https://images.unsplash.com/photo-1444927714506-8492d94b4e3d?w=600&q=80',
    audioSrc: '/audio/birds-chirping.wav',
  },
];

/* ------------------------------------------------------------------ */

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function durationMatches(duration, filterId) {
  if (filterId === 'all') return true;
  if (filterId === 'under5') return duration < 5;
  if (filterId === '5to15') return duration >= 5 && duration <= 15;
  if (filterId === '15to30') return duration > 15 && duration <= 30;
  if (filterId === '30plus') return duration > 30;
  return true;
}

export default function Relaxation() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [durationFilter, setDurationFilter] = useState('all');
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('neuromind-favorites') || '[]');
    } catch {
      return [];
    }
  });

  const [current, setCurrent] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);

  // Which audio files are actually in /public/audio (true = found, false = missing)
  const [available, setAvailable] = useState({});

  const audioRef = useRef(null);

  // Persist favorites
  useEffect(() => {
    localStorage.setItem('neuromind-favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Check which audio files exist, so missing ones show "Audio pending"
  useEffect(() => {
    let cancelled = false;
    EXPERIENCES.forEach((exp) => {
      fetch(exp.audioSrc, { method: 'HEAD' })
        .then((res) => {
          // A missing file comes back as the site's HTML page, so treat HTML as "not found"
          const type = res.headers.get('content-type') || '';
          const found = res.ok && !type.includes('text/html');
          if (!cancelled) setAvailable((prev) => ({ ...prev, [exp.id]: found }));
        })
        .catch(() => {
          if (!cancelled) setAvailable((prev) => ({ ...prev, [exp.id]: false }));
        });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const isMissing = (exp) => available[exp.id] === false;

  // Audio element event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };
    const onLoaded = () => {
      setDuration(audio.duration || 0);
      if (current) setAvailable((prev) => ({ ...prev, [current.id]: true }));
    };
    const onEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    };
    const onError = () => {
      setIsPlaying(false);
      if (current) setAvailable((prev) => ({ ...prev, [current.id]: false }));
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, [current]);

  // Volume
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const filtered = useMemo(() => {
    return EXPERIENCES.filter((item) => {
      const matchesSearch =
        !search ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'all' || item.category === category;
      const matchesDuration = durationMatches(item.duration, durationFilter);
      return matchesSearch && matchesCategory && matchesDuration;
    });
  }, [search, category, durationFilter]);

  const featured = EXPERIENCES.filter((e) => e.featured);

  function toggleFavorite(id) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }

  function playExperience(exp) {
    if (current?.id === exp.id) {
      togglePlay();
      return;
    }
    setCurrent(exp);
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);

    // Small delay so the new src is set
    setTimeout(() => {
      const audio = audioRef.current;
      if (audio && exp.audioSrc) {
        audio.src = exp.audioSrc;
        audio.load();
        audio.play().then(() => setIsPlaying(true)).catch(() => {});
      } else {
        setIsPlaying(false);
      }
    }, 50);
  }

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio || !current?.audioSrc) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }

  function handleSeek(e) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    audio.currentTime = pct * duration;
  }

  function restart() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setProgress(0);
    setCurrentTime(0);
    if (!isPlaying && current?.audioSrc) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }

  return (
    <div className="relaxation-page">
      {/* Hidden audio element */}
      <audio ref={audioRef} preload="metadata" loop />

      {/* Header */}
      <header className="rl-header">
        <div className="rl-header-text">
          <h1>Relaxation Library</h1>
          <p className="rl-subtitle">
            Find your moment of calm. Explore guided experiences designed to help you unwind, recharge, and rest.
          </p>
        </div>
        <div className="rl-header-visual" aria-hidden="true">
          <div className="rl-visual-circle" />
        </div>
      </header>

      {/* Featured */}
      <section className="rl-section">
        <h2 className="rl-section-title">Featured experiences</h2>
        <div className="rl-featured-grid">
          {featured.map((exp) => (
            <article key={exp.id} className="rl-featured-card">
              <div className="rl-featured-image" style={{ backgroundImage: `url(${exp.image})` }}>
                <button
                  className="rl-play-btn"
                  onClick={() => playExperience(exp)}
                  aria-label={`Play ${exp.title}`}
                >
                  {current?.id === exp.id && isPlaying ? (
                    <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  )}
                </button>
              </div>
              <div className="rl-featured-body">
                <h3>{exp.title}</h3>
                <p>{exp.description}</p>
                <div className="rl-card-meta">
                  <span>{exp.duration} min</span>
                  {isMissing(exp) && <span className="rl-audio-note">Audio pending</span>}
                  <button
                    className={`rl-fav-btn ${favorites.includes(exp.id) ? 'active' : ''}`}
                    onClick={() => toggleFavorite(exp.id)}
                    aria-label={favorites.includes(exp.id) ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    <svg viewBox="0 0 24 24" fill={favorites.includes(exp.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="rl-filters">
        <div className="rl-search-wrap">
          <svg className="rl-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="search"
            placeholder="Search sessions…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rl-search"
          />
        </div>

        <div className="rl-filter-row">
          <div className="rl-pills">
            <button
              className={`rl-pill ${category === 'all' ? 'active' : ''}`}
              onClick={() => setCategory('all')}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`rl-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            className="rl-duration-select"
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
            aria-label="Filter by duration"
          >
            {DURATION_FILTERS.map((f) => (
              <option key={f.id} value={f.id}>{f.label}</option>
            ))}
          </select>
        </div>
      </section>

      {/* Results */}
      <section className="rl-section">
        <h2 className="rl-section-title">
          {category === 'all' ? 'All experiences' : category}
          <span className="rl-count">{filtered.length}</span>
        </h2>

        {filtered.length === 0 ? (
          <p className="rl-empty">No sessions match your filters. Try adjusting search or duration.</p>
        ) : (
          <div className="rl-grid">
            {filtered.map((exp) => (
              <article key={exp.id} className="rl-card">
                <div className="rl-card-image" style={{ backgroundImage: `url(${exp.image})` }}>
                  <button
                    className="rl-play-btn small"
                    onClick={() => playExperience(exp)}
                    aria-label={`Play ${exp.title}`}
                  >
                    {current?.id === exp.id && isPlaying ? (
                      <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                    )}
                  </button>
                </div>
                <div className="rl-card-body">
                  <div className="rl-card-top">
                    <span className="rl-category-tag">{exp.category}</span>
                    <button
                      className={`rl-fav-btn ${favorites.includes(exp.id) ? 'active' : ''}`}
                      onClick={() => toggleFavorite(exp.id)}
                      aria-label={favorites.includes(exp.id) ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      <svg viewBox="0 0 24 24" fill={favorites.includes(exp.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>
                  </div>
                  <h3>{exp.title}</h3>
                  <p>{exp.description}</p>
                  <div className="rl-card-meta">
                    <span>{exp.duration} min</span>
                    {isMissing(exp) && <span className="rl-audio-note">Audio pending</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Sticky player */}
      {current && (
        <div className="rl-player">
          <div className="rl-player-info">
            <div
              className="rl-player-thumb"
              style={{ backgroundImage: `url(${current.image})` }}
            />
            <div>
              <strong>{current.title}</strong>
              <span>{current.category} · {current.duration} min</span>
            </div>
          </div>

          <div className="rl-player-controls">
            <button onClick={restart} aria-label="Restart" className="rl-ctrl-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 4v6h6" /><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
              </svg>
            </button>

            <button
              onClick={togglePlay}
              className="rl-ctrl-btn play"
              aria-label={isPlaying ? 'Pause' : 'Play'}
              disabled={isMissing(current)}
            >
              {isPlaying ? (
                <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>

            <div className="rl-progress-wrap">
              <span className="rl-time">{formatTime(currentTime)}</span>
              <div className="rl-progress-bar" onClick={handleSeek}>
                <div className="rl-progress-fill" style={{ width: `${progress}%` }} />
              </div>
              <span className="rl-time">{formatTime(duration || current.duration * 60)}</span>
            </div>
          </div>

          <div className="rl-player-volume">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Volume"
            />
          </div>

          {isMissing(current) && (
            <p className="rl-player-note">
              This sound isn't available yet. Add <code>{current.id}.wav</code> to <code>/public/audio/</code> to play it.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
