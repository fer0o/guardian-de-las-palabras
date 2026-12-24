import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { WIDTH, HEIGHT, WORDS_PER_LEVEL, LEVELS, BOSSES, createGame, startGame, finishTutorial, advance, typeLetter, releaseTarget, castFreeze, castShield, castHeal, castStorm, snapshot } from './game'
import { getScene } from './scenes/index'
import { draw, FREEZE_SLOT, SHIELD_SLOT, HEAL_SLOT, STORM_SLOT } from './art'
import { GAME_MODES, MAX_WORD_ERRORS, hasWordPenalty } from './gameModes'
import { MANA_MAX, MANA_PER_WORD, MANA_STREAK_BONUS, MANA_STREAK_THRESHOLD } from './mana'
import { loadProgress, saveCompletion, completedLevel, unlockedLevel } from './progress'
import { loadLeaderboard, leaderboardFor, leaderboardCategories, saveScore, MAX_PLAYER_NAME, playerName } from './leaderboard'
import { createGameAudio, loadSoundPreference, saveSoundPreference, loadMusicPreference, saveMusicPreference } from './audio'
import { FREEZE, canFreeze, SHIELD, canShield, HEAL, canHeal, STORM, canStorm, isPowerUnlocked, powerTutorialForLevel } from './powers'
import './style.css'

const POWER_KEYS = new Map([['1', castFreeze], ['2', castShield], ['3', castHeal], ['4', castStorm]])

function Icon({ name, size = 20 }) {
  const paths = {
    star: <path d="m12 3 2.6 5.5 6.1.8-4.4 4.3 1 6.1L12 16.8l-5.3 2.9 1-6.1-4.4-4.3 6.1-.8Z" />,
    heart: <path d="M20.8 8.5c0 4.4-8.8 10.2-8.8 10.2S3.2 12.9 3.2 8.5a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z" />,
    keyboard: <><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M6 9h1m3 0h1m3 0h1m3 0h.5M6 13h1m3 0h1m3 0h1m3 0h.5M8 16h8" /></>,
    pause: <><path d="M9 5v14M15 5v14" /></>,
    play: <path d="m8 5 12 7-12 7Z" />,
    restart: <><path d="M3 11a9 9 0 1 1 2 6M3 4v7h7" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    volume: <><path d="M3 9h4l5-4v14l-5-4H3Z" /><path d="M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" /></>,
    music: <><path d="M9 18V5l12-2v13" /><ellipse cx="6" cy="18" rx="3" ry="3" /><ellipse cx="18" cy="16" rx="3" ry="3" /></>,
    mute: <><path d="M3 9h4l5-4v14l-5-4H3Z" /><path d="m16 9 6 6m0-6-6 6" /></>,
    shield: <><path d="M12 2 3.5 6v6.3c0 5 5.5 8.4 8.5 9.7 3-1.3 8.5-4.7 8.5-9.7V6Z" /><path d="m8 12 3 3 5-6" /></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function BossPanel({ boss }) {
  const config = BOSSES[boss.level]
  const combo = config.combos[boss.segment] || []
  const defeated = boss.segment === config.combos.length
  return (
    <div className={boss.level === 5 ? "boss-panel dragon-panel" : "boss-panel"} aria-label={`Progreso de ${config.name}`}>
      <div className="boss-panel-title">
        <div><span className="boss-caption">{boss.level === 5 ? 'JEFE FINAL' : `JEFE DEL NIVEL ${boss.level}`}</span><h2>{config.name}</h2></div>
        <span className="boss-count">{config.combos.length - boss.segment} / {config.combos.length}</span>
      </div>
      <div className="boss-health" style={{ gridTemplateColumns: `repeat(${config.combos.length}, 1fr)` }} role="meter" aria-label={boss.level === 5 ? 'Runas del dragón' : 'Armadura del gigante'} aria-valuemin={0} aria-valuemax={config.combos.length} aria-valuenow={config.combos.length - boss.segment}>
        {config.combos.map((_, i) => <span key={i} className={i < boss.segment ? 'broken' : ''} />)}
      </div>
      <div className="boss-charge" aria-label={defeated ? config.defeatedMessage : `Carga del hechizo: ${boss.charge} de ${config.wordsPerCombo}`}>
        {defeated ? <strong>¡Todos los hechizos completados!</strong> : <>
          <span>{config.themes?.[boss.segment] || 'HECHIZO'} {boss.charge}/{config.wordsPerCombo}</span>
          {combo.map((word, i) => <span key={word} className={i < boss.charge ? 'charged' : i === boss.charge ? 'current' : ''}>{i < boss.charge ? '✓ ' : ''}{word}</span>)}
        </>}
      </div>
    </div>
  )
}

function CanvasPowerButton({ slot, label, disabled, onActivate }) {
  return (
    <button
      className="canvas-power-button"
      style={{
        left: `${slot.x / WIDTH * 100}%`,
        top: `${slot.y / HEIGHT * 100}%`,
        width: `${slot.width / WIDTH * 100}%`,
        height: `${slot.height / HEIGHT * 100}%`,
      }}
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={event => { event.stopPropagation(); onActivate() }}
    />
  )
}

function LevelSelector({ selected, unlocked, completed, onSelect }) {
  return (
    <>
      <div className="level-selection-heading">
        <span className="selection-label">NIVEL DE INICIO</span>
        <span>{completed}/{LEVELS.length} completados</span>
      </div>
      <div className="level-options" role="group" aria-label="Niveles desbloqueados">
        {LEVELS.map((_, index) => {
          const level = index + 1
          const locked = level > unlocked
          const done = level <= completed
          return (
            <button key={level} disabled={locked} aria-pressed={selected === level}
              title={getScene(level).name}
              aria-label={`Nivel ${level}, ${getScene(level).name}, ${locked ? 'bloqueado' : done ? 'completado' : 'disponible'}`}
              className={`level-option${selected === level ? ' selected' : ''}${done ? ' completed' : ''}`}
              onClick={() => onSelect(level)}>
              <strong>{level}</strong>
              <small>{locked ? <Icon name="lock" size={13} /> : done ? '✓ Hecho' : 'Disponible'}</small>
            </button>
          )
        })}
      </div>
    </>
  )
}

function leaderboardLabel(category) {
  return `${GAME_MODES[category.variant].label} · ${category.mode === 'calm' ? 'Tranquilo' : 'Aventura'} · Desde nivel ${category.startLevel}`
}

function LeaderboardTable({ ranking, highlightId }) {
  return (
    <div className="leaderboard-table-wrap">
      <table className="leaderboard-table">
        <caption className="sr-only">Los diez mejores récords de esta categoría</caption>
        <thead><tr><th>#</th><th>Nombre</th><th>Puntos</th><th>Combo</th></tr></thead>
        <tbody>
          {ranking.length ? ranking.map((entry, index) => (
            <tr key={entry.id} className={entry.id === highlightId ? 'new-record' : ''}>
              <td>{index + 1}</td><td>{entry.name}</td><td>{entry.score.toLocaleString('es-MX')}</td><td>x{entry.bestCombo}</td>
            </tr>
          )) : <tr><td colSpan={4} className="empty-records">¡Deja tu primer récord!</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

function MenuLeaderboard({ records, variant, mode, startLevel, onSelectCategory }) {
  const categories = leaderboardCategories(records)
  const [selectedKey, setSelectedKey] = useState(() => categories[0]?.key ?? '')
  const selected = categories.find(item => item.key === selectedKey) || categories[0] || { variant, mode, startLevel }
  return (
    <section className="leaderboard menu-leaderboard" aria-label="Tabla de récords">
      <div className="leaderboard-heading">
        <Icon name="star" size={23} />
        <div><h3>Tabla de récords</h3><small>Los mejores guardianes</small></div>
      </div>
      {categories.length ? (
        <label className="leaderboard-category">
          <span>Categoría</span>
          <select value={selected.key} onChange={event => { setSelectedKey(event.target.value); onSelectCategory() }}>
            {categories.map(item => <option key={item.key} value={item.key}>{leaderboardLabel(item)}</option>)}
          </select>
        </label>
      ) : <p className="leaderboard-empty-hint">Completa una partida y registra tu nombre para aparecer aquí.</p>}
      <LeaderboardTable ranking={leaderboardFor(records, selected)} />
    </section>
  )
}

function ResultModal({ view, records, onRecordsChange, onReplay, onMenu }) {
  const [name, setName] = useState('')
  const [saved, setSaved] = useState(null)
  const savedRef = useRef(false)
  const won = view.status === 'won'
  const accuracy = view.correct + view.errors ? Math.round(view.correct / (view.correct + view.errors) * 100) : 100
  const ranking = leaderboardFor(records, view)
  const savedRank = saved ? ranking.findIndex(entry => entry.id === saved.entry.id) + 1 : 0

  function submitScore(event) {
    event.preventDefault()
    if (savedRef.current) return
    const result = saveScore(records, view, name)
    if (!result) return
    savedRef.current = true
    setSaved(result)
    onRecordsChange(result.records)
  }

  return (
    <div className={`modal results-modal ${won ? 'victory-modal' : 'defeat-modal'}`}>
      <div className="result-summary">
        <div className="modal-symbol">{won ? <span className="victory-medal">★</span> : '♥'}</div>
        {won && <div className="victory-caption">¡AVENTURA COMPLETADA!</div>}
        <h2>{won ? '¡Maestro de las palabras!' : '¡Buen intento, guardián!'}</h2>
        <p>{won ? '¡Has derrotado al Dragón de las Runas y protegido el castillo!' : 'Cada aventura te ayuda a escribir mejor. ¡Puedes volver a intentarlo!'}</p>
        <div className="results result-stats">
          <div><strong>{view.score.toLocaleString('es-MX')}</strong><span>Puntos</span></div>
          <div><strong>x{view.bestCombo}</strong><span>Mejor combo</span></div>
          <div><strong>{view.totalSolved}</strong><span>Palabras</span></div>
          <div><strong>{accuracy}%</strong><span>Precisión</span></div>
        </div>
        <button className="primary" onClick={onReplay}><Icon name="restart" size={19} /> {won ? 'Jugar de nuevo' : `Reintentar nivel ${view.level}`}</button>
        <button className="text-button menu-button" onClick={onMenu}>Volver al inicio</button>
      </div>
      <section className="leaderboard" aria-label="Tabla de récords">
        <div className="leaderboard-heading">
          <Icon name="star" size={21} />
          <div><h3>Tabla de récords</h3><small>{leaderboardLabel(view)}</small></div>
        </div>
        {!saved ? (
          <form className="record-form" onSubmit={submitScore}>
            <label htmlFor="player-name">Escribe tu nombre</label>
            <div className="record-entry">
              <input id="player-name" value={name} onChange={event => setName(event.target.value)} maxLength={MAX_PLAYER_NAME} placeholder="Tu nombre" autoComplete="off" required />
              <button type="submit" disabled={!playerName(name)}>Guardar</button>
            </div>
          </form>
        ) : <div className="record-feedback" role="status">{savedRank ? `¡${saved.entry.name}! Puesto ${savedRank} en el ranking` : 'Tu marca quedó fuera del top 10'}{!saved.persisted && <small>Guardado durante esta sesión</small>}</div>}
        <LeaderboardTable ranking={ranking} highlightId={saved?.entry.id} />
      </section>
    </div>
  )
}

function PowerTutorialCard({ tutorial, onContinue }) {
  const { power, name, icon, description, key, timingLabel, timing, hint } = tutorial
  return (
    <div className="modal power-tutorial" role="dialog" aria-modal="true" aria-labelledby="power-tutorial-title">
      <div className="tutorial-level">NIVEL {power.unlockLevel} · NUEVO PODER</div>
      <div className="tutorial-icon" aria-hidden="true">{icon}</div>
      <h2 id="power-tutorial-title">{name}</h2>
      <p>{description}</p>
      <div className="tutorial-stats">
        <div><small>COSTE</small><strong>{power.cost} maná</strong></div>
        <div><small>TECLA</small><kbd>{key}</kbd></div>
        <div><small>{timingLabel.toUpperCase()}</small><strong>{timing}</strong></div>
      </div>
      {power === FREEZE && (
        <p className="tutorial-mana">Cada palabra correcta recarga {MANA_PER_WORD} de maná. A partir de una racha de {MANA_STREAK_THRESHOLD}, ganas {MANA_STREAK_BONUS} extra. Máximo {MANA_MAX}.</p>
      )}
      <p className="tutorial-hint">{hint}</p>
      <button className="primary" autoFocus onClick={onContinue}><Icon name="play" size={19} /> ¡Entendido!</button>
    </div>
  )
}

function App() {
  const game = useRef(createGame())
  const canvas = useRef(null)
  const keyboard = useRef(null)
  const composing = useRef(false)
  const [view, setView] = useState(() => snapshot(game.current))
  const [mode, setMode] = useState('normal')
  const [variant, setVariant] = useState('classic')
  const [soundEnabled, setSoundEnabled] = useState(loadSoundPreference)
  const [musicEnabled, setMusicEnabled] = useState(loadMusicPreference)
  const audio = useRef(null)
  if (!audio.current) audio.current = createGameAudio(soundEnabled, musicEnabled)
  const [records, setRecords] = useState(loadLeaderboard)
  const [progress, setProgress] = useState(loadProgress)
  const progressRef = useRef(progress)
  const [selectedLevel, setSelectedLevel] = useState(() => unlockedLevel(progress, 'classic', 'normal'))
  const sync = () => {
    const current = game.current
    audio.current.updateMusic(current)
    audio.current.playBatch(current.soundEvents.splice(0))
    if (current.completedLevel > completedLevel(progressRef.current, current.variant, current.mode)) {
      const saved = saveCompletion(progressRef.current, current.variant, current.mode, current.completedLevel)
      progressRef.current = saved
      setProgress(saved)
    }
    setView(snapshot(current))
  }
  const focusKeyboard = () => requestAnimationFrame(() => keyboard.current?.focus())

  useEffect(() => {
    const ctx = canvas.current.getContext('2d')
    let frame
    let last = performance.now()
    const tick = now => {
      const dt = Math.min((now - last) / 1000, .05)
      last = now
      if (advance(game.current, dt)) sync()
      draw(ctx, game.current, now / 1000)
      audio.current.updateMusic(game.current)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    function onVisibility() {
      if (document.hidden && game.current.status === 'playing') {
        game.current.status = 'paused'
        sync()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', onVisibility)
      audio.current.close()
    }
  }, [])

  function begin(level = selectedLevel) {
    const available = unlockedLevel(progressRef.current, variant, mode)
    const startLevel = Math.max(1, Math.min(available, level))
    game.current = startGame(mode, variant, startLevel)
    audio.current.unlock()
    audio.current.play('menu')
    sync()
    if (game.current.status === 'playing') focusKeyboard()
  }

  function continueTutorial() {
    if (!finishTutorial(game.current)) return
    audio.current.unlock()
    sync()
    focusKeyboard()
  }

  function selectVariant(value) {
    audio.current.play('menu')
    setVariant(value)
    setSelectedLevel(unlockedLevel(progressRef.current, value, mode))
  }

  function selectDifficulty(value) {
    audio.current.play('menu')
    setMode(value)
    setSelectedLevel(unlockedLevel(progressRef.current, variant, value))
  }

  function returnToMenu() {
    audio.current.play('menu')
    setSelectedLevel(unlockedLevel(progressRef.current, variant, mode))
    game.current = createGame(mode, variant)
    sync()
  }

  function togglePause() {
    const current = game.current
    if (current.status === 'playing') current.status = 'paused'
    else if (current.status === 'paused') {
      current.status = 'playing'
      audio.current.unlock()
      focusKeyboard()
    }
    audio.current.play('menu')
    sync()
  }

  function handleText(input) {
    if (composing.current) return
    const letters = [...input.value.normalize('NFC')]
    input.value = ''
    let changed = false
    for (const letter of letters) changed = typeLetter(game.current, letter) || changed
    if (changed) sync()
  }

  function toggleSound() {
    const enabled = !soundEnabled
    audio.current.setEnabled(enabled)
    saveSoundPreference(enabled)
    setSoundEnabled(enabled)
    audio.current.updateMusic(game.current)
    if (game.current.status === 'playing') focusKeyboard()
  }

  function toggleMusic() {
    const enabled = !musicEnabled
    audio.current.setMusicEnabled(enabled)
    saveMusicPreference(enabled)
    setMusicEnabled(enabled)
    audio.current.updateMusic(game.current)
    if (game.current.status === 'playing') focusKeyboard()
  }

  function activatePower(cast) {
    if (cast(game.current)) sync()
    focusKeyboard()
  }

  useEffect(() => {
    function onKey(event) {
      const cast = POWER_KEYS.get(event.key)
      if (cast && game.current.status === 'playing' && game.current.mana !== null &&
          !event.ctrlKey && !event.altKey && !event.metaKey && !event.isComposing && !composing.current) {
        event.preventDefault()
        if (!event.repeat) activatePower(cast)
      }
      if (event.key === 'Escape' && ['playing', 'paused'].includes(game.current.status)) {
        event.preventDefault()
        togglePause()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const tutorial = view.status === 'tutorial' ? powerTutorialForLevel(view.level) : null
  const ready = view.status === 'ready'
  const paused = view.status === 'paused'
  const finished = ['won', 'lost'].includes(view.status)
  const playing = view.status === 'playing'
  const losing = view.status === 'lost' && view.lossAnimationRemaining > 0
  const bossConfig = view.boss ? BOSSES[view.boss.level] : null
  const projectile = view.boss?.projectile || view.waveProjectile
  const preparedProjectile = projectile?.waiting
  const incomingProjectile = preparedProjectile ? null : projectile
  const projectileName = incomingProjectile?.kind === 'fireball' ? 'bola de fuego' : incomingProjectile?.kind === 'snowball' ? 'bola de nieve' : 'roca'
  const wordErrors = view.target?.wordErrors ?? 0
  return (
    <main className="app">
      <header className="topbar">
        <div className="brand"><span className="brand-icon">✦</span><span>Guardián <span className="brand-soft">de las palabras</span></span></div>
        <div className="topbar-actions">
          <span className="tag"><span className="dot" /> Aventura de mecanografía</span>
          <button className="sound-button" onClick={toggleSound} aria-pressed={soundEnabled} aria-label={soundEnabled ? 'Silenciar sonido' : 'Activar sonido'} title={soundEnabled ? 'Silenciar sonido' : 'Activar sonido'}>
            <Icon name={soundEnabled ? 'volume' : 'mute'} size={19} />
            <span>Sonido</span>
          </button>
          <button className="sound-button" onClick={toggleMusic} aria-pressed={musicEnabled} aria-label={musicEnabled ? 'Silenciar música' : 'Activar música'} title={musicEnabled ? 'Silenciar música' : 'Activar música'}>
            <Icon name={musicEnabled ? 'music' : 'mute'} size={19} />
            <span>Música</span>
          </button>
        </div>
      </header>

      <section className="intro">
        <div>
          <div className="eyebrow">{getScene(view.level).name.toUpperCase()}</div>
          <h1>Tu teclado es tu magia<span>.</span></h1>
          <p>Escribe palabras, lanza hechizos y protege el castillo.</p>
        </div>
        <div className="mode"><Icon name="shield" size={17} /> {ready ? 'Elige tu aventura' : `${GAME_MODES[view.variant].label} · ${view.mode === 'calm' ? 'Tranquilo' : 'Aventura'}`}</div>
      </section>

      <section className="game-card" aria-label="Juego del guardián">
        <div className={view.maxLives > 3 ? "stats advanced-stats" : "stats"}>
          <div className="stat level-stat">
            <div className="stat-label">NIVEL</div>
            <div className="level-row"><span className="stat-value">{view.level} <small>/ {LEVELS.length}</small></span><div className="level-dots">{LEVELS.map((_, i) => <span key={i} className={i < view.level ? 'done' : ''} />)}</div></div>
          </div>
          <div className="stat"><div className="stat-label"><Icon name="star" size={15} /> PUNTOS</div><span className="stat-value">{view.score.toLocaleString('es-MX')}</span></div>
          <div className="stat"><div className="stat-label">{view.boss ? 'HECHIZOS' : 'PALABRAS'}</div><span className="stat-value">{view.boss ? view.boss.segment : view.solved}<small> / {bossConfig ? bossConfig.combos.length : WORDS_PER_LEVEL}</small></span></div>
          <div className="stat life-stat">
            <div className="stat-label">VIDAS</div>
            <div className="hearts" role="img" aria-label={`${view.lives} de ${view.maxLives} corazones`}>{Array.from({ length: view.maxLives }, (_, i) => {
              const hit = view.damageFlash > 0 && i >= view.lastLostHeart && i < view.lastLostHeart + view.lastDamage && i >= view.lives
              return <span key={hit ? `hit-${i}-${view.damageCount}` : i} className={i < view.lives ? 'heart-filled' : hit ? 'heart-empty heart-hit' : 'heart-empty'}><Icon name="heart" size={23} /></span>
            })}</div>
          </div>
          <button className="pause-button" onClick={togglePause} disabled={!playing && !paused} aria-label={paused ? 'Continuar' : 'Pausar'} title={paused ? 'Continuar (Esc)' : 'Pausar (Esc)'}><Icon name={paused ? 'play' : 'pause'} size={20} /></button>
        </div>
        <div className={finished && !losing ? "arena results-arena" : ready ? "arena ready-arena" : tutorial ? "arena tutorial-arena" : view.boss?.level === 5 ? "arena boss-arena dragon-arena" : view.boss ? "arena boss-arena" : "arena"} onClick={() => playing && focusKeyboard()}>
          <canvas ref={canvas} width={WIDTH} height={HEIGHT} aria-label="Castillo, bosque y criaturas mágicas" />
          {view.mana !== null && <span className="sr-only" role="meter" aria-label="Maná" aria-valuemin={0} aria-valuemax={MANA_MAX} aria-valuenow={view.mana}>{view.mana} de {MANA_MAX}</span>}
          {isPowerUnlocked(view, FREEZE) && playing && (
            <>
              <CanvasPowerButton
                slot={FREEZE_SLOT}
                label={view.freezeRemaining > 0 ? `Congelación activa, ${Math.ceil(view.freezeRemaining)} segundos` : `Congelar enemigos, ${FREEZE.cost} de maná, tecla 1`}
                disabled={!canFreeze(view)}
                onActivate={() => activatePower(castFreeze)}
              />
              {isPowerUnlocked(view, SHIELD) && (
                <CanvasPowerButton
                  slot={SHIELD_SLOT}
                  label={view.shieldActive ? 'Escudo activo' : view.shieldCooldownRemaining > 0 ? `Escudo recargando, ${Math.ceil(view.shieldCooldownRemaining)} segundos` : `Activar escudo, ${SHIELD.cost} de maná, tecla 2`}
                  disabled={!canShield(view)}
                  onActivate={() => activatePower(castShield)}
                />
              )}
              {isPowerUnlocked(view, HEAL) && (
                <CanvasPowerButton
                  slot={HEAL_SLOT}
                  label={view.healCooldownRemaining > 0 ? `Curación recargando, ${Math.ceil(view.healCooldownRemaining)} segundos` : view.lives === view.maxLives ? `Curación, ${HEAL.cost} de maná, vidas completas` : `Recuperar una vida, ${HEAL.cost} de maná, tecla 3`}
                  disabled={!canHeal(view)}
                  onActivate={() => activatePower(castHeal)}
                />
              )}
              {isPowerUnlocked(view, STORM) && (
                <CanvasPowerButton
                  slot={STORM_SLOT}
                  label={view.stormCooldownRemaining > 0 ? `Tormenta recargando, ${Math.ceil(view.stormCooldownRemaining)} segundos` : `Lanzar tormenta, ${STORM.cost} de maná, tecla 4`}
                  disabled={!canStorm(view)}
                  onActivate={() => activatePower(castStorm)}
                />
              )}
            </>
          )}
          {view.boss && view.status !== 'lost' && <BossPanel boss={view.boss} />}
          {!playing && !losing && (
            <div className={view.status === 'lost' ? "overlay defeat-overlay" : "overlay"}>
              {tutorial ? <PowerTutorialCard tutorial={tutorial} onContinue={continueTutorial} /> : finished ? (
                <ResultModal
                  view={view}
                  records={records}
                  onRecordsChange={setRecords}
                  onReplay={() => begin(view.status === 'lost' ? view.level : view.startLevel)}
                  onMenu={returnToMenu}
                />
              ) : (
              <div className={ready ? "modal selection-modal menu-with-records" : "modal"}>
                <div className="menu-setup">
                <div className="modal-symbol">✦</div>
                <h2>{ready ? '¡Hola, pequeño mago!' : 'Un pequeño descanso'}</h2>
                <p>{ready ? 'Las criaturas del bosque se acercan. Escribe las palabras sobre ellas para lanzar tus hechizos.' : 'Tu aventura te espera.'}</p>
                {ready && (
                  <div className="game-selection">
                    <span className="selection-label">MODALIDAD</span>
                    <div className="mode-options" aria-label="Modalidad">
                      {Object.entries(GAME_MODES).map(([key, config]) => (
                        <button key={key} aria-pressed={variant === key} className={variant === key ? 'selected' : ''} onClick={() => selectVariant(key)}>
                          <strong>{key === 'classic' ? '⚔ ' : '✧ '}{config.label}</strong><span>{config.description}</span>
                        </button>
                      ))}
                    </div>
                    <span className="selection-label">DIFICULTAD</span>
                    <div className="mode-options" aria-label="Dificultad">
                      <button aria-pressed={mode === 'calm'} className={mode === 'calm' ? 'selected' : ''} onClick={() => selectDifficulty('calm')}><strong>🌱 Tranquilo</strong><span>Sin perder vidas</span></button>
                      <button aria-pressed={mode === 'normal'} className={mode === 'normal' ? 'selected' : ''} onClick={() => selectDifficulty('normal')}><strong>⚡ Aventura</strong><span>Protege el castillo</span></button>
                    </div>
                    <LevelSelector
                      selected={selectedLevel}
                      unlocked={unlockedLevel(progress, variant, mode)}
                      completed={completedLevel(progress, variant, mode)}
                      onSelect={level => { setSelectedLevel(level); audio.current.play('menu') }}
                    />
                  </div>
                )}
                <button className="primary" onClick={paused ? togglePause : () => begin()}><Icon name="play" size={19} /> {ready ? `Comenzar nivel ${selectedLevel}` : 'Continuar aventura'}</button>
                {paused && <button className="text-button" onClick={() => begin(view.level)}>Reiniciar nivel</button>}
                {paused && <button className="text-button menu-button" onClick={returnToMenu}>Volver al inicio</button>}
                </div>
                {ready && <MenuLeaderboard records={records} variant={variant} mode={mode} startLevel={selectedLevel} onSelectCategory={() => audio.current.play('menu')} />}
              </div>
              )}
            </div>
          )}
          {losing && <span className="sr-only" role="status">El guardián necesita descansar</span>}
          {playing && view.message && <div className="toast" role="status">{view.message}</div>}
        </div>
        <div className={incomingProjectile ? `typing-area projectile-warning ${incomingProjectile.kind}` : "typing-area"}>
          <div className="keyboard-label"><span className="keyboard-icon"><Icon name="keyboard" size={23} /></span><div><strong>{incomingProjectile ? `¡Destruye la ${projectileName}!` : preparedProjectile ? 'Termina tu palabra' : view.boss ? 'Carga tu hechizo' : view.target ? 'Sigue escribiendo' : 'Escribe una palabra'}</strong><small>{incomingProjectile ? `Quedan ${Math.ceil(incomingProjectile.remaining)} segundos` : preparedProjectile ? 'Después destruirás el proyectil' : view.boss ? `${bossConfig.wordsPerCombo} palabras por hechizo` : 'Usa tu teclado para lanzar hechizos'}</small></div></div>
          <div className="input-wrap">
            <input ref={keyboard} onChange={e => handleText(e.currentTarget)} onCompositionStart={() => { composing.current = true }} onCompositionEnd={e => { composing.current = false; handleText(e.currentTarget) }} onKeyDown={e => {
              if (e.key === 'Backspace') { e.preventDefault(); releaseTarget(game.current); sync() }
            }} disabled={!playing} aria-label={incomingProjectile ? `Escribe la palabra de la ${projectileName}` : bossConfig ? `Escribe la palabra de ${bossConfig.name}` : "Escribe la palabra de una criatura"} autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder={playing ? 'Escribe aquí…' : 'Esperando aventura…'} />
            {playing && incomingProjectile && <span className={incomingProjectile.remaining <= 3 ? "projectile-countdown urgent" : "projectile-countdown"} aria-label="Tiempo de vuelo">{Math.ceil(incomingProjectile.remaining)}s</span>}
            {playing && view.target && <span className="typing-progress" aria-hidden="true"><span>{view.target.word.slice(0, view.target.typed)}</span>{view.target.word.slice(view.target.typed)}</span>}
          </div>
          {hasWordPenalty(view) && (
            <div className={wordErrors >= MAX_WORD_ERRORS - 2 ? 'word-errors warning' : 'word-errors'} role="meter" aria-label="Errores en la palabra actual" aria-valuemin={0} aria-valuemax={MAX_WORD_ERRORS} aria-valuenow={wordErrors} title="Cinco errores en una palabra cuestan un corazón">
              <small>{wordErrors === MAX_WORD_ERRORS ? 'VIDA PERDIDA' : 'ERRORES'}</small>
              <div className="word-error-count"><strong>{wordErrors}/{MAX_WORD_ERRORS}</strong><div className="error-pips">{Array.from({ length: MAX_WORD_ERRORS }, (_, i) => <span key={i} className={i < wordErrors ? 'used' : ''} />)}</div></div>
            </div>
          )}
          <div className="streak"><span>✦</span><div><small>RACHA</small><strong>x{view.combo}</strong></div></div>
        </div>
      </section>

      <section className="tips" aria-label="Cómo jugar">
        <article><span className="tip-icon">⌨</span><div><h3>Escribe las palabras</h3><p>Fíjate en las letras de cada criatura.</p></div></article>
        <article><span className="tip-icon">✧</span><div><h3>Encadena hechizos</h3><p>Completa palabras para sumar puntos.</p></div></article>
        <article><span className="tip-icon">⚑</span><div><h3>Avanza de nivel</h3><p>Domina palabras cada vez más largas.</p></div></article>
      </section>
      <footer>Hecho para aprender jugando <span>✦</span></footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
