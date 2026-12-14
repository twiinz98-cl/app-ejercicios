import './style.css';

const rutinas = {
  casa: [
    { nombre: 'Flexiones de pecho', detalle: '3 series x 12 reps • Apoya rodillas si necesitas', segundos: 45 },
    { nombre: 'Sentadillas libres', detalle: '4 series x 15 reps • Espalda recta, baja controlado', segundos: 60 },
    { nombre: 'Plancha abdominal', detalle: '3 series • Mantén el abdomen firme sin bajar cadera', segundos: 40 },
    { nombre: 'Zancadas alternas', detalle: '3 series x 10 por pierna • Paso firme hacia adelante', segundos: 50 }
  ],
  parque: [
    { nombre: 'Dominadas o remos en barra baja', detalle: '3 series x 8 reps • Controla la bajada', segundos: 45 },
    { nombre: 'Fondos en paralelas o banco', detalle: '3 series x 12 reps • Codos pegados al cuerpo', segundos: 45 },
    { nombre: 'Subidas explosivas a banco', detalle: '3 series x 12 por pierna • Usa una banca firme', segundos: 50 },
    { nombre: 'Elevaciones de rodillas colgado', detalle: '3 series x 10 reps • Evita balancearte', segundos: 40 }
  ]
};

let entornoActual = 'casa';
let tiempoRestante = 45;
let intervalo = null;

function formatearTiempo(seg) {
  const min = Math.floor(seg / 60).toString().padStart(2, '0');
  const s = (seg % 60).toString().padStart(2, '0');
  return `${min}:${s}`;
}

function renderizarApp() {
  const listaEjercicios = rutinas[entornoActual]
    .map(
      (ej) => `
      <div class="exercise-card">
        <h3>${ej.nombre}</h3>
        <p>${ej.detalle}</p>
        <div class="exercise-meta">
          <span>Descanso sugerido: ${ej.segundos}s</span>
          <button class="btn-secondary btn-set-timer" data-sec="${ej.segundos}">Usar tiempo</button>
        </div>
      </div>
    `
    )
    .join('');

  document.querySelector('#app').innerHTML = `
    <header>
      <h1>Colega Fit</h1>
      <p>Entrena donde estés, sin permisos raros ni suscripciones.</p>
    </header>

    <div class="env-selector">
      <button class="env-btn ${entornoActual === 'casa' ? 'active' : ''}" id="btn-casa">🏠 En Casa</button>
      <button class="env-btn ${entornoActual === 'parque' ? 'active' : ''}" id="btn-parque">🌳 En Parque</button>
    </div>

    <div class="timer-box">
      <div style="font-size: 0.9rem; color: var(--muted);">Temporizador de serie / descanso</div>
      <div class="timer-display" id="timer-display">${formatearTiempo(tiempoRestante)}</div>
      <div class="timer-controls">
        <button class="btn-primary" id="btn-start">Iniciar</button>
        <button class="btn-secondary" id="btn-pause">Pausar</button>
        <button class="btn-secondary" id="btn-reset">Reiniciar</button>
      </div>
    </div>

    <section class="routine-list">
      <h2>Rutina recomendada (${entornoActual === 'casa' ? 'Casa' : 'Parque'})</h2>
      ${listaEjercicios}
    </section>
  `;

  asignarEventos();
}

function asignarEventos() {
  document.getElementById('btn-casa').onclick = () => {
    entornoActual = 'casa';
    pausarTimer();
    renderizarApp();
  };

  document.getElementById('btn-parque').onclick = () => {
    entornoActual = 'parque';
    pausarTimer();
    renderizarApp();
  };

  document.getElementById('btn-start').onclick = () => {
    if (intervalo) return;
    intervalo = setInterval(() => {
      if (tiempoRestante > 0) {
        tiempoRestante--;
        document.getElementById('timer-display').textContent = formatearTiempo(tiempoRestante);
      } else {
        pausarTimer();
        alert('¡Tiempo cumplido! Listo para la siguiente serie.');
      }
    }, 1000);
  };

  document.getElementById('btn-pause').onclick = pausarTimer;

  document.getElementById('btn-reset').onclick = () => {
    pausarTimer();
    tiempoRestante = 45;
    document.getElementById('timer-display').textContent = formatearTiempo(tiempoRestante);
  };

  document.querySelectorAll('.btn-set-timer').forEach((btn) => {
    btn.onclick = () => {
      pausarTimer();
      tiempoRestante = Number(btn.dataset.sec);
      document.getElementById('timer-display').textContent = formatearTiempo(tiempoRestante);
    };
  });
}

function pausarTimer() {
  clearInterval(intervalo);
  intervalo = null;
}

renderizarApp();