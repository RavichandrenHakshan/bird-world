'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeftRight,
  Feather,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BirdFlightEngine } from '@/game/engine';
import { GAME_SETTINGS, GAME_STATES } from '@/game/settings';
import {
  DEFAULT_BIRD_ID,
  SELECTED_BIRD_STORAGE_KEY,
  getPlayableBirdById,
} from '@/game/birds/birdData';
import {
  playBirdSelectionCall,
  stopAllBirdAudio,
  toggleBirdCallPreview,
} from '@/game/birds/birdAudio';
import { audioManager } from '@/game/audio/audioManager';
import BirdSelector from '@/components/game/BirdSelector';
import GameMenu from '@/components/game/GameMenu';
import GameOver from '@/components/game/GameOver';
import GameControls from '@/components/game/GameControls';

/**
 * Full Bird Flight Challenge experience combining:
 * 1. Real-world Bird Species Selector (8 distinct species with authentic calls & live animations)
 * 2. HTML5 Canvas Gameplay Stage preserving the selected bird across restarts
 */
export default function GameCanvas() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  const [view, setView] = useState('select'); // 'select' | 'play'
  const [selectedBirdId, setSelectedBirdId] = useState(DEFAULT_BIRD_ID);
  const [gameState, setGameState] = useState(GAME_STATES.READY);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);
  const [paused, setPaused] = useState(false);

  const [audioState, setAudioState] = useState({
    enabled: true,
    flightSoundEnabled: true,
    volume: 0.75,
    playingBirdId: null,
  });

  // Restore saved bird selection & subscribe to audio manager state
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SELECTED_BIRD_STORAGE_KEY);
      if (saved) {
        setSelectedBirdId(getPlayableBirdById(saved).id);
      }
    } catch {
      // Ignore storage access errors
    }

    setAudioState(audioManager.getState());
    const unsubscribe = audioManager.subscribe((next) => setAudioState(next));

    return () => {
      unsubscribe();
      stopAllBirdAudio();
    };
  }, []);

  const selectedBird = getPlayableBirdById(selectedBirdId);

  // Initialize Canvas Engine whenever entering the 'play' view
  useEffect(() => {
    if (view !== 'play') return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = GAME_SETTINGS.width * dpr;
    canvas.height = GAME_SETTINGS.height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const engine = new BirdFlightEngine(
      canvas,
      {
        onStateChange: (nextState) => {
          setGameState(nextState);
          if (nextState === GAME_STATES.PLAYING) {
            setIsNewBest(false);
          }
        },
        onScoreChange: (nextScore, nextBest, achievedNewBest) => {
          setScore(nextScore);
          setBestScore(nextBest);
          if (achievedNewBest) setIsNewBest(true);
        },
        onGameOver: (finalScore, finalBest) => {
          setScore(finalScore);
          setBestScore(finalBest);
        },
        onPauseChange: (isPaused) => {
          setPaused(isPaused);
        },
      },
      selectedBirdId
    );

    engineRef.current = engine;
    setGameState(GAME_STATES.READY);
    setScore(0);
    setPaused(false);
    setBestScore(engine.bestScore);
    engine.startLoop();

    function handleVisibilityChange() {
      if (document.hidden) {
        engine.pause();
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      engine.stopLoop();
      stopAllBirdAudio();
      engineRef.current = null;
    };
  }, [view, selectedBirdId]);

  const handleSelectBird = useCallback((birdId) => {
    const valid = getPlayableBirdById(birdId).id;
    setSelectedBirdId(valid);
    try {
      window.localStorage.setItem(SELECTED_BIRD_STORAGE_KEY, valid);
    } catch {
      // Ignore
    }
    engineRef.current?.setSelectedBird(valid);
    // Play authentic bird call when the player selects the bird (stops previous audio first)
    playBirdSelectionCall(valid);
  }, []);

  const handleListenBird = useCallback((birdId) => {
    toggleBirdCallPreview(birdId);
  }, []);

  const handleToggleSound = useCallback((enabled) => {
    audioManager.setEnabled(enabled);
  }, []);

  const handleToggleFlightSound = useCallback((enabled) => {
    audioManager.setFlightSoundEnabled(enabled);
  }, []);

  const handleVolumeChange = useCallback((val) => {
    audioManager.setVolume(val);
  }, []);

  const handleEnterGame = useCallback(() => {
    stopAllBirdAudio();
    setView('play');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleReturnToSelector = useCallback(() => {
    stopAllBirdAudio();
    engineRef.current?.resetToReady();
    setView('select');
  }, []);

  const handleStart = useCallback(() => {
    setIsNewBest(false);
    engineRef.current?.setSelectedBird(selectedBirdId);
    engineRef.current?.startGame();
  }, [selectedBirdId]);

  const handleFlap = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (engine.state === GAME_STATES.GAME_OVER) return;
    engine.flap();
  }, []);

  const handleTogglePause = useCallback(() => {
    const engine = engineRef.current;
    if (!engine || engine.state !== GAME_STATES.PLAYING) return;
    if (engine.paused) {
      engine.resume();
    } else {
      engine.pause();
    }
  }, []);

  // Keyboard controls active when in gameplay view
  useEffect(() => {
    if (view !== 'play') return undefined;

    function onKeyDown(e) {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (e.repeat) return;
        const engine = engineRef.current;
        if (!engine) return;
        if (engine.state === GAME_STATES.GAME_OVER) {
          engine.startGame();
        } else {
          engine.flap();
        }
      } else if (e.code === 'KeyP') {
        handleTogglePause();
      } else if (
        e.code === 'KeyR' &&
        engineRef.current?.state === GAME_STATES.GAME_OVER
      ) {
        engineRef.current.startGame();
      }
    }

    window.addEventListener('keydown', onKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, handleTogglePause]);

  if (view === 'select') {
    return (
      <BirdSelector
        selectedBirdId={selectedBirdId}
        audioState={audioState}
        onSelectBird={handleSelectBird}
        onListenBird={handleListenBird}
        onToggleSound={handleToggleSound}
        onVolumeChange={handleVolumeChange}
        onStartFlight={handleEnterGame}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left/Center: Interactive Canvas Stage */}
      <div className="lg:col-span-7">
        <div className="w-full max-w-[480px] mx-auto space-y-5">
          {/* Active Bird Pill + Return to Selection */}
          <div className="flex items-center justify-between gap-3 bg-white border border-forest-900/10 rounded-2xl px-4 py-2.5 shadow-sm">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={selectedBird.photoUrl}
                alt={selectedBird.name}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-forest-900/15 shrink-0"
              />
              <div className="min-w-0 leading-tight">
                <p className="font-serif font-bold text-sm text-forest-950 truncate">
                  {selectedBird.name}
                </p>
                <p className="font-serif italic text-[11px] text-forest-700 truncate">
                  {selectedBird.scientificName}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReturnToSelector}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest-50 hover:bg-forest-900 text-forest-900 hover:text-white text-xs font-semibold transition-colors shrink-0"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Change Bird</span>
            </button>
          </div>

          {/* Main Canvas Stage */}
          <div
            className="bf-stage-shell mx-auto"
            onPointerDown={(e) => {
              if (e.target.closest('button') || e.target.closest('a')) return;
              e.preventDefault();
              handleFlap();
            }}
          >
            <canvas
              ref={canvasRef}
              className="bf-canvas"
              aria-label={`Bird Flight Challenge playing as ${selectedBird.name}`}
            />

            {/* Top-Right HUD Controls */}
            <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSound(!audioState.enabled);
                }}
                className="bf-hud-btn"
                aria-label={audioState.enabled ? 'Turn sound off' : 'Turn sound on'}
                title={audioState.enabled ? 'Sound ON' : 'Sound OFF'}
              >
                {audioState.enabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>

              {gameState === GAME_STATES.PLAYING && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTogglePause();
                    }}
                    className="bf-hud-btn"
                    aria-label={paused ? 'Resume game' : 'Pause game'}
                    title={paused ? 'Resume' : 'Pause'}
                  >
                    {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStart();
                    }}
                    className="bf-hud-btn"
                    aria-label="Restart game"
                    title="Restart"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {/* Live Score Counter */}
            {gameState === GAME_STATES.PLAYING && (
              <div className="bf-score-pill" aria-live="polite">
                {score}
              </div>
            )}

            {/* Start Screen Overlay showing Selected Bird */}
            {gameState === GAME_STATES.READY && (
              <GameMenu
                selectedBird={selectedBird}
                bestScore={bestScore}
                onStart={handleStart}
                onChangeBird={handleReturnToSelector}
              />
            )}

            {/* Paused Overlay */}
            {gameState === GAME_STATES.PLAYING && paused && (
              <div className="bf-overlay">
                <div className="bf-card space-y-4">
                  <h2 className="font-serif text-2xl font-bold text-forest-950">
                    Flight Paused
                  </h2>
                  <p className="text-xs text-forest-700">
                    Tap Resume or press Space to keep flying as {selectedBird.name}.
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      engineRef.current?.resume();
                    }}
                    className="bf-play-btn"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Resume Flight</span>
                  </button>
                </div>
              </div>
            )}

            {/* Game Over Screen */}
            {gameState === GAME_STATES.GAME_OVER && (
              <GameOver
                selectedBird={selectedBird}
                score={score}
                bestScore={bestScore}
                isNewBest={isNewBest}
                onRestart={handleStart}
                onChangeBird={handleReturnToSelector}
              />
            )}
          </div>

          <GameControls
            onFlap={handleFlap}
            disabled={gameState === GAME_STATES.GAME_OVER}
          />
        </div>
      </div>

      {/* Right Sidebar: Audio Controls & Selected Species Card */}
      <aside className="lg:col-span-5 space-y-5">
        {/* Audio Controls Panel */}
        <div className="bg-white border border-forest-900/10 rounded-3xl p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-forest-950">
              Bird Audio Controls
            </h2>
            <button
              type="button"
              onClick={() => handleToggleSound(!audioState.enabled)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                audioState.enabled
                  ? 'bg-forest-900 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {audioState.enabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5" /> Sound ON
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" /> Sound OFF
                </>
              )}
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between gap-3">
              <span className="font-semibold text-forest-800">Volume</span>
              <div className="flex items-center gap-2 flex-1 max-w-[200px]">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={audioState.volume}
                  disabled={!audioState.enabled}
                  onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                  className="w-full accent-forest-800 disabled:opacity-40"
                />
                <span className="w-9 text-right tabular-nums text-forest-700 font-semibold">
                  {Math.round(audioState.volume * 100)}%
                </span>
              </div>
            </label>

            <label className="flex items-center justify-between gap-3 pt-2 border-t border-forest-900/10 cursor-pointer">
              <span className="font-semibold text-forest-800">
                Play authentic bird calls during flight
              </span>
              <input
                type="checkbox"
                checked={audioState.flightSoundEnabled}
                disabled={!audioState.enabled}
                onChange={(e) => handleToggleFlightSound(e.target.checked)}
                className="w-4 h-4 accent-forest-800 rounded"
              />
            </label>
          </div>
        </div>

        {/* Selected Species Info Card */}
        <div className="bg-forest-900 text-cream-100 rounded-3xl overflow-hidden shadow-editorial">
          <div className="aspect-[16/9] relative bg-forest-950">
            <img
              src={selectedBird.photoUrl}
              alt={`${selectedBird.name} real photograph`}
              className="w-full h-full object-cover object-[center_22%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-transparent to-transparent" />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-forest-950/80 text-ochre-400 text-[10px] font-bold uppercase tracking-wider">
              {selectedBird.region}
            </span>
          </div>
          <div className="p-6 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-ochre-400 flex items-center gap-1.5">
              <Feather className="w-3.5 h-3.5" />
              Currently Flying
            </p>
            <h3 className="font-serif text-2xl font-bold text-white">
              {selectedBird.name}
            </h3>
            <p className="font-serif italic text-xs text-forest-200">
              {selectedBird.scientificName}
            </p>
            <p className="text-xs sm:text-sm text-forest-100/90 leading-relaxed pt-1">
              {selectedBird.tagline}
            </p>
            <p className="text-[11px] text-forest-300 pt-1">
              {selectedBird.soundCredit}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                type="button"
                onClick={() => handleListenBird(selectedBird.id)}
                disabled={!audioState.enabled}
                className="px-4 py-2 rounded-full bg-ochre-400 hover:bg-amber-400 text-forest-950 text-xs font-bold transition-colors disabled:opacity-40"
              >
                {audioState.playingBirdId === selectedBird.id
                  ? 'Stop Bird Call'
                  : 'Hear Real Call'}
              </button>
              <Link
                href={`/bird/${selectedBird.speciesSlug}`}
                className="text-xs font-semibold text-cream-200 hover:text-white underline underline-offset-4"
              >
                Explore Species Profile →
              </Link>
            </div>
          </div>
        </div>

        {/* Fair Gameplay Note */}
        <div className="bg-white border border-forest-900/10 rounded-3xl p-5 space-y-2 shadow-sm">
          <h3 className="font-serif text-base font-bold text-forest-950 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-ochre-500" />
            Fair Physics Across All 8 Birds
          </h3>
          <p className="text-xs text-forest-800/80 leading-relaxed">
            Every species features its own bespoke illustration, wingbeat tempo, and
            real-world call while sharing identical gravity and hitbox fairness so you
            can compete with any bird you love.
          </p>
        </div>
      </aside>
    </div>
  );
}
