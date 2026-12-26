/* =========================================================
   game.js — TODO el juego (RGS Trader) en un solo archivo
   Incluye: estilos, banco_velas, banco_patrones, analizador,
   mercado, grafico, html, jugadas y orquestador.
   Ruta: Game/game.js
   ========================================================= */

window.RGS = window.RGS || {};
window.RGS.Modulos = window.RGS.Modulos || {};

/* =========================================================
   1. ESTILOS DEL JUEGO
   ========================================================= */
window.RGS.Estilos = {
  inject: function () {
    if (document.getElementById('rgs-bolsa-estilos')) return;
    const style = document.createElement('style');
    style.id = 'rgs-bolsa-estilos';
    style.innerHTML = `
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: 100vw; height: 100vh; background: #0a1424; font-family: 'Inter', 'Segoe UI', system-ui, sans-serif; color: #f5f7fa; overflow: hidden; }
      #rgs-bolsa { position: absolute; inset: 0; display: flex; flex-direction: column; background: radial-gradient(circle at 50% 0%, #13223a 0%, #0a1424 60%); }

      #evento-banner { flex-shrink: 0; display: none; }
      #evento-banner.visible { display: block; }
      .marquesina { width: 100%; overflow: hidden; background: #b6ff2e; color: #0a1424; height: 48px; display: flex; align-items: center; box-shadow: 0 2px 14px rgba(182, 255, 46, 0.4); flex-shrink: 0; }
      .marquesina__track { display: flex; width: max-content; animation: marquesina 24s linear infinite; }
      .marquesina__texto { display: inline-block; white-space: nowrap; padding: 0 24px; font-family: 'Teko', 'Anton', sans-serif; font-weight: 700; font-size: 1.2rem; letter-spacing: 2px; text-transform: uppercase; text-shadow: 0 0 6px rgba(10, 20, 36, 0.35); }
      @keyframes marquesina { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

      #btn-volver-lobby { position: fixed; top: 14px; left: 14px; z-index: 9999;
        width: 42px; height: 42px; border-radius: 50%;
        background: rgba(15, 28, 48, 0.85); backdrop-filter: blur(12px);
        border: 1px solid rgba(255,140,26,0.55); color: #ff8c1a; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center;
        box-shadow: 0 6px 20px rgba(0,0,0,0.45), 0 0 18px rgba(255,140,26,0.25);
        transition: transform 0.15s ease, background 0.2s ease, box-shadow 0.2s ease;
        outline: none; padding: 0; }
      #btn-volver-lobby i { width: 22px; height: 22px; stroke-width: 2.5; }
      #btn-volver-lobby:hover { background: rgba(255,140,26,0.22); box-shadow: 0 6px 24px rgba(0,0,0,0.5), 0 0 26px rgba(255,140,26,0.45); transform: translateY(-1px); }
      #btn-volver-lobby:active { transform: scale(0.94); }

      #topbar { flex-shrink: 0; background: rgba(19, 34, 58, 0.75); backdrop-filter: blur(14px); border-bottom: 1px solid rgba(255, 140, 26, 0.25); box-shadow: 0 4px 24px rgba(0, 0, 0, 0.35); padding: 12px 14px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; font-size: 0.78rem; position: relative; }
      #topbar .item { display: flex; align-items: center; gap: 6px; color: #8a99ad; padding: 4px 8px; border-radius: 8px; }
      #topbar .item i { width: 14px; height: 14px; color: #ff8c1a; stroke-width: 2.2; flex-shrink: 0; }
      #topbar .item strong { font-family: 'JetBrains Mono', monospace; font-weight: 800; color: #f5f7fa; letter-spacing: 0.4px; }
      #topbar .item.saldo strong { color: #ff8c1a; }
      #topbar .item.precio strong { color: #b6ff2e; }
      #topbar .item.nivel strong { color: #b6ff2e; }
      #topbar::after { content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; background: linear-gradient(90deg, transparent, #ff8c1a, transparent); opacity: 0.6; }

      .menu-btn { display: inline-flex; align-items: center; gap: 6px; background: rgba(15, 28, 48, 0.9); border: 1px solid rgba(255, 140, 26, 0.25); color: #f5f7fa; padding: 5px 10px; border-radius: 8px; font-size: 0.75rem; font-family: 'JetBrains Mono', monospace; cursor: pointer; outline: none; }
      .menu-btn:hover { border-color: #ff8c1a; box-shadow: 0 0 0 2px rgba(255, 140, 26, 0.18); }
      .menu-btn .valor { color: #f5f7fa; }
      .menu-btn .flecha { color: #ff8c1a; font-weight: 900; margin-left: 2px; }

      #topbar input { background: rgba(15, 28, 48, 0.9); border: 1px solid rgba(255, 140, 26, 0.25); color: #f5f7fa; padding: 5px 8px; border-radius: 8px; font-size: 0.75rem; font-family: 'JetBrains Mono', monospace; outline: none; width: 70px; text-align: center; }

      .btn-top { display: inline-flex; align-items: center; gap: 6px; background: rgba(15, 28, 48, 0.9); border: 1px solid rgba(255, 140, 26, 0.35); color: #f5f7fa; padding: 7px 14px; border-radius: 10px; font-size: 0.72rem; font-weight: 700; font-family: 'Inter', sans-serif; cursor: pointer; }
      .btn-top i { width: 14px; height: 14px; stroke-width: 2.2; }
      .btn-top:hover { background: rgba(255, 140, 26, 0.16); box-shadow: 0 0 18px rgba(255, 140, 26, 0.25); }
      .btn-top.ranking { color: #ff8c1a; border-color: #ff8c1a; }

      #tendencia-bar { flex-shrink: 0; display: flex; align-items: center; justify-content: center; gap: 12px; padding: 8px 12px; background: rgba(19, 34, 58, 0.75); border-bottom: 1px solid rgba(255, 140, 26, 0.25); }
      #tendencia-bar .etiqueta { font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; color: #8a99ad; text-transform: uppercase; }
      #tendencia-texto { font-family: 'JetBrains Mono', monospace; font-size: 0.9rem; font-weight: 800; color: #b6ff2e; }
      #tendencia-texto.alcista { color: #26a69a; }
      #tendencia-texto.bajista { color: #ff4d4d; }
      #tendencia-texto.lateral { color: #8a99ad; }
      #tendencia-precision { font-family: 'JetBrains Mono', monospace; font-size: 0.68rem; color: #8a99ad; }

      #zona-grafico { flex: 1; position: relative; background: radial-gradient(circle at 50% 40%, #0f1c30 0%, #0a1424 80%); min-height: 0; overflow: hidden; }
      #grafico { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }

      #zona-controles { flex-shrink: 0; background: rgba(19, 34, 58, 0.75); border-top: 1px solid rgba(255, 140, 26, 0.25); padding: 12px; display: flex; flex-direction: column; gap: 10px; position: relative; z-index: 10; }
      .fila-botones { display: flex; gap: 10px; }
      .btn-dir { flex: 1; padding: 14px; border: none; border-radius: 12px; font-weight: 800; font-size: 0.95rem; font-family: 'Inter', sans-serif; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }
      .btn-dir i { width: 16px; height: 16px; stroke-width: 2.5; }
      .btn-dir.arriba { background: linear-gradient(135deg, #26a69a 0%, #2bb8ab 100%); color: #fff; }
      .btn-dir.abajo { background: linear-gradient(135deg, #ff4d4d 0%, #ff6b6b 100%); color: #fff; }
      .btn-dir:disabled { opacity: 0.35; cursor: not-allowed; }

      #estado-jugada { text-align: center; font-size: 0.75rem; font-family: 'JetBrains Mono', monospace; color: #8a99ad; min-height: 1.2em; }
      #resultado-jugada { text-align: center; font-size: 0.85rem; font-weight: 800; font-family: 'JetBrains Mono', monospace; min-height: 1.2em; }
      #resultado-jugada .gana { color: #26a69a; }
      #resultado-jugada .pierde { color: #ff4d4d; }

      #historial { flex-shrink: 0; background: rgba(19, 34, 58, 0.75); border-top: 1px solid rgba(255, 140, 26, 0.25); padding: 8px 12px; font-size: 0.68rem; font-family: 'JetBrains Mono', monospace; color: #8a99ad; max-height: 90px; overflow-y: auto; }
      #historial .hist-item { display: flex; justify-content: space-between; padding: 4px 0; border-bottom: 1px solid rgba(255, 140, 26, 0.12); }
      #historial .hist-item:last-child { border-bottom: none; }
      #historial .hist-gana { color: #26a69a; font-weight: 800; }
      #historial .hist-pierde { color: #ff4d4d; font-weight: 800; }

      .swal2-popup.rgs-swal { background: rgba(15, 28, 48, 0.96) !important; border: 1px solid rgba(255, 140, 26, 0.35); border-radius: 14px; color: #f5f7fa; font-family: 'Inter', sans-serif; padding: 16px 18px !important; }
      .swal2-popup.rgs-swal .swal2-title { color: #ff8c1a; font-size: 0.85rem; font-weight: 700; text-transform: uppercase; }
      .swal2-popup.rgs-swal .swal2-html-container { color: #c8d2e0; font-size: 0.8rem; }
      .rgs-opciones { display: flex; flex-direction: column; gap: 4px; }
      .rgs-opcion { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border-radius: 8px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.06); cursor: pointer; font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; color: #f5f7fa; }
      .rgs-opcion:hover { background: rgba(255, 140, 26, 0.14); border-color: rgba(255, 140, 26, 0.4); }
      .rgs-opcion.activa { background: rgba(255, 140, 26, 0.22); border-color: #ff8c1a; color: #fff; font-weight: 700; }
      .rgs-opcion .check { color: #ff8c1a; font-weight: 900; margin-left: 10px; }

      .rgs-teclado-wrap { display: flex; flex-direction: column; align-items: center; gap: 10px; }
      .rgs-teclado-display { width: 100%; max-width: 240px; padding: 12px 14px; border-radius: 10px; border: 1px solid rgba(255, 140, 26, 0.45); background: rgba(15, 28, 48, 0.9); color: #ff8c1a; font-family: 'JetBrains Mono', monospace; font-size: 1.4rem; font-weight: 800; text-align: right; }
      .rgs-teclado-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; width: 100%; max-width: 240px; }
      .rgs-tecla { padding: 14px 0; border-radius: 10px; border: 1px solid rgba(255, 140, 26, 0.3); background: rgba(15, 28, 48, 0.9); color: #f5f7fa; font-family: 'JetBrains Mono', monospace; font-size: 1rem; font-weight: 800; cursor: pointer; }
      .rgs-tecla-borrar { color: #ff4d4d; border-color: rgba(255, 77, 77, 0.4); }
      .rgs-tecla-ok { color: #0a1424; background: #b6ff2e; border-color: #b6ff2e; }
      .rgs-monto-hint { font-size: 0.68rem; color: #8a99ad; font-family: 'JetBrains Mono', monospace; }

      .rgs-modal-anuncio { position: fixed; inset: 0; background: rgba(0,0,0,0.85); display: none; justify-content: center; align-items: center; z-index: 200; padding: 20px; }
      .rgs-modal-anuncio.visible { display: flex; }
      .rgs-modal-caja { background: #0e1525; border: 1px solid #ff8c1a; border-radius: 16px; padding: 22px; max-width: 340px; width: 100%; text-align: center; display: flex; flex-direction: column; gap: 12px; }
      .rgs-modal-titulo { font-family: 'Inter', sans-serif; font-size: 1.1rem; font-weight: 900; color: #ff8c1a; text-transform: uppercase; }
      .rgs-modal-texto { font-size: 0.8rem; color: #ccc; line-height: 1.5; }
      .rgs-modal-btn { padding: 12px; border-radius: 10px; border: none; font-weight: bold; font-size: 0.85rem; cursor: pointer; }
      .rgs-modal-btn.ver { background: #2ea6ff; color: #fff; }
      .rgs-modal-btn.no { background: rgba(255,255,255,0.12); color: #fff; border: 1px solid rgba(255,255,255,0.25); }
    `;
    document.head.appendChild(style);
  }
};

/* =========================================================
   2. BANCO DE VELAS
   ========================================================= */
window.RGS.BancoVelas = {
  velas: [
    { id: 'alcista_impulso', nombre: 'Vela Alcista de Impulso', direccion: 'alcista', tipo: 'impulso', contexto: ['alcista_fuerte', 'alcista_debil'], morfologia: { cuerpo: 'grande', mechaSup: 'corta', mechaInf: 'corta' }, significado: 'Fuerza compradora dominante.', fuerza: 4 },
    { id: 'alcista_retroceso', nombre: 'Vela Alcista de Retroceso', direccion: 'alcista', tipo: 'retroceso', contexto: ['bajista_fuerte', 'bajista_debil', 'lateral'], morfologia: { cuerpo: 'pequeño', mechaSup: 'larga', mechaInf: 'corta' }, significado: 'Rebote débil dentro de tendencia bajista o lateral.', fuerza: 2 },
    { id: 'alcista_agotamiento', nombre: 'Vela Alcista de Agotamiento', direccion: 'alcista', tipo: 'agotamiento', contexto: ['alcista_fuerte', 'alcista_debil'], morfologia: { cuerpo: 'pequeño', mechaSup: 'muy_larga', mechaInf: 'corta' }, significado: 'Los compradores pierden fuerza.', fuerza: 3 },
    { id: 'alcista_confirmacion', nombre: 'Vela Alcista de Confirmación', direccion: 'alcista', tipo: 'confirmacion', contexto: ['alcista_fuerte', 'alcista_debil', 'lateral'], morfologia: { cuerpo: 'mediano', mechaSup: 'corta', mechaInf: 'corta' }, significado: 'Confirma la dirección alcista.', fuerza: 3 },
    { id: 'bajista_impulso', nombre: 'Vela Bajista de Impulso', direccion: 'bajista', tipo: 'impulso', contexto: ['bajista_fuerte', 'bajista_debil'], morfologia: { cuerpo: 'grande', mechaSup: 'corta', mechaInf: 'corta' }, significado: 'Fuerza vendedora dominante.', fuerza: 4 },
    { id: 'bajista_retroceso', nombre: 'Vela Bajista de Retroceso', direccion: 'bajista', tipo: 'retroceso', contexto: ['alcista_fuerte', 'alcista_debil', 'lateral'], morfologia: { cuerpo: 'pequeño', mechaSup: 'corta', mechaInf: 'larga' }, significado: 'Corrección débil dentro de tendencia alcista o lateral.', fuerza: 2 },
    { id: 'bajista_agotamiento', nombre: 'Vela Bajista de Agotamiento', direccion: 'bajista', tipo: 'agotamiento', contexto: ['bajista_fuerte', 'bajista_debil'], morfologia: { cuerpo: 'pequeño', mechaSup: 'corta', mechaInf: 'muy_larga' }, significado: 'Los vendedores pierden fuerza.', fuerza: 3 },
    { id: 'bajista_confirmacion', nombre: 'Vela Bajista de Confirmación', direccion: 'bajista', tipo: 'confirmacion', contexto: ['bajista_fuerte', 'bajista_debil', 'lateral'], morfologia: { cuerpo: 'mediano', mechaSup: 'corta', mechaInf: 'corta' }, significado: 'Confirma la dirección bajista.', fuerza: 3 },
    { id: 'doji', nombre: 'Doji', direccion: 'indecision', tipo: 'indecision', contexto: ['lateral', 'alcista_debil', 'bajista_debil'], morfologia: { cuerpo: 'nulo', mechaSup: 'variable', mechaInf: 'variable' }, significado: 'Indecisión.', fuerza: 2 },
    { id: 'doji_lapida', nombre: 'Doji Lápida', direccion: 'indecision', tipo: 'indecision', contexto: ['alcista_fuerte', 'alcista_debil'], morfologia: { cuerpo: 'nulo', mechaSup: 'muy_larga', mechaInf: 'nula' }, significado: 'Rechazo de máximos. Posible reversión bajista.', fuerza: 3 },
    { id: 'doji_libelula', nombre: 'Doji Libélula', direccion: 'indecision', tipo: 'indecision', contexto: ['bajista_fuerte', 'bajista_debil'], morfologia: { cuerpo: 'nulo', mechaSup: 'nula', mechaInf: 'muy_larga' }, significado: 'Rechazo de mínimos. Posible reversión alcista.', fuerza: 3 },
    { id: 'peonza', nombre: 'Peonza', direccion: 'indecision', tipo: 'indecision', contexto: ['lateral', 'alcista_debil', 'bajista_debil'], morfologia: { cuerpo: 'pequeño', mechaSup: 'mediana', mechaInf: 'mediana' }, significado: 'Indecisión o pausa en la tendencia.', fuerza: 2 },
    { id: 'martillo', nombre: 'Martillo', direccion: 'alcista', tipo: 'agotamiento', contexto: ['bajista_fuerte', 'bajista_debil'], morfologia: { cuerpo: 'pequeño', mechaSup: 'corta', mechaInf: 'muy_larga' }, significado: 'Posible reversión alcista.', fuerza: 4 },
    { id: 'martillo_invertido', nombre: 'Martillo Invertido', direccion: 'alcista', tipo: 'agotamiento', contexto: ['bajista_fuerte', 'bajista_debil'], morfologia: { cuerpo: 'pequeño', mechaSup: 'muy_larga', mechaInf: 'corta' }, significado: 'Posible reversión alcista (necesita confirmación).', fuerza: 3 },
    { id: 'estrella_fugaz', nombre: 'Estrella Fugaz', direccion: 'bajista', tipo: 'agotamiento', contexto: ['alcista_fuerte', 'alcista_debil'], morfologia: { cuerpo: 'pequeño', mechaSup: 'muy_larga', mechaInf: 'corta' }, significado: 'Posible reversión bajista.', fuerza: 4 },
    { id: 'estrella_verde', nombre: 'Estrella Verde', direccion: 'alcista', tipo: 'agotamiento', contexto: ['bajista_fuerte', 'bajista_debil'], morfologia: { cuerpo: 'pequeño', mechaSup: 'larga', mechaInf: 'corta' }, significado: 'Posible reversión alcista.', fuerza: 3 },
    { id: 'marubozu_alcista', nombre: 'Marubozu Alcista', direccion: 'alcista', tipo: 'impulso', contexto: ['alcista_fuerte'], morfologia: { cuerpo: 'muy_grande', mechaSup: 'nula', mechaInf: 'nula' }, significado: 'Fuerza compradora total.', fuerza: 5 },
    { id: 'marubozu_bajista', nombre: 'Marubozu Bajista', direccion: 'bajista', tipo: 'impulso', contexto: ['bajista_fuerte'], morfologia: { cuerpo: 'muy_grande', mechaSup: 'nula', mechaInf: 'nula' }, significado: 'Fuerza vendedora total.', fuerza: 5 },
    { id: 'vela_volatil', nombre: 'Vela de Alta Volatilidad', direccion: 'indecision', tipo: 'indecision', contexto: ['lateral', 'agotamiento'], morfologia: { cuerpo: 'mediano', mechaSup: 'muy_larga', mechaInf: 'muy_larga' }, significado: 'Incertidumbre y alta volatilidad.', fuerza: 2 }
  ],
  get: function (id) { return this.velas.find(v => v.id === id) || null; },
  porContexto: function (contexto) { return this.velas.filter(v => v.contexto.includes(contexto)); },
  porDireccion: function (direccion) { return this.velas.filter(v => v.direccion === direccion); },
  porTipo: function (tipo) { return this.velas.filter(v => v.tipo === tipo); }
};

/* =========================================================
   3. BANCO DE PATRONES
   ========================================================= */
window.RGS.BancoPatrones = {
  patrones: [
    { id: 'martillo', nombre: 'Martillo (Hammer)', direccion: 'alcista', tipo: 'reversion', contexto: ['bajista_fuerte', 'bajista_debil', 'soporte'], velas: ['martillo'], significado: 'Rechazo de mínimos tras caída.', fuerza: 4 },
    { id: 'martillo_invertido', nombre: 'Martillo Invertido', direccion: 'alcista', tipo: 'reversion', contexto: ['bajista_fuerte', 'bajista_debil', 'soporte'], velas: ['martillo_invertido'], significado: 'Intento de rebote.', fuerza: 3 },
    { id: 'estrella_fugaz', nombre: 'Estrella Fugaz', direccion: 'bajista', tipo: 'reversion', contexto: ['alcista_fuerte', 'alcista_debil', 'resistencia'], velas: ['estrella_fugaz'], significado: 'Rechazo de máximos.', fuerza: 4 },
    { id: 'doji_lapida', nombre: 'Doji Lápida', direccion: 'bajista', tipo: 'reversion', contexto: ['alcista_fuerte', 'alcista_debil', 'resistencia'], velas: ['doji_lapida'], significado: 'Rechazo fuerte de máximos.', fuerza: 3 },
    { id: 'doji_libelula', nombre: 'Doji Libélula', direccion: 'alcista', tipo: 'reversion', contexto: ['bajista_fuerte', 'bajista_debil', 'soporte'], velas: ['doji_libelula'], significado: 'Rechazo fuerte de mínimos.', fuerza: 3 },
    { id: 'doji', nombre: 'Doji', direccion: 'indecision', tipo: 'indecision', contexto: ['lateral', 'alcista_debil', 'bajista_debil'], velas: ['doji'], significado: 'Indecisión.', fuerza: 2 },
    { id: 'peonza', nombre: 'Peonza', direccion: 'indecision', tipo: 'indecision', contexto: ['lateral', 'alcista_debil', 'bajista_debil'], velas: ['peonza'], significado: 'Duda del mercado.', fuerza: 2 },
    { id: 'marubozu_alcista', nombre: 'Marubozu Alcista', direccion: 'alcista', tipo: 'continuacion', contexto: ['alcista_fuerte', 'ruptura'], velas: ['marubozu_alcista'], significado: 'Fuerza compradora total.', fuerza: 5 },
    { id: 'marubozu_bajista', nombre: 'Marubozu Bajista', direccion: 'bajista', tipo: 'continuacion', contexto: ['bajista_fuerte', 'ruptura'], velas: ['marubozu_bajista'], significado: 'Fuerza vendedora total.', fuerza: 5 },
    { id: 'alcista_impulso', nombre: 'Vela de Impulso Alcista', direccion: 'alcista', tipo: 'continuacion', contexto: ['alcista_fuerte', 'ruptura'], velas: ['alcista_impulso'], significado: 'Aceleración alcista.', fuerza: 4 },
    { id: 'bajista_impulso', nombre: 'Vela de Impulso Bajista', direccion: 'bajista', tipo: 'continuacion', contexto: ['bajista_fuerte', 'ruptura'], velas: ['bajista_impulso'], significado: 'Aceleración bajista.', fuerza: 4 },
    { id: 'alcista_agotamiento', nombre: 'Agotamiento Alcista', direccion: 'bajista', tipo: 'agotamiento', contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_agotamiento'], significado: 'Compradores sin fuerza.', fuerza: 3 },
    { id: 'bajista_agotamiento', nombre: 'Agotamiento Bajista', direccion: 'alcista', tipo: 'agotamiento', contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_agotamiento'], significado: 'Vendedores sin fuerza.', fuerza: 3 },
    { id: 'envolvente_alcista', nombre: 'Envolvente Alcista', direccion: 'alcista', tipo: 'reversion', contexto: ['bajista_fuerte', 'bajista_debil', 'soporte'], velas: ['bajista_impulso', 'alcista_impulso'], significado: 'Giro alcista.', fuerza: 4 },
    { id: 'envolvente_bajista', nombre: 'Envolvente Bajista', direccion: 'bajista', tipo: 'reversion', contexto: ['alcista_fuerte', 'alcista_debil', 'resistencia'], velas: ['alcista_impulso', 'bajista_impulso'], significado: 'Giro bajista.', fuerza: 4 },
    { id: 'cruz_alcista', nombre: 'Cruz Alcista', direccion: 'alcista', tipo: 'reversion', contexto: ['bajista_fuerte', 'bajista_debil', 'soporte'], velas: ['bajista_impulso', 'doji_libelula'], significado: 'Posible giro alcista.', fuerza: 3 },
    { id: 'cruz_bajista', nombre: 'Cruz Bajista', direccion: 'bajista', tipo: 'reversion', contexto: ['alcista_fuerte', 'alcista_debil', 'resistencia'], velas: ['alcista_impulso', 'doji_lapida'], significado: 'Posible giro bajista.', fuerza: 3 },
    { id: 'harami_alcista', nombre: 'Harami Alcista', direccion: 'alcista', tipo: 'reversion', contexto: ['bajista_fuerte', 'bajista_debil'], velas: ['bajista_impulso', 'doji'], significado: 'Agotamiento bajista.', fuerza: 3 },
    { id: 'harami_bajista', nombre: 'Harami Bajista', direccion: 'bajista', tipo: 'reversion', contexto: ['alcista_fuerte', 'alcista_debil'], velas: ['alcista_impulso', 'doji'], significado: 'Agotamiento alcista.', fuerza: 3 },
    { id: 'tunel_alcista', nombre: 'Túnel Alcista', direccion: 'alcista', tipo: 'continuacion', contexto: ['alcista_fuerte', 'ruptura'], velas: ['alcista_impulso', 'alcista_confirmacion'], significado: 'Continuación alcista.', fuerza: 4 },
    { id: 'tunel_bajista', nombre: 'Túnel Bajista', direccion: 'bajista', tipo: 'continuacion', contexto: ['bajista_fuerte', 'ruptura'], velas: ['bajista_impulso', 'bajista_confirmacion'], significado: 'Continuación bajista.', fuerza: 4 },
    { id: 'pausa_alcista', nombre: 'Pausa Alcista', direccion: 'alcista', tipo: 'continuacion', contexto: ['alcista_fuerte', 'alcista_debil'], velas: ['alcista_impulso', 'peonza'], significado: 'Pausa tras impulso alcista.', fuerza: 2 },
    { id: 'pausa_bajista', nombre: 'Pausa Bajista', direccion: 'bajista', tipo: 'continuacion', contexto: ['bajista_fuerte', 'bajista_debil'], velas: ['bajista_impulso', 'peonza'], significado: 'Pausa tras impulso bajista.', fuerza: 2 },
    { id: 'rechazo_maximos', nombre: 'Rechazo de Máximos', direccion: 'bajista', tipo: 'reversion', contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_impulso', 'estrella_fugaz'], significado: 'Giro bajista probable.', fuerza: 4 },
    { id: 'rechazo_minimos', nombre: 'Rechazo de Mínimos', direccion: 'alcista', tipo: 'reversion', contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_impulso', 'martillo'], significado: 'Giro alcista probable.', fuerza: 4 },
    { id: 'estrella_manana', nombre: 'Estrella de la Mañana', direccion: 'alcista', tipo: 'reversion', contexto: ['bajista_fuerte', 'bajista_debil', 'soporte'], velas: ['bajista_impulso', 'doji', 'alcista_impulso'], significado: 'Giro alcista clásico.', fuerza: 5 },
    { id: 'estrella_tarde', nombre: 'Estrella de la Tarde', direccion: 'bajista', tipo: 'reversion', contexto: ['alcista_fuerte', 'alcista_debil', 'resistencia'], velas: ['alcista_impulso', 'doji', 'bajista_impulso'], significado: 'Giro bajista clásico.', fuerza: 5 },
    { id: 'soldados_alcistas', nombre: 'Tres Soldados Alcistas', direccion: 'alcista', tipo: 'continuacion', contexto: ['alcista_fuerte', 'ruptura'], velas: ['alcista_impulso', 'alcista_confirmacion', 'alcista_confirmacion'], significado: 'Continuación fuerte.', fuerza: 5 },
    { id: 'cuervos_bajistas', nombre: 'Tres Cuervos Bajistas', direccion: 'bajista', tipo: 'continuacion', contexto: ['bajista_fuerte', 'ruptura'], velas: ['bajista_impulso', 'bajista_confirmacion', 'bajista_confirmacion'], significado: 'Continuación fuerte.', fuerza: 5 },
    { id: 'cuatro_alcistas', nombre: 'Cuatro Alcistas Seguidas', direccion: 'alcista', tipo: 'continuacion', contexto: ['alcista_fuerte'], velas: ['alcista_impulso', 'alcista_confirmacion', 'alcista_confirmacion', 'alcista_confirmacion'], significado: 'Continuación muy fuerte.', fuerza: 5 },
    { id: 'cuatro_bajistas', nombre: 'Cuatro Bajistas Seguidas', direccion: 'bajista', tipo: 'continuacion', contexto: ['bajista_fuerte'], velas: ['bajista_impulso', 'bajista_confirmacion', 'bajista_confirmacion', 'bajista_confirmacion'], significado: 'Continuación muy fuerte.', fuerza: 5 },
    { id: 'cinco_alcistas', nombre: 'Cinco Alcistas Seguidas', direccion: 'alcista', tipo: 'continuacion', contexto: ['alcista_fuerte'], velas: ['alcista_impulso', 'alcista_confirmacion', 'alcista_confirmacion', 'alcista_confirmacion', 'alcista_confirmacion'], significado: 'Tendencia alcista muy fuerte.', fuerza: 5 },
    { id: 'cinco_bajistas', nombre: 'Cinco Bajistas Seguidas', direccion: 'bajista', tipo: 'continuacion', contexto: ['bajista_fuerte'], velas: ['bajista_impulso', 'bajista_confirmacion', 'bajista_confirmacion', 'bajista_confirmacion', 'bajista_confirmacion'], significado: 'Tendencia bajista muy fuerte.', fuerza: 5 }
  ],
  get: function (id) { return this.patrones.find(p => p.id === id) || null; },
  porDireccion: function (dir) { return this.patrones.filter(p => p.direccion === dir); },
  porTipo: function (tipo) { return this.patrones.filter(p => p.tipo === tipo); },
  porContexto: function (ctx) { return this.patrones.filter(p => p.contexto.includes(ctx)); },
  porLongitud: function (n) { return this.patrones.filter(p => p.velas.length === n); },
  aleatorio: function () { return this.patrones[Math.floor(Math.random() * this.patrones.length)]; },
  compatiblesConSecuencia: function (ids) {
    return this.patrones.filter(p => {
      if (p.velas.length > ids.length) return false;
      const ultimas = ids.slice(ids.length - p.velas.length);
      return p.velas.every((v, i) => v === ultimas[i]);
    });
  }
};

/* =========================================================
   4. ANALIZADOR
   ========================================================= */
window.RGS.Analizador = {
  analizar: function (game, activo) {
    if (!activo) return this._vacio();
    const velasTodas = activo.velas || [];
    const velas = velasTodas.slice(-100);
    if (velas.length < 5) {
      const ultimo = velas.length ? velas[velas.length - 1].close : activo.precio;
      return { direccion: 'LATERAL', patron: null, patronId: null, precision: 50, precioTendencia: ultimo };
    }
    const patron = this._buscarPatron(velas);
    const cierres = velas.map(v => v.close);
    const mm10 = this._promedio(cierres.slice(-10));
    const mm20 = this._promedio(cierres.slice(-20));
    const ultimoPrecio = cierres[cierres.length - 1];
    const margen = ultimoPrecio * 0.0002;
    let direccion;
    if (mm10 > mm20 + margen) direccion = 'ALCISTA';
    else if (mm10 < mm20 - margen) direccion = 'BAJISTA';
    else direccion = 'LATERAL';
    const separacion = Math.abs(mm10 - mm20) / ultimoPrecio;
    let precision = 50 + Math.min(35, separacion * 5000);
    const fase = activo._fase || 'impulso';
    if (patron) {
      const acierta = (patron.direccion === 'alcista' && direccion === 'ALCISTA') || (patron.direccion === 'bajista' && direccion === 'BAJISTA');
      if (acierta) precision += Math.min(10, patron.fuerza * 2);
    }
    if (fase === 'retroceso') precision = Math.max(40, precision - 15);
    if (fase === 'lateral' || direccion === 'LATERAL') precision = Math.max(35, precision - 20);
    precision = Math.min(100, Math.round(precision));
    const pendiente = this._pendiente(cierres);
    const proyeccion = this._proyectar(ultimoPrecio, pendiente, direccion);
    return { direccion: direccion, patron: patron ? patron.nombre : null, patronId: patron ? patron.id : null, precision: precision, precioTendencia: proyeccion };
  },
  _vacio: function () { return { direccion: 'LATERAL', patron: null, patronId: null, precision: 50, precioTendencia: 0 }; },
  _buscarPatron: function (velas) {
    if (!window.RGS.BancoPatrones) return null;
    const ids = velas.map(v => this._tipoVela(v)).filter(Boolean);
    if (ids.length === 0) return null;
    const compatibles = window.RGS.BancoPatrones.compatiblesConSecuencia(ids);
    if (compatibles.length === 0) return null;
    compatibles.sort((a, b) => { if (b.fuerza !== a.fuerza) return b.fuerza - a.fuerza; return b.velas.length - a.velas.length; });
    return compatibles[0];
  },
  _tipoVela: function (v) {
    const cuerpo = Math.abs(v.close - v.open);
    const rango = v.high - v.low || 0.0001;
    const mechaSup = v.high - Math.max(v.open, v.close);
    const mechaInf = Math.min(v.open, v.close) - v.low;
    const alcista = v.close >= v.open;
    const ratioCuerpo = cuerpo / rango;
    if (ratioCuerpo < 0.1) { if (mechaSup > rango * 0.6) return 'doji_lapida'; if (mechaInf > rango * 0.6) return 'doji_libelula'; return 'doji'; }
    if (ratioCuerpo < 0.3) { if (mechaInf > cuerpo * 2 && mechaSup < cuerpo) return 'martillo'; if (mechaSup > cuerpo * 2 && mechaInf < cuerpo) return alcista ? 'alcista_agotamiento' : 'estrella_fugaz'; return 'peonza'; }
    if (ratioCuerpo > 0.85) return alcista ? 'marubozu_alcista' : 'marubozu_bajista';
    if (ratioCuerpo > 0.6) return alcista ? 'alcista_impulso' : 'bajista_impulso';
    return alcista ? 'alcista_confirmacion' : 'bajista_confirmacion';
  },
  _promedio: function (arr) { if (!arr.length) return 0; return arr.reduce((a, b) => a + b, 0) / arr.length; },
  _pendiente: function (cierres) {
    if (cierres.length < 3) return 0;
    const n = cierres.length; let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
    for (let i = 0; i < n; i++) { sumX += i; sumY += cierres[i]; sumXY += i * cierres[i]; sumX2 += i * i; }
    const pend = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    return pend / (this._promedio(cierres) || 1);
  },
  _proyectar: function (ultimoPrecio, pendiente, direccion) {
    if (direccion === 'ALCISTA') return ultimoPrecio * (1 + Math.max(0.001, pendiente * 2));
    if (direccion === 'BAJISTA') return ultimoPrecio * (1 - Math.max(0.001, Math.abs(pendiente) * 2));
    return ultimoPrecio;
  }
};

/* =========================================================
   5. MERCADO
   ========================================================= */
window.RGS.Mercado = {
  generarVelasIniciales: function (game, activo, cantidad) {
    cantidad = cantidad || game.maxVelas;
    const ahora = Date.now();
    activo._tendenciaBase = this._tendenciaAleatoria();
    activo._tendenciaBaseFuerza = this._fuerzaAleatoria();
    activo._velas = []; activo._velaActual = null; activo._precio = activo.precio;
    activo._patronActual = null; activo._velasRestantesPatron = 0; activo._totalCerradas = 0;
    activo._fase = 'impulso'; activo._velasRestantesFase = 0; activo._fuerzaFase = 1;
    activo._contadorVelas = 0; activo._siguienteRachaRuido = 10; activo._tiempoOnda = 0;
    const ticksPorVela = Math.max(1, Math.round(game.periodoVela * 1000 / game.tickMs));
    const periodMs = game.periodoVela * 1000;
    for (let v = 0; v < cantidad; v++) {
      activo._velaActual = { open: activo._precio, high: activo._precio, low: activo._precio, close: activo._precio };
      for (let t = 0; t < ticksPorVela; t++) this._moverPrecioTick(activo, ticksPorVela);
      activo._velaActual.t = ahora - (cantidad - 1 - v) * periodMs;
      activo._velas.push(activo._velaActual);
      activo._totalCerradas++; activo._contadorVelas++;
      if (activo._velasRestantesPatron > 0) { activo._velasRestantesPatron--; if (activo._velasRestantesPatron <= 0) activo._patronActual = null; }
      if (activo._velasRestantesFase > 0) activo._velasRestantesFase--;
    }
    activo._velaActual = { open: activo._precio, high: activo._precio, low: activo._precio, close: activo._precio, t: ahora };
    activo._inicioVelaMs = ahora;
    activo.velas = activo._velas; activo.velaActual = activo._velaActual; activo.precio = activo._precio; activo.lineaA = [];
  },
  _tendenciaAleatoria: function () { const r = Math.random(); return r < 0.45 ? 'alcista' : (r < 0.9 ? 'bajista' : 'lateral'); },
  _fuerzaAleatoria: function () { return 0.4 + Math.random() * 0.6; },
  _elegirPatron: function (tendencia) {
    if (!window.RGS.BancoPatrones) return null;
    let dirBuscada;
    if (Math.random() < 0.15 && tendencia !== 'lateral') dirBuscada = tendencia === 'alcista' ? 'bajista' : 'alcista';
    else dirBuscada = tendencia === 'alcista' ? 'alcista' : tendencia === 'bajista' ? 'bajista' : 'indecision';
    const todos = window.RGS.BancoPatrones.patrones || [];
    const cand = todos.filter(p => p.direccion === dirBuscada && p.velas.length <= 3);
    if (!cand.length) return null;
    return cand[Math.floor(Math.random() * cand.length)];
  },
  _empujeTendencia: function (activo) {
    const t = activo._tendenciaBase, f = activo._tendenciaBaseFuerza, v = activo.volatilidad;
    if (t === 'alcista') return v * 0.15 * f;
    if (t === 'bajista') return -v * 0.15 * f;
    return 0;
  },
  _empujePatron: function (patron) { if (!patron) return 0; if (patron.direccion === 'alcista') return 0.00015; if (patron.direccion === 'bajista') return -0.00015; return 0; },
  _decidirFase: function (activo) {
    const t = activo._tendenciaBase;
    if (t === 'lateral') { activo._fase = 'lateral'; activo._velasRestantesFase = 4 + Math.floor(Math.random() * 4); activo._fuerzaFase = 0.3 + Math.random() * 0.3; return; }
    if (activo._fase === 'impulso') { activo._fase = 'retroceso'; activo._velasRestantesFase = 1 + Math.floor(Math.random() * 3); activo._fuerzaFase = -(0.3 + Math.random() * 0.2); }
    else { activo._fase = 'impulso'; activo._velasRestantesFase = 3 + Math.floor(Math.random() * 4); activo._fuerzaFase = 0.7 + Math.random() * 0.5; activo._tendenciaBaseFuerza = 0.4 + Math.random() * 0.6; }
  },
  _moverPrecioTick: function (activo, ticksPorVela) {
    if (!activo._patronActual) { activo._patronActual = this._elegirPatron(activo._tendenciaBase); activo._velasRestantesPatron = activo._patronActual ? activo._patronActual.velas.length : 0; }
    if (activo._velasRestantesFase <= 0) this._decidirFase(activo);
    activo._tiempoOnda += 0.002;
    const onda = 0.85 + Math.sin(activo._tiempoOnda) * 0.15;
    let empujeTotal = this._empujeTendencia(activo) * activo._fuerzaFase * onda + this._empujePatron(activo._patronActual);
    if (activo._fase === 'retroceso') empujeTotal = -this._empujeTendencia(activo) * Math.abs(activo._fuerzaFase) + this._empujePatron(activo._patronActual);
    let multRuido = 1;
    if (activo._contadorVelas >= activo._siguienteRachaRuido) { multRuido = 1.8; if (Math.random() < 0.3) activo._siguienteRachaRuido = activo._contadorVelas + 8 + Math.floor(Math.random() * 8); }
    const empujeTick = empujeTotal / ticksPorVela;
    const ruidoTick = (Math.random() - 0.5) * 2 * activo.volatilidad * multRuido / Math.sqrt(ticksPorVela);
    activo._precio = Math.max(1, activo._precio * (1 + empujeTick + ruidoTick));
    if (!activo._velaActual) activo._velaActual = { open: activo._precio, high: activo._precio, low: activo._precio, close: activo._precio, t: Date.now() };
    else { activo._velaActual.close = activo._precio; if (activo._precio > activo._velaActual.high) activo._velaActual.high = activo._precio; if (activo._precio < activo._velaActual.low) activo._velaActual.low = activo._precio; }
  },
  _cerrarVela: function (activo) {
    if (activo._velaActual) {
      activo._velaActual.t = Date.now();
      activo._velas.push(activo._velaActual);
      activo._totalCerradas++; activo._contadorVelas++;
      if (activo._velasRestantesPatron > 0) { activo._velasRestantesPatron--; if (activo._velasRestantesPatron <= 0) activo._patronActual = null; }
      if (activo._velasRestantesFase > 0) activo._velasRestantesFase--;
    }
    activo._velaActual = { open: activo._precio, high: activo._precio, low: activo._precio, close: activo._precio, t: Date.now() };
    activo._inicioVelaMs = Date.now();
    activo.velaActual = activo._velaActual; activo.precio = activo._precio;
  },
  tick: function (game) {
    if (!game || !game.activos || game.activos.length === 0) return;
    const ticksPorVela = Math.max(1, Math.round(game.periodoVela * 1000 / game.tickMs));
    game.activos.forEach(activo => {
      this._moverPrecioTick(activo, ticksPorVela);
      const transcurrido = Date.now() - activo._inicioVelaMs;
      if (transcurrido >= game.periodoVela * 1000) this._cerrarVela(activo);
      activo.velas = activo._velas; activo.velaActual = activo._velaActual; activo.precio = activo._precio;
    });
    this.actualizarUI(game);
    if (window.RGS.Jugadas) window.RGS.Jugadas.actualizarTendenciaUI(game);
    if (window.RGS.Grafico) window.RGS.Grafico.dibujar(game);
  },
  actualizarUI: function (game) {
    const precioEl = game.contenedor.querySelector('#precio');
    if (precioEl) precioEl.textContent = this.precioMostrado(game).toFixed(2);
  },
  precioMostrado: function (game) { return game.activoActual._precio; },
  precioReal: function (game) { return game.activoActual._precio; },
  precioFuturoEnA: function (game) { return game.activoActual._precio; },
  calcularDireccionFutura: function (game) {
    const a = window.RGS.Analizador ? window.RGS.Analizador.analizar(game, game.activoActual) : null;
    if (!a) return 'lateral';
    if (a.direccion === 'ALCISTA') return 'arriba';
    if (a.direccion === 'BAJISTA') return 'abajo';
    return 'lateral';
  },
  cambiarTendenciaAleatoria: function (activo) {
    activo._tendenciaBase = this._tendenciaAleatoria();
    activo._tendenciaBaseFuerza = this._fuerzaAleatoria();
    activo._fase = 'impulso';
    activo._velasRestantesFase = 0;
  }
};

/* =========================================================
   6. GRÁFICO
   ========================================================= */
window.RGS.Grafico = {
  redimensionar: function (game) {
    const canvas = game.contenedor.querySelector('#grafico');
    const zona = game.contenedor.querySelector('#zona-grafico');
    if (!canvas || !zona) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = zona.clientWidth * dpr; canvas.height = zona.clientHeight * dpr;
    canvas.style.width = zona.clientWidth + 'px'; canvas.style.height = zona.clientHeight + 'px';
    canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
  },
  dibujar: function (game) {
    const canvas = game.contenedor.querySelector('#grafico');
    const zona = game.contenedor.querySelector('#zona-grafico');
    if (!canvas || !zona) return;
    const ctx = canvas.getContext('2d');
    const ancho = zona.clientWidth, alto = zona.clientHeight;
    ctx.clearRect(0, 0, ancho, alto);
    const activo = game.activoActual;
    const todas = activo.velaActual ? [...activo.velas, activo.velaActual] : activo.velas;
    if (!todas.length) return;
    const visibles = todas.slice(-game.velasVisibles);
    const offsetEnTodas = todas.length - visibles.length;
    const cierres = todas.map(v => v.close);
    const mm10 = this._serieMedia(cierres, 10);
    const mm20 = this._serieMedia(cierres, 20);
    let min = Math.min(...visibles.map(v => v.low));
    let max = Math.max(...visibles.map(v => v.high));
    for (let i = 0; i < mm10.length; i++) { const idx = i + 9; if (idx >= offsetEnTodas) { min = Math.min(min, mm10[i]); max = Math.max(max, mm10[i]); } }
    for (let i = 0; i < mm20.length; i++) { const idx = i + 19; if (idx >= offsetEnTodas) { min = Math.min(min, mm20[i]); max = Math.max(max, mm20[i]); } }
    const precioActual = window.RGS.Mercado.precioMostrado(game);
    min = Math.min(min, precioActual); max = Math.max(max, precioActual);
    if (game.jugadaActiva) { min = Math.min(min, game.jugadaActiva.precioApertura); max = Math.max(max, game.jugadaActiva.precioApertura); }
    const rangoMinimo = precioActual * 0.03;
    if (max - min < rangoMinimo) { const centro = (max + min) / 2; min = centro - rangoMinimo / 2; max = centro + rangoMinimo / 2; }
    const padTop = alto * 0.08, padBottom = alto * 0.16, padLeft = 12, padRight = 60;
    const anchoUtil = ancho - padLeft - padRight, altoUtil = alto - padTop - padBottom;
    const rango = max - min || 1;
    const anchoVela = anchoUtil / game.velasVisibles;
    const cuerpoAncho = Math.max(2, anchoVela * 0.6);
    const offsetVis = game.velasVisibles - visibles.length;
    const paso = this._pasoRedondo(max - min);
    const nivelMin = Math.floor(min / paso) * paso;
    const nivelMax = Math.ceil(max / paso) * paso;
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.fillStyle = 'rgba(138,153,173,0.85)'; ctx.font = '10px monospace';
    for (let p = nivelMin; p <= nivelMax + paso * 0.5; p += paso) {
      const y = padTop + altoUtil - ((p - min) / rango) * altoUtil;
      if (y < padTop - 1 || y > padTop + altoUtil + 1) continue;
      ctx.beginPath(); ctx.moveTo(padLeft, y); ctx.lineTo(ancho - padRight, y); ctx.stroke();
      ctx.fillText(this._formatoPrecio(p, paso), ancho - padRight + 6, y + 3);
    }
    visibles.forEach((v, i) => {
      const idx = i + offsetVis;
      const x = padLeft + (idx + 0.5) * anchoVela;
      const yOpen = padTop + altoUtil - ((v.open - min) / rango) * altoUtil;
      const yClose = padTop + altoUtil - ((v.close - min) / rango) * altoUtil;
      const yHigh = padTop + altoUtil - ((v.high - min) / rango) * altoUtil;
      const yLow = padTop + altoUtil - ((v.low - min) / rango) * altoUtil;
      const color = v.close >= v.open ? '#26a69a' : '#ef5350';
      ctx.strokeStyle = color; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, yHigh); ctx.lineTo(x, yLow); ctx.stroke();
      ctx.fillStyle = color;
      const yTop = Math.min(yOpen, yClose); const h = Math.max(1, Math.abs(yClose - yOpen));
      ctx.fillRect(x - cuerpoAncho / 2, yTop, cuerpoAncho, h);
    });
    const dibujarMedia = (serie, periodo, color) => {
      if (!serie.length) return;
      ctx.strokeStyle = color; ctx.lineWidth = 1.8; ctx.beginPath(); let primero = true;
      for (let i = 0; i < serie.length; i++) {
        const idxAbs = i + (periodo - 1);
        if (idxAbs < offsetEnTodas) continue;
        const idxRel = idxAbs - offsetEnTodas; const idx = idxRel + offsetVis;
        const x = padLeft + (idx + 0.5) * anchoVela;
        const y = padTop + altoUtil - ((serie[i] - min) / rango) * altoUtil;
        if (primero) { ctx.moveTo(x, y); primero = false; } else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };
    dibujarMedia(mm10, 10, '#f5c542');
    dibujarMedia(mm20, 20, '#b18cff');
    if (game.jugadaActiva) {
      const precioApertura = game.jugadaActiva.precioApertura;
      const yAp = padTop + altoUtil - ((precioApertura - min) / rango) * altoUtil;
      const colorAp = game.jugadaActiva.direccion === 'arriba' ? '#4CAF50' : '#ff5c38';
      ctx.strokeStyle = colorAp; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(padLeft, yAp); ctx.lineTo(ancho - padRight, yAp); ctx.stroke();
      ctx.setLineDash([]);
      const anchoEtiqueta = padRight - 8, altoEtiqueta = 16;
      ctx.fillStyle = colorAp; ctx.fillRect(ancho - padRight + 4, yAp - altoEtiqueta / 2, anchoEtiqueta, altoEtiqueta);
      ctx.fillStyle = '#000'; ctx.font = 'bold 10px sans-serif';
      ctx.fillText(precioApertura.toFixed(2), ancho - padRight + 8, yAp + 3);
    }
    const yPrecio = padTop + altoUtil - ((precioActual - min) / rango) * altoUtil;
    ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(padLeft, yPrecio); ctx.lineTo(ancho - padRight, yPrecio); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffb74d'; ctx.fillRect(ancho - padRight + 4, yPrecio - 8, padRight - 8, 16);
    ctx.fillStyle = '#000'; ctx.font = 'bold 10px sans-serif';
    ctx.fillText(precioActual.toFixed(2), ancho - padRight + 8, yPrecio + 3);
    this._dibujarEjeTiempo(ctx, game, visibles, padLeft, padTop + altoUtil, anchoUtil, anchoVela, offsetVis);
  },
  _dibujarEjeTiempo: function (ctx, game, visibles, padLeft, yLinea, anchoUtil, anchoVela, offsetVis) {
    const periodoMs = game.periodoVela * 1000;
    const totalVisibles = visibles.length;
    if (!totalVisibles) return;
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(padLeft, yLinea); ctx.lineTo(padLeft + anchoUtil, yLinea); ctx.stroke();
    ctx.fillStyle = 'rgba(138,153,173,0.85)'; ctx.font = '10px monospace';
    const cadaCuantas = Math.max(1, Math.round(totalVisibles / 6));
    for (let i = totalVisibles - 1; i >= 0; i -= cadaCuantas) {
      const vela = visibles[i];
      const t = vela.t || (Date.now() - (totalVisibles - 1 - i) * periodoMs);
      const idx = i + offsetVis;
      const x = padLeft + (idx + 0.5) * anchoVela;
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.beginPath(); ctx.moveTo(x, yLinea); ctx.lineTo(x, yLinea + 5); ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillText(this._formatoTiempo(t, game.periodoVela), x, yLinea + 18);
    }
    ctx.textAlign = 'left';
  },
  _formatoTiempo: function (tMs, periodoSegundos) {
    const d = new Date(tMs);
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    if (periodoSegundos < 60) return `${hh}:${mm}:${ss}`;
    if (periodoSegundos < 3600) return `${hh}:${mm}`;
    const dd = String(d.getDate()).padStart(2, '0');
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    if (periodoSegundos < 86400) return `${dd}/${mes} ${hh}:${mm}`;
    if (periodoSegundos < 86400 * 30) return `${dd}/${mes}`;
    const meses = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
    return `${meses[d.getMonth()]} ${d.getFullYear()}`;
  },
  _pasoRedondo: function (rango) {
    const bruto = rango / 5;
    const exp = Math.floor(Math.log10(bruto));
    const base = Math.pow(10, exp);
    const f = bruto / base;
    let paso; if (f <= 1) paso = 1; else if (f <= 2) paso = 2; else if (f <= 5) paso = 5; else paso = 10;
    return paso * base;
  },
  _formatoPrecio: function (p, paso) {
    if (paso >= 1) return p.toFixed(0);
    if (paso >= 0.1) return p.toFixed(1);
    return p.toFixed(2);
  },
  _serieMedia: function (cierres, periodo) {
    const salida = [];
    for (let i = periodo - 1; i < cierres.length; i++) { let suma = 0; for (let j = i - periodo + 1; j <= i; j++) suma += cierres[j]; salida.push(suma / periodo); }
    return salida;
  }
};

/* =========================================================
   7. HTML
   ========================================================= */
window.RGS.Html = {
  contenido: `
    <div id="rgs-bolsa">
      <div id="evento-banner"></div>
      <button id="btn-volver-lobby" title="Volver al lobby"><i data-lucide="chevron-left"></i></button>
      <div id="topbar">
        <div class="item saldo"><i data-lucide="wallet"></i><span>Saldo:</span><strong id="saldo">0</strong></div>
        <div class="item"><i data-lucide="activity"></i><span>Activo:</span><button class="menu-btn" id="btn-selector-activo"><span class="valor" id="val-activo">NovaTek</span><span class="flecha">▾</span></button><select id="selector-activo" style="display:none;"></select></div>
        <div class="item"><i data-lucide="candlestick-chart"></i><span>Vela:</span><button class="menu-btn" id="btn-selector-periodo"><span class="valor" id="val-periodo">10s</span><span class="flecha">▾</span></button><select id="selector-periodo" style="display:none;"></select></div>
        <div class="item precio"><i data-lucide="dollar-sign"></i><span>Precio:</span><strong id="precio">--</strong></div>
        <div class="item"><i data-lucide="pencil"></i><span>Monto:</span><button class="menu-btn" id="btn-monto"><span class="valor" id="val-monto">100</span><span class="flecha">▾</span></button><input type="number" id="monto" value="100" min="10" style="display:none;"></div>
        <div class="item"><i data-lucide="timer"></i><span>Cierre:</span><button class="menu-btn" id="btn-tiempo"><span class="valor" id="val-tiempo">30s</span><span class="flecha">▾</span></button><select id="tiempo" style="display:none;"></select></div>
        <div class="item nivel"><i data-lucide="star"></i><span>Nivel:</span><strong id="nivel">Nv. 1</strong></div>
        <div class="item"><strong id="racha" style="display:none;color:#ff8c1a;font-family:'JetBrains Mono',monospace;">🔥 x0</strong></div>
        <button class="btn-top" id="btn-stats" title="Estadísticas"><i data-lucide="bar-chart-3"></i></button>
        <button class="btn-top" id="btn-compartir" title="Compartir"><i data-lucide="share-2"></i></button>
      </div>
      <div id="tendencia-bar">
        <span class="etiqueta">Tendencia:</span>
        <span id="tendencia-texto" class="tendencia-valor">--</span>
        <span id="tendencia-precision">Precisión: 10%</span>
      </div>
      <div id="zona-grafico"><canvas id="grafico"></canvas></div>
      <div id="zona-controles">
        <div class="fila-botones">
          <button class="btn-dir arriba" id="btn-arriba"><i data-lucide="arrow-up"></i>ARRIBA</button>
          <button class="btn-dir abajo" id="btn-abajo"><i data-lucide="arrow-down"></i>ABAJO</button>
        </div>
        <div id="estado-jugada">Elige activo y abre una jugada</div>
        <div id="resultado-jugada"></div>
      </div>
      <div id="historial"></div>
    </div>
  `,
  render: function (contenedor) {
    if (!contenedor) return;
    contenedor.innerHTML = this.contenido;
    if (window.lucide) lucide.createIcons();
  }
};

/* =========================================================
   8. JUGADAS
   ========================================================= */
window.RGS.Jugadas = {
  JUGADA_KEY: 'rgs_jugada_activa',
  BONUS_RACHA_ACIERTOS: 3,
  BONUS_RACHA_PORCENTAJE: 0.5,

  nivelActual: function (game) { if (!window.RGS.Estado) return 1; const ganancias = window.RGS.Estado.getGananciasRecibidas(); return Math.min(20, Math.floor(ganancias / 250000) + 1); },
  actualizarNivel: function (game) { const nivel = this.nivelActual(game); if (window.RGS.Estado) window.RGS.Estado.setNivel(nivel); const nivelEl = game.contenedor.querySelector('#nivel'); if (nivelEl) nivelEl.textContent = 'Nv. ' + nivel; },
  calcularTendenciaMostrada: function (game) { if (!window.RGS.Analizador) return 'LATERAL'; return window.RGS.Analizador.analizar(game, game.activoActual).direccion; },
  precioTendencia: function (game) { if (!window.RGS.Analizador) return window.RGS.Mercado.precioMostrado(game); return window.RGS.Analizador.analizar(game, game.activoActual).precioTendencia; },
  actualizarTendenciaUI: function (game) {
    const el = game.contenedor.querySelector('#tendencia-texto');
    if (!el) return;
    const analisis = window.RGS.Analizador ? window.RGS.Analizador.analizar(game, game.activoActual) : null;
    let mostrada;
    if (game.jugadaActiva && game.jugadaActiva.tendenciaFija) mostrada = game.jugadaActiva.tendenciaFija;
    else { const t = this.calcularTendenciaMostrada(game); if (!game._tendenciaMostrada || game._tendenciaMostrada !== t) game._tendenciaMostrada = t; mostrada = game._tendenciaMostrada; }
    const patronNombre = analisis ? analisis.patron : null;
    el.textContent = patronNombre ? (mostrada + ' · ' + patronNombre) : mostrada;
    el.className = 'tendencia-valor';
    if (mostrada === 'ALCISTA') el.classList.add('alcista'); else if (mostrada === 'BAJISTA') el.classList.add('bajista'); else el.classList.add('lateral');
    const precEl = game.contenedor.querySelector('#tendencia-precision');
    if (precEl && analisis) precEl.textContent = analisis.precision.toFixed(0) + '%';
  },
  actualizarRachaUI: function (game) {
    const el = game.contenedor.querySelector('#racha');
    if (!el) return;
    const racha = window.RGS.Estado ? window.RGS.Estado.getRachaActual() : 0;
    if (racha > 0) { el.textContent = '🔥 x' + racha; el.style.display = 'inline-block'; } else el.style.display = 'none';
  },
  congelarBotones: function (game, congelar) {
    const c = game.contenedor;
    ['#btn-arriba', '#btn-abajo', '#monto', '#selector-activo', '#selector-periodo', '#tiempo', '#btn-selector-activo', '#btn-selector-periodo', '#btn-tiempo', '#btn-monto'].forEach(s => { const el = c.querySelector(s); if (el) el.disabled = congelar; });
  },
  _persistirJugada: function (jugada) {
    try {
      if (!jugada) { localStorage.removeItem(this.JUGADA_KEY); return; }
      localStorage.setItem(this.JUGADA_KEY, JSON.stringify({ activoId: jugada.activo.id, direccion: jugada.direccion, monto: jugada.monto, precioApertura: jugada.precioApertura, tiempoCierre: jugada.tiempoCierre, inicio: jugada.inicio, tendenciaFija: jugada.tendenciaFija, precioTendenciaFijo: jugada.precioTendenciaFijo }));
    } catch (e) {}
  },
  recuperarJugadaHuerfana: function (game) {
    try {
      const raw = localStorage.getItem(this.JUGADA_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      const activo = game.activos.find(a => a.id === data.activoId) || game.activoActual;
      const restante = data.tiempoCierre - (Date.now() - data.inicio) / 1000;
      if (restante <= 0) {
        const precioCierre = activo.precio;
        const gano = data.direccion === 'arriba' ? precioCierre > data.precioApertura : precioCierre < data.precioApertura;
        if (gano) { const ganancia = data.monto * game.multiplicadorGanancia; window.RGS.Core.Economia.agregar(ganancia); if (window.RGS.Estado) window.RGS.Estado.sumarGananciaRecibida(ganancia - data.monto); window.RGS.Notificar(`✅ Jugada huérfana ganada: +${ganancia.toFixed(0)} 🪙`); if (window.RGS.Audio) window.RGS.Audio.playGanar(); }
        else { window.RGS.Notificar(`❌ Jugada huérfana perdida: -${data.monto} 🪙`); if (window.RGS.Audio) window.RGS.Audio.playPerder(); }
        if (window.RGS.Estado) window.RGS.Estado.sumarOperacion();
        this._persistirJugada(null); game._actualizarSaldoUI(); return;
      }
      game.jugadaActiva = { direccion: data.direccion, monto: data.monto, activo: activo, precioApertura: data.precioApertura, tiempoCierre: data.tiempoCierre, inicio: data.inicio, intervalo: null, tendenciaFija: data.tendenciaFija, precioTendenciaFijo: data.precioTendenciaFijo };
      this.congelarBotones(game, true);
      window.RGS.Notificar(`⏳ Jugada reanudada: ${restante.toFixed(1)}s restantes`);
      this._arrancarIntervalo(game);
      window.RGS.Grafico.dibujar(game);
    } catch (e) { this._persistirJugada(null); }
  },
  _arrancarIntervalo: function (game) {
    const c = game.contenedor;
    c.querySelector('#estado-jugada').textContent = `Jugada activa: ${game.jugadaActiva.direccion === 'arriba' ? '⬆️' : '⬇️'} ${game.jugadaActiva.monto}`;
    game.jugadaActiva.intervalo = setInterval(() => {
      if (!game.jugadaActiva) return;
      const restante = Math.max(0, game.jugadaActiva.tiempoCierre - (Date.now() - game.jugadaActiva.inicio) / 1000);
      c.querySelector('#estado-jugada').textContent = `Jugada activa: ${game.jugadaActiva.direccion === 'arriba' ? '⬆️' : '⬇️'} ${game.jugadaActiva.monto} — cierra en ${restante.toFixed(1)}s`;
      if (restante <= 0) { clearInterval(game.jugadaActiva.intervalo); this.resolver(game); }
    }, 100);
  },
  iniciar: function (game, direccion) {
    if (game.jugadaActiva) return;
    const c = game.contenedor;
    const monto = parseInt(c.querySelector('#monto').value, 10);
    const tiempo = parseInt(c.querySelector('#tiempo').value, 10);
    if (isNaN(monto) || monto < game.montoMinimo) { if (window.RGS.Audio) window.RGS.Audio.playError(); return window.RGS.Notificar('Monto inválido (mínimo ' + game.montoMinimo + ')'); }
    if (!window.RGS.Core.Economia.gastar(monto)) { if (window.RGS.Audio) window.RGS.Audio.playError(); return window.RGS.Notificar('Saldo insuficiente'); }
    const precioApertura = window.RGS.Mercado.precioMostrado(game);
    const tendenciaFija = game._tendenciaMostrada || this.calcularTendenciaMostrada(game);
    const precioTendenciaFijo = this.precioTendencia(game);
    game.jugadaActiva = { direccion, monto, activo: game.activoActual, precioApertura, tiempoCierre: tiempo, inicio: Date.now(), intervalo: null, tendenciaFija, precioTendenciaFijo };
    this._persistirJugada(game.jugadaActiva);
    this.congelarBotones(game, true);
    c.querySelector('#estado-jugada').textContent = `Jugada abierta: ${direccion === 'arriba' ? '⬆️' : '⬇️'} ${monto} (${game.activoActual.nombre})`;
    c.querySelector('#resultado-jugada').textContent = '';
    if (window.RGS.Animaciones) { const btn = c.querySelector(direccion === 'arriba' ? '#btn-arriba' : '#btn-abajo'); window.RGS.Animaciones.pressBoton(btn); }
    if (window.RGS.Audio) window.RGS.Audio.playAbrir();
    if (window.RGS.Core && window.RGS.Core.Telegram) window.RGS.Core.Telegram.vibrar('light');
    window.RGS.Grafico.dibujar(game);
    this._arrancarIntervalo(game);
  },
  resolver: function (game) {
  if (!game.jugadaActiva) { this.congelarBotones(game, false); return; }

  const activo = game.jugadaActiva.activo;
  const precioCierre = activo.precio;
  const apertura = game.jugadaActiva.precioApertura;
  const direccion = game.jugadaActiva.direccion;
  const monto = game.jugadaActiva.monto;

  let gano;
  if (direccion === 'arriba') gano = precioCierre > apertura;
  else if (direccion === 'abajo') gano = precioCierre < apertura;
  else gano = false;

  const c = game.contenedor;
  const resultadoEl = c.querySelector('#resultado-jugada');

  const nivelAntes = this.nivelActual(game);

  try {
    if (gano) {
      /* ... todo igual ... */
    try {
      if (gano) {
        const ganancia = monto * game.multiplicadorGanancia;
        let bonusRacha = 0; let rachaActual = 0;
        if (window.RGS.Estado) { rachaActual = window.RGS.Estado.sumarRacha(); if (rachaActual >= this.BONUS_RACHA_ACIERTOS) bonusRacha = ganancia * this.BONUS_RACHA_PORCENTAJE; }
        const totalGanado = ganancia + bonusRacha;
        window.RGS.Core.Economia.agregar(totalGanado);
        resultadoEl.innerHTML = `<span class="gana">✅ ¡GANASTE! ${ganancia.toFixed(0)}` + (bonusRacha > 0 ? ` + BONUS x${rachaActual} ${bonusRacha.toFixed(0)}` : '') + ` (${apertura.toFixed(2)} → ${precioCierre.toFixed(2)})</span>`;
        if (window.RGS.Estado) { window.RGS.Estado.sumarGananciaRecibida(ganancia - monto); window.RGS.Estado.sumarOperacion(); window.RGS.Estado.sumarGanada(totalGanado); }
        this._mostrarBroken(game, totalGanado);
        if (window.RGS.Ranking) window.RGS.Ranking.sumarGanancia(game, ganancia - monto);
        if (window.RGS.Animaciones) window.RGS.Animaciones.animarGanancia(game, totalGanado);
        if (window.RGS.Audio) window.RGS.Audio.playGanar();
        if (bonusRacha > 0 && window.RGS.Audio) window.RGS.Audio.playBono();
        if (window.RGS.Core && window.RGS.Core.Telegram) window.RGS.Core.Telegram.vibrar('heavy');
      } else {
        resultadoEl.innerHTML = `<span class="pierde">❌ Perdiste ${monto} (${apertura.toFixed(2)} → ${precioCierre.toFixed(2)})</span>`;
        if (window.RGS.Estado) { window.RGS.Estado.reiniciarRacha(); window.RGS.Estado.sumarOperacion(); window.RGS.Estado.sumarPerdida(monto); }
        if (window.RGS.Ranking) window.RGS.Ranking.sumarGanancia(game, -monto);
        if (window.RGS.Animaciones) window.RGS.Animaciones.animarPerdida(game, monto);
        if (window.RGS.Audio) window.RGS.Audio.playPerder();
        if (window.RGS.Core && window.RGS.Core.Telegram) window.RGS.Core.Telegram.vibrar('medium');
        this._mostrarTienda(game, monto);
      }
      this.agregarHistorial(game, { direccion, activo: activo.nombre, monto, gano });
    } finally {
      if (game.jugadaActiva && game.jugadaActiva.intervalo) clearInterval(game.jugadaActiva.intervalo);
      game.jugadaActiva = null;
      this._persistirJugada(null);
      this.congelarBotones(game, false);
      c.querySelector('#estado-jugada').textContent = 'Libre';
      this.actualizarNivel(game);
      this.actualizarRachaUI(game);
      this.actualizarTendenciaUI(game);
      game._actualizarSaldoUI();
      window.RGS.Grafico.dibujar(game);
      const nivelDespues = this.nivelActual(game);
      if (nivelDespues > nivelAntes) this._mostrarSubidaNivel(game, nivelDespues);
      if (window.RGS.Core.Economia.obtenerSaldo() < 10) this._mostrarBanco(game);
    }
  },
  _mostrarSubidaNivel: function (game, nivel) {
    if (window.RGS.Audio) window.RGS.Audio.playBono();
    const modal = document.createElement('div');
    modal.className = 'rgs-modal-anuncio visible';
    modal.innerHTML = `<div class="rgs-modal-caja"><div class="rgs-modal-titulo">⭐ ¡Nivel ${nivel}!</div><div class="rgs-modal-texto">Has subido de nivel.<br><br><strong>Broken:</strong> ×${nivel + 1}<br><strong>Tienda:</strong> recuperas ${Math.min(100, 10 + (nivel - 1) * 5)}%<br><strong>Banco:</strong> ${1000 * nivel} 🪙</div><button class="rgs-modal-btn ver" id="btn-nivel-ok">¡Seguir!</button></div>`;
    document.body.appendChild(modal);
    modal.querySelector('#btn-nivel-ok').addEventListener('click', () => { if (window.RGS.Audio) window.RGS.Audio.playClick(); modal.remove(); });
  },
  _mostrarBroken: function (game, ganancia) {
    const nivel = this.nivelActual(game);
    const multiplicador = nivel;
    const anuncios = Math.max(1, multiplicador - 1);
    const modal = document.createElement('div');
    modal.className = 'rgs-modal-anuncio visible';
    modal.innerHTML = `<div class="rgs-modal-caja"><div class="rgs-modal-titulo">🏦 Broken — ¡Multiplica tu recompensa!</div><div class="rgs-modal-texto">Ganaste ${ganancia.toFixed(0)} 🪙. Nivel ${nivel}: ve ${anuncios} anuncio${anuncios > 1 ? 's' : ''} y multiplica por <b>×${multiplicador + 1}</b>.</div><button class="rgs-modal-btn ver" id="btn-broken-anuncio">📺 Ver ${anuncios} anuncio${anuncios > 1 ? 's' : ''} y multiplicar</button><button class="rgs-modal-btn no" id="btn-broken-no">No, gracias</button></div>`;
    document.body.appendChild(modal);
    modal.querySelector('#btn-broken-anuncio').addEventListener('click', async () => {
      if (window.RGS.Audio) window.RGS.Audio.playClick();
      modal.remove();
      try {
        for (let i = 0; i < anuncios; i++) await window.RGS.Core.Ads.mostrarRecompensa();
        const extra = ganancia * multiplicador;
        window.RGS.Core.Economia.agregar(extra);
        game._actualizarSaldoUI();
        window.RGS.Notificar(`🏦 ¡Recompensa multiplicada! +${extra.toFixed(0)} 🪙`);
        if (window.RGS.Audio) window.RGS.Audio.playBono();
      } catch (e) { window.RGS.Notificar('No se completó el anuncio'); }
    });
    modal.querySelector('#btn-broken-no').addEventListener('click', () => { if (window.RGS.Audio) window.RGS.Audio.playCerrar(); modal.remove(); });
  },
  _mostrarTienda: function (game, monto) {
    const nivel = this.nivelActual(game);
    const porcentaje = Math.min(100, 10 + (nivel - 1) * 5);
    const anuncios = Math.max(1, Math.ceil(porcentaje / 25));
    const recuperado = monto * (porcentaje / 100);
    const modal = document.createElement('div');
    modal.className = 'rgs-modal-anuncio visible';
    modal.innerHTML = `<div class="rgs-modal-caja"><div class="rgs-modal-titulo">🛒 Tienda — Bono de recuperación</div><div class="rgs-modal-texto">Perdiste ${monto.toFixed(0)} 🪙. Nivel ${nivel}: recupera el <b>${porcentaje}%</b> (${recuperado.toFixed(0)} 🪙) con ${anuncios} anuncio${anuncios > 1 ? 's' : ''}.</div><button class="rgs-modal-btn ver" id="btn-tienda-anuncio">📺 Ver ${anuncios} anuncio${anuncios > 1 ? 's' : ''} y recuperar</button><button class="rgs-modal-btn no" id="btn-tienda-no">No, gracias</button></div>`;
    document.body.appendChild(modal);
    modal.querySelector('#btn-tienda-anuncio').addEventListener('click', async () => {
      if (window.RGS.Audio) window.RGS.Audio.playClick();
      modal.remove();
      try {
        for (let i = 0; i < anuncios; i++) await window.RGS.Core.Ads.mostrarRecompensa();
        window.RGS.Core.Economia.agregar(recuperado);
        game._actualizarSaldoUI();
        window.RGS.Notificar(`🛒 Recuperaste ${recuperado.toFixed(0)} 🪙`);
        if (window.RGS.Audio) window.RGS.Audio.playComprar();
      } catch (e) { window.RGS.Notificar('No se completó el anuncio'); }
    });
    modal.querySelector('#btn-tienda-no').addEventListener('click', () => { if (window.RGS.Audio) window.RGS.Audio.playCerrar(); modal.remove(); });
  },
  _mostrarBanco: function (game) {
    const nivel = this.nivelActual(game);
    const inyeccion = 1000 * nivel;
    const anuncios = Math.max(1, Math.ceil(nivel / 3));
    const modal = document.createElement('div');
    modal.className = 'rgs-modal-anuncio visible';
    modal.innerHTML = `<div class="rgs-modal-caja"><div class="rgs-modal-titulo">🏛️ Banco — Inyección de capital</div><div class="rgs-modal-texto">Te has quedado sin monedas. Nivel ${nivel}: el banco te ofrece <b>${inyeccion} 🪙</b> con ${anuncios} anuncio${anuncios > 1 ? 's' : ''}.</div><button class="rgs-modal-btn ver" id="btn-banco-anuncio">📺 Ver ${anuncios} anuncio${anuncios > 1 ? 's' : ''} y recibir ${inyeccion} 🪙</button><button class="rgs-modal-btn no" id="btn-banco-no">No, gracias</button></div>`;
    document.body.appendChild(modal);
    modal.querySelector('#btn-banco-anuncio').addEventListener('click', async () => {
      if (window.RGS.Audio) window.RGS.Audio.playClick();
      modal.remove();
      try {
        for (let i = 0; i < anuncios; i++) await window.RGS.Core.Ads.mostrarRecompensa();
        window.RGS.Core.Economia.agregar(inyeccion);
        game._actualizarSaldoUI();
        window.RGS.Notificar(`🏛️ Recibiste ${inyeccion} 🪙 del banco`);
        if (window.RGS.Audio) window.RGS.Audio.playBono();
      } catch (e) { window.RGS.Notificar('No se completó el anuncio'); }
    });
    modal.querySelector('#btn-banco-no').addEventListener('click', () => { if (window.RGS.Audio) window.RGS.Audio.playCerrar(); modal.remove(); });
  },
  abrirEstadisticas: function (game) {
    if (!window.RGS.Estado) return;
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    const e = window.RGS.Estado.getEstadisticas();
    let modal = document.getElementById('rgs-modal-stats');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'rgs-modal-stats';
      modal.className = 'rgs-modal-anuncio';
      modal.innerHTML = `<div class="rgs-modal-caja"><div class="rgs-modal-titulo">📊 Estadísticas</div><div class="rgs-modal-texto" id="rgs-stats-contenido"></div><button class="rgs-modal-btn ver" id="btn-stats-cerrar">Cerrar</button></div>`;
      document.body.appendChild(modal);
      modal.querySelector('#btn-stats-cerrar').addEventListener('click', () => { if (window.RGS.Audio) window.RGS.Audio.playCerrar(); modal.classList.remove('visible'); });
    }
    const cont = modal.querySelector('#rgs-stats-contenido');
    cont.innerHTML = `<div style="text-align:left;line-height:1.8;"><strong>Predicciones totales:</strong> ${e.total}<br><strong>Acertadas:</strong> ${e.ganadas}<br><strong>Falladas:</strong> ${e.perdidas}<br><strong>% Acierto:</strong> ${e.porcentajeAcierto.toFixed(1)}%<br><strong>Racha actual:</strong> 🔥 x${e.rachaActual}<br><strong>Mejor racha:</strong> 🔥 x${e.mejorRacha}<br><strong>Total ganado:</strong> +${e.totalGanado.toFixed(0)} 🪙<br><strong>Total perdido:</strong> -${e.totalPerdido.toFixed(0)} 🪙</div>`;
    modal.classList.add('visible');
  },
  abrirCompartir: function (game) {
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    const cfg = window.configGame || {};
    const url = cfg.urlJuego || '';
    const nombre = cfg.nombreJuego || 'RGS Trader';
    const saldo = window.RGS.Core.Economia.obtenerSaldo();
    const e = window.RGS.Estado ? window.RGS.Estado.getEstadisticas() : { mejorRacha: 0 };
    const texto = `📈 Estoy en ${nombre}!\n💰 Saldo: ${saldo.toLocaleString()} 🪙\n🔥 Mejor racha: x${e.mejorRacha}\n¿Te atreves a superarme?`;
    const shareUrl = url ? `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(texto)}` : `https://t.me/share/url?url=&text=${encodeURIComponent(texto)}`;
    const modal = document.createElement('div');
    modal.className = 'rgs-modal-anuncio visible';
    modal.innerHTML = `<div class="rgs-modal-caja"><div class="rgs-modal-titulo">📤 Compartir</div><div class="rgs-modal-texto" style="text-align:left;background:rgba(255,255,255,0.05);padding:10px;border-radius:8px;font-size:0.72rem;white-space:pre-wrap;">${texto}</div><button class="rgs-modal-btn ver" id="btn-share-tg">📲 Compartir en Telegram</button><button class="rgs-modal-btn no" id="btn-share-copy">📋 Copiar texto</button><button class="rgs-modal-btn no" id="btn-share-cerrar">Cerrar</button></div>`;
    document.body.appendChild(modal);
    modal.querySelector('#btn-share-tg').addEventListener('click', () => {
      if (window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.openTelegramLink) window.Telegram.WebApp.openTelegramLink(shareUrl);
      else window.open(shareUrl, '_blank');
      modal.remove();
    });
    modal.querySelector('#btn-share-copy').addEventListener('click', () => {
      navigator.clipboard.writeText(texto).then(() => { window.RGS.Notificar('📋 Texto copiado'); modal.remove(); }).catch(() => {
        const ta = document.createElement('textarea'); ta.value = texto; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
        window.RGS.Notificar('📋 Texto copiado'); modal.remove();
      });
    });
    modal.querySelector('#btn-share-cerrar').addEventListener('click', () => { if (window.RGS.Audio) window.RGS.Audio.playCerrar(); modal.remove(); });
  },
  agregarHistorial: function (game, registro) {
    try {
      const key = 'rgs_historial_trader';
      const data = JSON.parse(localStorage.getItem(key) || '[]');
      data.unshift(registro);
      localStorage.setItem(key, JSON.stringify(data.slice(0, 10)));
      this.renderHistorial(game);
    } catch (e) {}
  },
  renderHistorial: function (game) {
    const el = game.contenedor.querySelector('#historial');
    if (!el) return;
    try {
      const hist = JSON.parse(localStorage.getItem('rgs_historial_trader') || '[]');
      if (hist.length === 0) { el.innerHTML = '<div style="text-align:center;">Sin predicciones aún</div>'; return; }
      el.innerHTML = hist.map(r => `<div class="hist-item"><span>${r.direccion === 'arriba' ? '⬆️' : '⬇️'} ${r.activo} — ${r.monto} 🪙</span><span class="${r.gano ? 'hist-gana' : 'hist-pierde'}">${r.gano ? 'ACERTÓ' : 'FALLÓ'}</span></div>`).join('');
    } catch (e) {}
  }
};

/* =========================================================
   9. ORQUESTADOR DEL JUEGO
   ========================================================= */
window.RGS.Modulos['game'] = class {
  constructor(configGlobal) {
    this.configGlobal = configGlobal;
    this.contenedor = null;
    this.activos = [];
    this.activoActual = null;
    this.jugadaActiva = null;
    this.intervaloTick = null;
    this.intervaloTendencia = null;
    this._listeners = [];
    this.cfg = {};
    this.tickMs = 200;
    this.maxVelas = 100;
    this.velasVisibles = 50;
    this.periodoVela = 10;
    this.montoMinimo = 10;
    this.multiplicadorGanancia = 1.8;
    this._juegoIniciado = false;
  }

  arrancar(contenedor) {
    this.contenedor = contenedor;
    this._iniciarJuegoReal();
  }

  _iniciarJuegoReal() {
    const cfg = window.configGame || {};
    this.cfg = cfg;
    this.tickMs = cfg.tickMs || 200;
    this.maxVelas = cfg.maxVelas || 100;
    this.velasVisibles = cfg.velasVisibles || 50;
    this.periodoVela = cfg.periodoVelaDefault || 10;
    this.montoMinimo = cfg.montoMinimo || 10;
    this.multiplicadorGanancia = cfg.multiplicadorGanancia || 1.8;
    if (window.RGS.Estado) window.RGS.Estado.cargar();
    if (window.RGS.Audio) window.RGS.Audio.init();
    this._arrancarJuego();
  }

  _arrancarJuego() {
    if (this._juegoIniciado) return;
    this._juegoIniciado = true;
    this.activos = (this.cfg.activos || []).map(a => ({ id: a.id, nombre: a.nombre, precio: a.precio, volatilidad: a.volatilidad, velas: [], velaActual: null, lineaA: [] }));
    this.activoActual = this.activos[0];
    window.RGS.Estilos.inject();
    window.RGS.Html.render(this.contenedor);
    this._iniciarJuego();
  }

  _iniciarJuego() {
    const c = this.contenedor;
    this._poblarTiempos();
    this._poblarPeriodos();
    this._poblarSelectorActivos();
    this.activos.forEach(a => window.RGS.Mercado.generarVelasIniciales(this, a));
    window.RGS.Grafico.redimensionar(this);
    this._actualizarSaldoUI();
    window.RGS.Grafico.dibujar(this);
    window.RGS.Jugadas.renderHistorial(this);
    window.RGS.Jugadas.actualizarNivel(this);
    window.RGS.Jugadas.actualizarRachaUI(this);
    window.RGS.Jugadas.actualizarTendenciaUI(this);
    if (window.RGS.Jugadas && window.RGS.Jugadas.recuperarJugadaHuerfana) window.RGS.Jugadas.recuperarJugadaHuerfana(this);

    this._registrarEvento(c.querySelector('#btn-arriba'), 'click', () => { if (window.RGS.Animaciones) window.RGS.Animaciones.pressBoton(c.querySelector('#btn-arriba')); window.RGS.Jugadas.iniciar(this, 'arriba'); });
    this._registrarEvento(c.querySelector('#btn-abajo'), 'click', () => { if (window.RGS.Animaciones) window.RGS.Animaciones.pressBoton(c.querySelector('#btn-abajo')); window.RGS.Jugadas.iniciar(this, 'abajo'); });
    this._registrarEvento(c.querySelector('#btn-stats'), 'click', () => window.RGS.Jugadas.abrirEstadisticas(this));
    this._registrarEvento(c.querySelector('#btn-compartir'), 'click', () => window.RGS.Jugadas.abrirCompartir(this));
    this._registrarEvento(c.querySelector('#btn-selector-activo'), 'click', () => this._abrirMenuActivo());
    this._registrarEvento(c.querySelector('#btn-selector-periodo'), 'click', () => this._abrirMenuPeriodo());
    this._registrarEvento(c.querySelector('#btn-tiempo'), 'click', () => this._abrirMenuCierre());
    this._registrarEvento(c.querySelector('#btn-monto'), 'click', () => this._abrirMenuMonto());
    this._registrarEvento(c.querySelector('#btn-volver-lobby'), 'click', () => this._volverAlLobby());

    window.addEventListener('rgs:saldoActualizado', this._onSaldoActualizado = () => { this._actualizarSaldoUI(); });
    this.intervaloTick = setInterval(() => window.RGS.Mercado.tick(this), this.tickMs);
    this.intervaloTendencia = setInterval(() => { this.activos.forEach(a => { if (Math.random() < 0.35) window.RGS.Mercado.cambiarTendenciaAleatoria(a); }); }, 20000);
    this._registrarEvento(window, 'resize', () => { window.RGS.Grafico.redimensionar(this); window.RGS.Grafico.dibujar(this); });
    if (window.RGS.Marquesina) window.RGS.Marquesina.actualizarTop10(this);
    setInterval(() => { if (window.RGS.Marquesina) window.RGS.Marquesina.actualizarTop10(this); }, 60000);
  }

  _volverAlLobby() {
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    if (this.intervaloTick) { clearInterval(this.intervaloTick); this.intervaloTick = null; }
    if (this.intervaloTendencia) { clearInterval(this.intervaloTendencia); this.intervaloTendencia = null; }
    if (this.jugadaActiva && this.jugadaActiva.intervalo) { clearInterval(this.jugadaActiva.intervalo); this.jugadaActiva = null; if (window.RGS.Jugadas) window.RGS.Jugadas._persistirJugada(null); }
    this._listeners.forEach(l => l.el.removeEventListener(l.tipo, l.fn));
    this._listeners = [];
    if (this._onSaldoActualizado) { window.removeEventListener('rgs:saldoActualizado', this._onSaldoActualizado); this._onSaldoActualizado = null; }
    if (this.contenedor) this.contenedor.innerHTML = '';
    this.activos = []; this.activoActual = null; this.jugadaActiva = null; this._juegoIniciado = false;
    const canvas = document.getElementById('rgs-canvas');
    if (canvas) canvas.classList.remove('visible');
    if (window.RGS.Lobby && this._lobbyConfig) {
      window.RGS.Lobby.montar(this._lobbyConfig);
      if (window.RGS.Audio) window.RGS.Audio.iniciarMusicaLobby();
    }
  }

  _registrarEvento(el, tipo, fn) { if (!el) return; el.addEventListener(tipo, fn); this._listeners.push({ el, tipo, fn }); }

  _poblarTiempos() {
    const sel = this.contenedor.querySelector('#tiempo');
    const opciones = (this.cfg.tiemposCierre || [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60]);
    sel.innerHTML = opciones.map(v => `<option value="${v}" ${v === 30 ? 'selected' : ''}>${v}s</option>`).join('');
    const val = this.contenedor.querySelector('#val-tiempo'); if (val) val.textContent = '30s';
    sel.onchange = () => { window.RGS.Jugadas.actualizarTendenciaUI(this); window.RGS.Grafico.dibujar(this); };
  }
  _poblarPeriodos() {
    const sel = this.contenedor.querySelector('#selector-periodo');
    const opciones = (this.cfg.periodosVela || [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60]);
    sel.innerHTML = opciones.map(v => `<option value="${v}" ${v === this.periodoVela ? 'selected' : ''}>${v}s</option>`).join('');
    const val = this.contenedor.querySelector('#val-periodo'); if (val) val.textContent = this.periodoVela + 's';
    sel.onchange = () => {
      if (this.jugadaActiva) { sel.value = this.periodoVela; return; }
      this.periodoVela = parseInt(sel.value, 10);
      window.RGS.Mercado.generarVelasIniciales(this, this.activoActual);
      window.RGS.Grafico.dibujar(this);
      window.RGS.Jugadas.renderHistorial(this);
    };
  }
  _poblarSelectorActivos() {
    const sel = this.contenedor.querySelector('#selector-activo');
    sel.innerHTML = this.activos.map(a => `<option value="${a.id}">${a.nombre}</option>`).join('');
    const val = this.contenedor.querySelector('#val-activo'); if (val && this.activoActual) val.textContent = this.activoActual.nombre;
    sel.onchange = () => {
      if (this.jugadaActiva) { sel.value = this.activoActual.id; window.RGS.Notificar('No puedes cambiar de activo con una jugada abierta'); return; }
      this.activoActual = this.activos.find(a => a.id === sel.value);
      if (val) val.textContent = this.activoActual.nombre;
      window.RGS.Grafico.dibujar(this);
      window.RGS.Jugadas.actualizarTendenciaUI(this);
    };
  }

  _abrirMenuActivo() {
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    if (this.jugadaActiva) { window.RGS.Notificar('Jugada abierta'); return; }
    const opciones = this.activos.map(a => ({ id: a.id, nombre: a.nombre }));
    const sel = this.contenedor.querySelector('#selector-activo');
    this._abrirMenu({ titulo: 'Seleccionar Activo', opciones, valorActual: sel.value, onSelect: (id) => { sel.value = id; sel.dispatchEvent(new Event('change')); const val = this.contenedor.querySelector('#val-activo'); if (val) val.textContent = this.activoActual.nombre; } });
  }
  _abrirMenuPeriodo() {
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    if (this.jugadaActiva) { window.RGS.Notificar('Jugada abierta'); return; }
    const opciones = (this.cfg.periodosVela || [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60]).map(v => ({ id: String(v), nombre: v + 's' }));
    const sel = this.contenedor.querySelector('#selector-periodo');
    this._abrirMenu({ titulo: 'Seleccionar Vela', opciones, valorActual: sel.value, onSelect: (id) => { sel.value = id; sel.dispatchEvent(new Event('change')); const val = this.contenedor.querySelector('#val-periodo'); if (val) val.textContent = id + 's'; } });
  }
  _abrirMenuCierre() {
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    const opciones = (this.cfg.tiemposCierre || [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60]).map(v => ({ id: String(v), nombre: v + 's' }));
    const sel = this.contenedor.querySelector('#tiempo');
    this._abrirMenu({ titulo: 'Seleccionar Cierre', opciones, valorActual: sel.value, onSelect: (id) => { sel.value = id; sel.dispatchEvent(new Event('change')); const val = this.contenedor.querySelector('#val-tiempo'); if (val) val.textContent = id + 's'; } });
  }
  _abrirMenuMonto() {
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    const input = this.contenedor.querySelector('#monto');
    const val = this.contenedor.querySelector('#val-monto');
    let buffer = String(parseInt(input.value, 10) || 100);
    Swal.fire({
      title: 'Monto de la jugada',
      html: `<div class="rgs-teclado-wrap"><div class="rgs-teclado-display" id="swal-monto-display">${buffer}</div><div class="rgs-teclado-grid">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button class="rgs-tecla" data-tecla="${n}">${n}</button>`).join('')}<button class="rgs-tecla rgs-tecla-borrar" data-tecla="borrar">⌫</button><button class="rgs-tecla" data-tecla="0">0</button><button class="rgs-tecla rgs-tecla-ok" data-tecla="ok">✓</button></div><div class="rgs-monto-hint">Mínimo ${this.montoMinimo} 🪙</div></div>`,
      showConfirmButton: false, showCancelButton: true, cancelButtonText: 'Cancelar', customClass: { popup: 'rgs-swal' },
      didOpen: () => {
        const display = document.getElementById('swal-monto-display');
        const wrap = document.querySelector('.rgs-teclado-wrap');
        wrap.addEventListener('click', (e) => {
          const btn = e.target.closest('.rgs-tecla'); if (!btn) return;
          const tecla = btn.getAttribute('data-tecla');
          if (tecla === 'borrar') { buffer = buffer.slice(0, -1) || '0'; display.textContent = buffer; return; }
          if (tecla === 'ok') { const v = parseInt(buffer, 10); if (isNaN(v) || v < this.montoMinimo) { Swal.showValidationMessage(`Monto inválido (mínimo ${this.montoMinimo})`); return; } input.value = v; if (val) val.textContent = v; Swal.close(); return; }
          if (buffer === '0') buffer = tecla; else buffer += tecla;
          display.textContent = buffer;
        });
      }
    });
  }
  _abrirMenu({ titulo, opciones, valorActual, onSelect }) {
    if (!window.Swal) return;
    const opcionesHTML = opciones.map(op => { const activa = op.id === valorActual; return `<div class="rgs-opcion ${activa ? 'activa' : ''}" data-valor="${op.id}"><span>${op.nombre}</span>${activa ? '<span class="check">✓</span>' : ''}</div>`; }).join('');
    Swal.fire({ title: titulo, html: `<div class="rgs-opciones">${opcionesHTML}</div>`, showConfirmButton: false, showCloseButton: true, customClass: { popup: 'rgs-swal' }, didOpen: () => { document.querySelectorAll('.rgs-opcion').forEach(el => el.addEventListener('click', () => { onSelect(el.getAttribute('data-valor')); Swal.close(); })); } });
  }

  _actualizarSaldoUI() { const saldoEl = this.contenedor.querySelector('#saldo'); if (saldoEl) saldoEl.textContent = window.RGS.Core.Economia.obtenerSaldo(); }

  destroy() {
    if (this.intervaloTick) clearInterval(this.intervaloTick);
    if (this.intervaloTendencia) clearInterval(this.intervaloTendencia);
    if (this.jugadaActiva && this.jugadaActiva.intervalo) clearInterval(this.jugadaActiva.intervalo);
    this._listeners.forEach(l => l.el.removeEventListener(l.tipo, l.fn));
    this._listeners = [];
    if (this._onSaldoActualizado) window.removeEventListener('rgs:saldoActualizado', this._onSaldoActualizado);
    if (this.contenedor) this.contenedor.innerHTML = '';
    this.contenedor = null;
  }
};
