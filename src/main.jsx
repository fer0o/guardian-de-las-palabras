import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { WIDTH, HEIGHT, WORDS_PER_LEVEL, LEVELS, BOSSES, createGame, startGame, advance, typeLetter, releaseTarget, snapshot } from './game'
import { draw } from './art'
import './style.css'

function Icon({ name, size = 20 }) {
  const paths = {
    star: <path d="m12 3 2.6 5.5 6.1.8-4.4 4.3 1 6.1L12 16.8l-5.3 2.9 1-6.1-4.4-4.3 6.1-.8Z" />,
    heart: <path d="M20.8 8.5c0 4.4-8.8 10.2-8.8 10.2S3.2 12.9 3.2 8.5a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z" />,
    keyboard: <><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M6 9h1m3 0h1m3 0h1m3 0h.5M6 13h1m3 0h1m3 0h1m3 0h.5M8 16h8" /></>,
    pause: <><path d="M9 5v14M15 5v14" /></>,
    play: <path d="m8 5 12 7-12 7Z" />,
    restart: <><path d="M3 11a9 9 0 1 1 2 6M3 4v7h7" /></>,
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

function App() {
  const game = useRef(createGame())
  const canvas = useRef(null)
  const keyboard = useRef(null)
  const composing = useRef(false)
  const [view, setView] = useState(() => snapshot(game.current))
  const [mode, setMode] = useState('normal')
  const sync = () => setView(snapshot(game.current))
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
    }
  }, [])

  function begin() {
    game.current = startGame(mode)
    sync()
    focusKeyboard()
  }

  function togglePause() {
    const current = game.current
    if (current.status === 'playing') current.status = 'paused'
    else if (current.status === 'paused') {
      current.status = 'playing'
      focusKeyboard()
    }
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

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape' && ['playing', 'paused'].includes(game.current.status)) {
        event.preventDefault()
        togglePause()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const ready = view.status === 'ready'
  const paused = view.status === 'paused'
  const finished = ['won', 'lost'].includes(view.status)
  const playing = view.status === 'playing'
  const bossConfig = view.boss ? BOSSES[view.boss.level] : null
  const incomingProjectile = view.boss?.projectile
  const accuracy = view.correct + view.errors ? Math.round(view.correct / (view.correct + view.errors) * 100) : 100

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand"><span className="brand-icon">✦</span><span>Guardián <span className="brand-soft">de las palabras</span></span></div>
        <span className="tag"><span className="dot" /> Aventura de mecanografía</span>
      </header>

      <section className="intro">
        <div>
          <div className="eyebrow">EL BOSQUE ENCANTADO</div>
          <h1>Tu teclado es tu magia<span>.</span></h1>
          <p>Escribe palabras, lanza hechizos y protege el castillo.</p>
        </div>
        <div className="mode"><Icon name="shield" size={17} /> {ready ? 'Elige tu aventura' : view.mode === 'calm' ? 'Modo tranquilo' : 'Modo aventura'}</div>
      </section>

      <section className="game-card" aria-label="Juego del guardián">
        <div className="stats">
          <div className="stat level-stat">
            <div className="stat-label">NIVEL</div>
            <div className="level-row"><span className="stat-value">{view.level} <small>/ {LEVELS.length}</small></span><div className="level-dots">{LEVELS.map((_, i) => <span key={i} className={i < view.level ? 'done' : ''} />)}</div></div>
          </div>
          <div className="stat"><div className="stat-label"><Icon name="star" size={15} /> PUNTOS</div><span className="stat-value">{view.score.toLocaleString('es-MX')}</span></div>
          <div className="stat"><div className="stat-label">{view.boss ? 'HECHIZOS' : 'PALABRAS'}</div><span className="stat-value">{view.boss ? view.boss.segment : view.solved}<small> / {bossConfig ? bossConfig.combos.length : WORDS_PER_LEVEL}</small></span></div>
          <div className="stat life-stat">
            <div className="stat-label">VIDAS</div>
            <div className="hearts">{Array.from({ length: 3 }, (_, i) => <span key={i} className={i < view.lives ? 'heart-filled' : 'heart-empty'}><Icon name="heart" size={23} /></span>)}</div>
          </div>
          <button className="pause-button" onClick={togglePause} disabled={!playing && !paused} aria-label={paused ? 'Continuar' : 'Pausar'} title={paused ? 'Continuar (Esc)' : 'Pausar (Esc)'}><Icon name={paused ? 'play' : 'pause'} size={20} /></button>
        </div>
        <div className={view.boss?.level === 5 ? "arena boss-arena dragon-arena" : view.boss ? "arena boss-arena" : "arena"} onClick={() => playing && focusKeyboard()}>
          <canvas ref={canvas} width={WIDTH} height={HEIGHT} aria-label="Castillo, bosque y criaturas mágicas" />
          {view.boss && <BossPanel boss={view.boss} />}
          {!playing && (
            <div className="overlay">
              <div className={view.status === 'won' ? "modal victory-modal" : "modal"}>
                <div className="modal-symbol">{view.status === 'won' ? <span className="victory-medal">★</span> : finished ? '♥' : '✦'}</div>
                {view.status === 'won' && <div className="victory-caption">¡AVENTURA COMPLETADA!</div>}
                <h2>{ready ? '¡Hola, pequeño mago!' : paused ? 'Un pequeño descanso' : view.status === 'won' ? '¡Maestro de las palabras!' : '¡Buen intento, guardián!'}</h2>
                <p>{ready ? 'Las criaturas del bosque se acercan. Escribe las palabras sobre ellas para lanzar tus hechizos.' : paused ? 'Tu aventura te espera.' : view.status === 'won' ? '¡Has derrotado al Dragón de las Runas y protegido el castillo! Tu magia ha llegado al máximo nivel.' : 'Cada aventura te ayuda a escribir mejor. ¡Puedes volver a intentarlo!'}</p>
                {ready && <div className="mode-options" aria-label="Dificultad">
                  <button aria-pressed={mode === 'calm'} className={mode === 'calm' ? 'selected' : ''} onClick={() => setMode('calm')}><strong>🌱 Tranquilo</strong><span>Sin perder vidas</span></button>
                  <button aria-pressed={mode === 'normal'} className={mode === 'normal' ? 'selected' : ''} onClick={() => setMode('normal')}><strong>⚡ Aventura</strong><span>Protege el castillo</span></button>
                </div>}
                {finished && <div className="results"><div><strong>{view.score}</strong><span>Puntos</span></div><div><strong>{view.totalSolved}</strong><span>Palabras</span></div><div><strong>{accuracy}%</strong><span>Precisión</span></div></div>}
                <button className="primary" onClick={paused ? togglePause : begin}><Icon name={finished ? 'restart' : 'play'} size={19} /> {ready ? 'Comenzar aventura' : paused ? 'Continuar aventura' : 'Jugar de nuevo'}</button>
                {paused && <button className="text-button" onClick={begin}>Reiniciar partida</button>}
              </div>
            </div>
          )}
          {playing && view.message && <div className="toast" role="status">{view.message}</div>}
        </div>
        <div className={incomingProjectile ? `typing-area projectile-warning ${incomingProjectile.kind}` : "typing-area"}>
          <div className="keyboard-label"><span className="keyboard-icon"><Icon name="keyboard" size={23} /></span><div><strong>{incomingProjectile ? (incomingProjectile.kind === 'fireball' ? '¡Apaga la bola de fuego!' : '¡Destruye la roca!') : view.boss ? 'Carga tu hechizo' : view.target ? 'Sigue escribiendo' : 'Escribe una palabra'}</strong><small>{incomingProjectile ? `Quedan ${Math.ceil(incomingProjectile.remaining)} segundos` : view.boss ? `${bossConfig.wordsPerCombo} palabras por hechizo` : 'Usa tu teclado para lanzar hechizos'}</small></div></div>
          <div className="input-wrap">
            <input ref={keyboard} onChange={e => handleText(e.currentTarget)} onCompositionStart={() => { composing.current = true }} onCompositionEnd={e => { composing.current = false; handleText(e.currentTarget) }} onKeyDown={e => {
              if (e.key === 'Backspace') { e.preventDefault(); releaseTarget(game.current); sync() }
            }} disabled={!playing} aria-label={incomingProjectile ? `Escribe la palabra de la ${bossConfig.attack.label}` : bossConfig ? `Escribe la palabra de ${bossConfig.name}` : "Escribe la palabra de una criatura"} autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder={playing ? 'Escribe aquí…' : 'Esperando aventura…'} />
            {playing && incomingProjectile && <span className={incomingProjectile.remaining <= 3 ? "projectile-countdown urgent" : "projectile-countdown"} aria-label="Tiempo de vuelo">{Math.ceil(incomingProjectile.remaining)}s</span>}
            {playing && view.target && <span className="typing-progress" aria-hidden="true"><span>{view.target.word.slice(0, view.target.typed)}</span>{view.target.word.slice(view.target.typed)}</span>}
          </div>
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
