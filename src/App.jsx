import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import FlowerScene, { DURATION_INTRO } from './scene/FlowerScene.jsx';
import { TOTAL_SENTENCES, TOTAL_LANGUAGES } from './data/languageData.js';
import { createAmbientAudio } from './audio/ambientAudio.js';

const COPY = {
  kz: {
    eyebrow: '117 тіл · 32 000 сөз',
    forYou: (name) => `Саған арналады, ${name}`,
    hint: 'дыбысты қосып, Play батырмасын бас',
    sentencesLabel: 'сөйлем',
    languagesLabel: 'тіл',
    phases: [
      { id: 'bud', label: 'бүршік', start: 0.0 },
      { id: 'stem', label: 'сабақ', start: 2.8 },
      { id: 'bloom', label: 'гүл', start: 5.2 },
      { id: 'you', label: 'сен', start: 20.2 },
      { id: 'quote', label: 'сөз', start: 27.2 },
    ],
    quoteLine1: '117 тілде 32 000 рет «Мен сені жақсы көремін» —',
    quoteLine2: 'бірақ бұл да аздық етеді',
    rotateHint: '360° — саусақпен айналдырып, жақындатуға болады',
    replay: 'Қайта көру',
  },
  ru: {
    eyebrow: '117 языков · 32 000 фраз',
    forYou: (name) => `Для тебя, ${name}`,
    hint: 'включи звук и нажми Play',
    sentencesLabel: 'sentences',
    languagesLabel: 'languages',
    phases: [
      { id: 'bud', label: 'bud', start: 0.0 },
      { id: 'stem', label: 'stem', start: 2.8 },
      { id: 'bloom', label: 'bloom', start: 5.2 },
      { id: 'you', label: 'you', start: 20.2 },
      { id: 'quote', label: 'quote', start: 27.2 },
    ],
    quoteLine1: '32 000 раз «Я тебя люблю» на 117 языках —',
    quoteLine2: 'и всё равно этого мало',
    rotateHint: '360° — можно покрутить и приблизить пальцами',
    replay: 'Смотреть сначала',
  },
};

function easeOutCubic(t) {
  const f = 1 - t;
  return 1 - f * f * f;
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
      <path d="M7.5 5.2v13.6a.9.9 0 0 0 1.38.76l10.9-6.8a.9.9 0 0 0 0-1.52l-10.9-6.8A.9.9 0 0 0 7.5 5.2Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1.2" />
      <rect x="14" y="5" width="4" height="14" rx="1.2" />
    </svg>
  );
}

function SmallPlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M7 5.2v13.6a.8.8 0 0 0 1.24.67l10.6-6.8a.8.8 0 0 0 0-1.34L8.24 4.53A.8.8 0 0 0 7 5.2Z" />
    </svg>
  );
}

function VolumeIcon({ muted }) {
  if (muted) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        <path d="m16 9 5 6M21 9l-5 6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.8 5.8a9 9 0 0 1 0 12.4" />
    </svg>
  );
}

function ReplayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

export default function App() {
  const params = useMemo(() => {
    if (typeof window === 'undefined') return new URLSearchParams();
    return new URLSearchParams(window.location.search);
  }, []);

  const isCaptureMode = params.get('capture') === '1';
  const recipient = (params.get('to') || '').trim().slice(0, 48);
  const customMsg = (params.get('msg') || '').trim().slice(0, 180);
  const initialLang = params.get('lang') === 'kz' ? 'kz' : 'ru';

  const renderApiRef = useRef(null);
  const audioRef = useRef(null);
  const timeRef = useRef(0);
  const idleTimeRef = useRef(0);
  const startedRef = useRef(false);
  const pausedRef = useRef(false);
  const lastFrameRef = useRef(null);
  const readyResolveRef = useRef(null);
  const sceneReadyRef = useRef(false);

  const [lang, setLang] = useState(initialLang);
  const [started, setStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [uiTime, setUiTime] = useState(0);

  const t = COPY[lang] || COPY.ru;

  useEffect(() => {
    const audio = createAmbientAudio();
    audioRef.current = audio;
    return () => {
      audio.dispose();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!isCaptureMode) return;
    window.__READY__ = sceneReadyRef.current
      ? Promise.resolve(true)
      : new Promise((resolve) => {
          readyResolveRef.current = resolve;
        });

    window.__SET_VIEW__ = ({
      started: nextStarted = false,
      time = 0,
      yawOffset = 0,
      pitchOffset = 0,
      zoom = 1.0,
      lang: nextLang,
    } = {}) => {
      const clamped = Math.max(0, Number(time) || 0);
      startedRef.current = Boolean(nextStarted);
      timeRef.current = clamped;
      idleTimeRef.current = clamped;
      if (nextLang === 'kz' || nextLang === 'ru') setLang(nextLang);
      setStarted(Boolean(nextStarted));
      setUiTime(clamped);
      if (renderApiRef.current) {
        renderApiRef.current.renderAtTime(clamped, {
          idle: !nextStarted,
          idleTime: clamped,
          instant: true,
          yawOffset,
          pitchOffset,
          zoom,
        });
      }
      return true;
    };

    return () => {
      delete window.__SET_VIEW__;
      delete window.__READY__;
    };
  }, [isCaptureMode]);

  const handleSceneReady = useCallback(() => {
    sceneReadyRef.current = true;
    if (readyResolveRef.current) {
      readyResolveRef.current(true);
    }
  }, []);

  useEffect(() => {
    if (isCaptureMode) return;

    let rafId = 0;
    let lastUiUpdate = 0;

    const tick = (now) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now;
      const dt = Math.min(0.1, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      if (!startedRef.current) {
        idleTimeRef.current += dt;
        if (renderApiRef.current) {
          renderApiRef.current.renderAtTime(0, {
            idle: true,
            idleTime: idleTimeRef.current,
          });
        }
      } else {
        if (!pausedRef.current) {
          timeRef.current += dt;
          if (audioRef.current) {
            audioRef.current.updateTime(timeRef.current);
          }
        }
        if (renderApiRef.current) {
          renderApiRef.current.renderAtTime(timeRef.current, { idle: false });
        }
        if (now - lastUiUpdate > 36) {
          setUiTime(timeRef.current);
          lastUiUpdate = now;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isCaptureMode]);

  const handleStart = () => {
    if (audioRef.current) audioRef.current.start();
    if (renderApiRef.current) renderApiRef.current.resetCamera();
    startedRef.current = true;
    pausedRef.current = false;
    timeRef.current = 0;
    lastFrameRef.current = null;
    setStarted(true);
    setIsPaused(false);
    setUiTime(0);
  };

  const handleReplay = () => {
    timeRef.current = 0;
    pausedRef.current = false;
    lastFrameRef.current = null;
    setIsPaused(false);
    setUiTime(0);
    if (audioRef.current) audioRef.current.restart();
    if (renderApiRef.current) {
      renderApiRef.current.resetCamera();
      renderApiRef.current.renderAtTime(0, { idle: false });
    }
  };

  const handleTogglePause = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setIsPaused(next);
    if (audioRef.current) audioRef.current.setPaused(next);
  };

  const handleToggleMute = () => {
    if (!audioRef.current) return;
    setIsMuted(audioRef.current.toggleMute());
  };

  const jumpToPhase = (sec) => {
    timeRef.current = sec;
    setUiTime(sec);
    if (renderApiRef.current) {
      renderApiRef.current.resetCamera();
      renderApiRef.current.renderAtTime(sec, { idle: false });
    }
  };

  const sentProgress = easeOutCubic(Math.min(1, uiTime / 5.2));
  const displayedSentences = Math.round(sentProgress * TOTAL_SENTENCES);
  const langProgress = easeOutCubic(Math.min(1, uiTime / 2.2));
  const displayedLanguages = Math.max(1, Math.round(langProgress * TOTAL_LANGUAGES));
  const timelinePct = Math.min(100, (uiTime / DURATION_INTRO) * 100);
  const showQuote = started && uiTime >= 27.2;

  return (
    <main className="experience">
      <FlowerScene renderApiRef={renderApiRef} onReady={handleSceneReady} />

      <div className="vignette" aria-hidden="true" />

      {/* Pre-Play Start Overlay */}
      <section className={`start-overlay ${started ? 'hidden' : ''}`} aria-hidden={started}>
        <div className="lang-pill start-lang" role="group" aria-label="Language switch">
          <button
            type="button"
            className={lang === 'kz' ? 'active' : ''}
            onClick={() => setLang('kz')}
          >
            ҚАЗ
          </button>
          <button
            type="button"
            className={lang === 'ru' ? 'active' : ''}
            onClick={() => setLang('ru')}
          >
            РУС
          </button>
        </div>

        <p className="start-eyebrow">{t.eyebrow}</p>
        {recipient && <p className="start-for">{t.forYou(recipient)}</p>}
        <h1 className="start-title">Language of Love</h1>

        <button
          type="button"
          className="play-orb"
          onClick={handleStart}
          aria-label="Play"
        >
          <span className="play-ring ring-a" aria-hidden="true" />
          <span className="play-ring ring-b" aria-hidden="true" />
          <span className="play-core">
            <PlayIcon />
          </span>
        </button>

        <p className="start-hint">{t.hint}</p>
      </section>

      {/* Minimal In-Playback HUD */}
      <header className={`top-hud ${started ? 'visible' : ''} ${showQuote ? 'soft' : ''}`}>
        <div className="hud-counters">
          <div className="hud-block">
            <span className="hud-label">{t.sentencesLabel}</span>
            <div className="hud-value-row">
              <span className="hud-value">{displayedSentences.toLocaleString('en-US')}</span>
              <span className="hud-total">/ 32,000</span>
            </div>
          </div>
          <div className="hud-block">
            <span className="hud-label">{t.languagesLabel}</span>
            <div className="hud-value-row">
              <span className="hud-value">{displayedLanguages}</span>
              <span className="hud-total">/ 117</span>
            </div>
          </div>
        </div>

        <div className="controls">
          <div className="lang-pill compact" role="group" aria-label="Language switch">
            <button
              type="button"
              className={lang === 'kz' ? 'active' : ''}
              onClick={() => setLang('kz')}
            >
              ҚАЗ
            </button>
            <button
              type="button"
              className={lang === 'ru' ? 'active' : ''}
              onClick={() => setLang('ru')}
            >
              РУС
            </button>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={handleToggleMute}
            aria-label={isMuted ? 'Sound on' : 'Mute'}
          >
            <VolumeIcon muted={isMuted} />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={handleTogglePause}
            aria-label={isPaused ? 'Play' : 'Pause'}
          >
            {isPaused ? <SmallPlayIcon /> : <PauseIcon />}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={handleReplay}
            aria-label={t.replay}
          >
            <ReplayIcon />
          </button>
        </div>
      </header>

      {/* Final Poetic Quote Overlay */}
      <section className={`quote-overlay ${showQuote ? 'visible' : ''}`} aria-live="polite">
        <div className="quote-card">
          {recipient && <p className="quote-for">{t.forYou(recipient)}</p>}
          {customMsg ? (
            <p className="quote-text">{customMsg}</p>
          ) : (
            <p className="quote-text">
              {t.quoteLine1}
              <br />
              <span>{t.quoteLine2}</span>
            </p>
          )}
          <p className="rotate-hint">{t.rotateHint}</p>
          <button type="button" className="replay-pill" onClick={handleReplay}>
            <ReplayIcon />
            <span>{t.replay}</span>
          </button>
        </div>
      </section>

      {/* Bottom delicate timeline */}
      <footer className={`bottom-hud ${started ? 'visible' : ''}`}>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${timelinePct}%` }} />
        </div>
        <div className="phase-dots">
          {t.phases.map((ph, idx) => {
            const next = t.phases[idx + 1];
            const isActive = uiTime >= ph.start && (!next || uiTime < next.start);
            const isPast = uiTime >= ph.start;
            return (
              <button
                key={ph.id}
                type="button"
                className={`phase-btn ${isActive ? 'active' : isPast ? 'past' : ''}`}
                onClick={() => jumpToPhase(ph.start)}
              >
                <span className="phase-dot" />
                <span>{ph.label}</span>
              </button>
            );
          })}
        </div>
      </footer>
    </main>
  );
}
