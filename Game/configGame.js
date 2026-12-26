window.configGame = {
  titulo: "RGS Trader",
  serie: "El Club de los Emprendedores",
  subtitulo: "Piensa como un emprendedor. Predice como un estratega.",
  mensaje: "Observa el mercado y anticipa la tendencia.",

  urlJuego: "https://t.me/TU_BOT_AQUI",
  nombreJuego: "RGS Trader",
  idJuego: "trader",

  comoJugar: [
    "Elige un activo y observa el gráfico.",
    "Pulsa ARRIBA o ABAJO según creas que irá la tendencia.",
    "La predicción se cierra tras el tiempo elegido.",
    "Si aciertas, sumas tu recompensa × 1.8.",
    "Al ganar puedes multiplicar tu recompensa con anuncios (Broken).",
    "Al fallar, la Tienda te da un bono de recuperación.",
    "Si te quedas sin monedas, el Banco te da una inyección de capital.",
    "Si aciertas 3 seguidas, ganas un bonus del +50%."
  ],

  lobby: {
    imagen: 'https://cdn.jsdelivr.net/gh/desarrolladorgsoria/RGS-TELEGRAMGANE@main/assets/img/lobby.png',
    archivo: './assets/img/lobby.txt',
    giro: { maxAngulo: 18, sensibilidad: 1.2, centradoInicial: true, rebote: true },
    zonas: [
      { id: 'como', accion: 'comojugar', top: 35.315, left: 0.470266, width: 23.0597, height: 45.6558 },
      { id: 'jugar', accion: 'jugar', top: 28.2067, left: 35.6853, width: 28.4512, height: 57.3958 },
      { id: 'ranking', accion: 'ranking', top: 34.3457, left: 76.8944, width: 22.0901, height: 45.2795 }
    ]
  },

  /* TODO el juego en un solo archivo */
  juego: [
    './Game/game.js'
  ],

  tickMs: 200, retrasoMs: 60000, maxVelas: 100, velasVisibles: 50, periodoVelaDefault: 10,
  periodosVela: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60],
  tiemposCierre: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60],
  montoMinimo: 10,
  multiplicadorGanancia: 1.8,

  activos: [
    { id: 'novatek', nombre: 'NovaTek', precio: 150, volatilidad: 0.0045 },
    { id: 'aureon', nombre: 'Aureon', precio: 1800, volatilidad: 0.002 },
    { id: 'lumenor', nombre: 'Lumenor', precio: 85, volatilidad: 0.004 },
    { id: 'veridian', nombre: 'Veridian', precio: 220, volatilidad: 0.0035 },
    { id: 'helix', nombre: 'Helix Corp', precio: 310, volatilidad: 0.004 },
    { id: 'orion', nombre: 'Orion Dynamics', precio: 190, volatilidad: 0.003 },
    { id: 'zenith', nombre: 'Zenith Bank', precio: 65, volatilidad: 0.0025 },
    { id: 'vortex', nombre: 'Vortex Motors', precio: 280, volatilidad: 0.0055 },
    { id: 'polaris', nombre: 'Polaris Energy', precio: 45, volatilidad: 0.004 },
    { id: 'cobalt', nombre: 'Cobalt Mining', precio: 120, volatilidad: 0.005 },
    { id: 'terra', nombre: 'TerraFoods', precio: 55, volatilidad: 0.0025 },
    { id: 'skyline', nombre: 'Skyline Air', precio: 95, volatilidad: 0.006 },
    { id: 'quantum', nombre: 'Quantum Labs', precio: 400, volatilidad: 0.005 },
    { id: 'solaris', nombre: 'Solaris Tech', precio: 130, volatilidad: 0.004 },
    { id: 'nexa', nombre: 'Nexa Pharma', precio: 210, volatilidad: 0.0035 },
    { id: 'atlas', nombre: 'Atlas Steel', precio: 75, volatilidad: 0.003 },
    { id: 'pulse', nombre: 'Pulse Media', precio: 60, volatilidad: 0.0045 },
    { id: 'cima', nombre: 'Cima Retail', precio: 110, volatilidad: 0.003 },
    { id: 'aero', nombre: 'AeroSpace X', precio: 350, volatilidad: 0.006 },
    { id: 'biocore', nombre: 'BioCore', precio: 170, volatilidad: 0.004 }
  ],

  ranking: { topMax: 100, storageKey: 'rgs_ranking_trader' },

  iniciar: function (recursos) {
    const self = this;
    const spinner = recursos.spinner;
    const btnComenzar = recursos.btnComenzar;
    const portada = recursos.portada;
    const lobbyBase64 = recursos.lobbyBase64;
    const Lobby = recursos.lobby;
    const cargarScript = recursos.cargarScript;

    if (window.RGS.Audio) window.RGS.Audio.init();

    let pendientes = (self.juego || []).length;
    const alTerminar = function () {
      pendientes--;
      if (pendientes === 0) {
        spinner.style.display = 'none';
        btnComenzar.classList.add('visible');
        btnComenzar.addEventListener('click', function () {
          if (window.RGS.Audio) window.RGS.Audio.iniciarMusicaLobby();
          portada.classList.remove('visible');
          const lobbyCfg = {
            serie: self.serie, titulo: self.titulo, subtitulo: self.subtitulo,
            lobby: self.lobby, idJuego: self.idJuego, lobbyBase64: lobbyBase64,
            comoJugar: self.comoJugar, ranking: self.ranking,
            onAccion: function (accion, id) {
              if (accion === 'jugar') {
                if (window.RGS.Audio) window.RGS.Audio.detenerMusicaLobby();
                const lobbyEl = document.getElementById('rgs-lobby');
                if (lobbyEl) lobbyEl.classList.remove('visible');
                const contenedor = document.getElementById('rgs-canvas');
                contenedor.classList.add('visible');
                try {
                  if (!window.RGS.Modulos || !window.RGS.Modulos['game']) { window.RGS.Notificar('❌ game.js no cargado'); return; }
                  const instancia = new window.RGS.Modulos['game'](window.appConfig);
                  instancia._lobbyConfig = lobbyCfg;
                  instancia._configGame = self;
                  instancia.arrancar(contenedor);
                } catch (err) { window.RGS.Notificar('❌ Error: ' + (err && err.message ? err.message : err)); }
              }
            }
          };
          Lobby.montar(lobbyCfg);
        }, { once: true });
      }
    };

    if (pendientes === 0) alTerminar();
    else (self.juego || []).forEach(ruta => cargarScript(ruta, alTerminar));
  }
};
