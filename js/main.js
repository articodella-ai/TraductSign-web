/**
 * TraductSign - Rimay Group
 * Controlador principal de interacción Desktop (30 HU + Assets Reales)
 */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;

  if (localStorage.getItem('ts_contrast') === 'true') {
    document.body.classList.add('high-contrast');
  }
  const savedScale = localStorage.getItem('ts_font_scale');
  if (savedScale) {
    document.documentElement.style.setProperty('--font-scale', savedScale);
  }

  const btnContrast = document.getElementById('btn-toggle-contrast');
  if (btnContrast) {
    btnContrast.addEventListener('click', () => {
      document.body.classList.toggle('high-contrast');
      localStorage.setItem('ts_contrast', document.body.classList.contains('high-contrast'));
    });
  }

  const btnOffline = document.getElementById('btn-toggle-offline');
  if (btnOffline) {
    btnOffline.addEventListener('click', () => {
      const isOffline = btnOffline.classList.toggle('offline');
      btnOffline.textContent = isOffline ? '🟡 Modo Local / Sin Conexión' : '🟢 En Línea';
    });
  }

  if (page === 'inicio') initInicioPage();
  if (page === 'atencion') initAtencionPage();
  if (page === 'frases') initFrasesPage();
  if (page === 'cierre') initCierrePage();
});

/* ==========================================================================
   1. PÁGINA INICIO: Sin parpadeos bruscos en verificación de estado
   ========================================================================== */
function initInicioPage() {
  const viewWelcome = document.getElementById('view-welcome');
  const viewInternet = document.getElementById('view-internet');
  const viewHardware = document.getElementById('view-hardware');
  const viewRoles = document.getElementById('view-roles');
  const subbar = document.getElementById('top-subbar');
  const netIconImg = document.getElementById('net-icon-img');
  const camSilhouetteImg = document.getElementById('cam-silhouette-img');

  const showStep = (target, titleText) => {
    [viewWelcome, viewInternet, viewHardware, viewRoles].forEach(v => v.classList.add('hidden'));
    target.classList.remove('hidden');
    if (titleText) {
      subbar.textContent = titleText;
      subbar.classList.remove('hidden');
    } else {
      subbar.classList.add('hidden');
    }
  };

  document.getElementById('btn-start-check').addEventListener('click', () => {
    showStep(viewInternet, 'Conexión a internet');
    netIconImg.src = '../assets/imagenes/Inicio-ConexInter/Rehacer-internet.png';
    setTimeout(() => {
      netIconImg.src = '../assets/imagenes/Inicio-ConexInter/Check-internetgood.png';
      document.getElementById('net-title').textContent = 'Servicio listo';
      document.getElementById('net-desc').textContent = 'La conexión de internet está disponible.';
      document.getElementById('btn-net-continue').classList.remove('hidden');
    }, 900);
  });

  document.getElementById('btn-sim-net-fail').addEventListener('click', () => {
    netIconImg.src = '../assets/imagenes/Inicio-ConexInter/lost-internet.png';
    document.getElementById('net-title').textContent = 'Sin conexión de internet';
    document.getElementById('net-desc').textContent = 'Revisa la conexión de la ventanilla.';
    document.getElementById('btn-net-continue').classList.add('hidden');
    document.getElementById('btn-net-retry').classList.remove('hidden');
  });

  document.getElementById('btn-net-retry').addEventListener('click', () => {
    netIconImg.src = '../assets/imagenes/Inicio-ConexInter/Rehacer-internet.png';
    document.getElementById('net-title').textContent = 'Reconectando conexión de internet';
    document.getElementById('net-desc').textContent = 'Volviendo a comprobar el acceso a la red.';
    document.getElementById('btn-net-retry').classList.add('hidden');
    setTimeout(() => {
      netIconImg.src = '../assets/imagenes/Inicio-ConexInter/Check-internetgood.png';
      document.getElementById('net-title').textContent = 'Servicio listo';
      document.getElementById('net-desc').textContent = 'La conexión de internet está disponible.';
      document.getElementById('btn-net-continue').classList.remove('hidden');
    }, 900);
  });

  document.getElementById('btn-net-continue').addEventListener('click', () => {
    showStep(viewHardware, 'Verificación de Estado');
  });

  const feedbackCard = document.getElementById('dynamic-feedback-card');
  const checklist = document.getElementById('selftest-checklist');
  const camFrame = document.getElementById('cam-frame');
  const camGuide = document.getElementById('cam-guide');
  const postureHint = document.getElementById('cam-posture-hint');
  let micStep = 0;
  let lightStep = 0;

  // Cámara: cambio limpio y estable sin parpadeos rápidos
  document.getElementById('btn-test-cam').addEventListener('click', () => {
    subbar.textContent = 'Cámara';
    checklist.classList.add('hidden');
    camSilhouetteImg.src = '../assets/imagenes/Inicio-VerifiEstado/cámara-correcto.png';
    postureHint.textContent = 'Cámara verificada y encuadre estable';
    feedbackCard.className = 'feedback-alert-box alert-orange';
    feedbackCard.textContent = 'Cámara lista';
    feedbackCard.classList.remove('hidden');
  });

  // Micrófono: estado estable por clic (sin encadenar parpadeos automáticos)
  document.getElementById('btn-test-mic').addEventListener('click', () => {
    const micIcon = document.getElementById('mic-icon-badge');
    const chkMic = document.getElementById('chk-mic-item');
    checklist.classList.remove('hidden');

    if (micStep === 0) {
      camFrame.classList.add('error-border');
      micIcon.classList.add('error');
      chkMic.innerHTML = '<img src="../assets/imagenes/incorrecto-icon.png" alt="" class="ui-icon-img"> Micrófono <span style="float:right;">🎙️</span>';
      feedbackCard.className = 'feedback-alert-box alert-red';
      feedbackCard.textContent = 'Soporte técnico va en cargo.';
      feedbackCard.classList.remove('hidden');
      micStep = 1;
    } else {
      camFrame.classList.remove('error-border');
      micIcon.classList.remove('error');
      chkMic.innerHTML = '<img src="../assets/imagenes/bien-icon.png" alt="" class="ui-icon-img"> Micrófono <span style="float:right;">🎙️</span>';
      feedbackCard.className = 'feedback-alert-box alert-green';
      feedbackCard.textContent = 'Módulo 100% Operativo';
      feedbackCard.classList.remove('hidden');
      micStep = 0;
    }
  });

  // Iluminación: alternancia directa sin parpadeo
  document.getElementById('btn-test-light').addEventListener('click', () => {
    subbar.textContent = 'Iluminación';
    if (lightStep === 0) {
      camFrame.classList.add('low-light');
      camGuide.classList.remove('yellow-light');
      postureHint.textContent = 'Iluminación baja detectada';
      lightStep = 1;
    } else {
      camFrame.classList.remove('low-light');
      camGuide.classList.add('yellow-light');
      postureHint.textContent = 'Iluminación compensada';
      lightStep = 0;
    }
  });

  document.getElementById('btn-sim-glare').addEventListener('click', () => {
    subbar.textContent = 'Control de Contraste';
    feedbackCard.className = 'feedback-alert-box alert-gray';
    feedbackCard.textContent = 'Baje la persiana del ventanal para continuar la lectura de señas.';
    feedbackCard.classList.remove('hidden');
  });

  document.getElementById('btn-go-roles').addEventListener('click', () => {
    showStep(viewRoles, 'Tipo de módulo');
  });

  document.getElementById('btn-back-to-hw').addEventListener('click', () => {
    showStep(viewHardware, 'Verificación de Estado');
  });

  document.getElementById('select-assistant').addEventListener('click', () => {
    localStorage.setItem('ts_role', 'asistente');
    window.location.href = 'frases.html?role=asistente';
  });

  document.getElementById('select-user').addEventListener('click', () => {
    localStorage.setItem('ts_role', 'usuario');
    window.location.href = 'atencion.html';
  });
}

/* ==========================================================================
   2. PÁGINA ATENCIÓN: Perfil de Usuario, FAQ y Atención
   ========================================================================== */
function initAtencionPage() {
  const subbar = document.getElementById('user-subbar');
  const sections = {
    tutorial: document.getElementById('sec-tutorial'),
    access: document.getElementById('sec-access-methods'),
    dni: document.getElementById('sec-dni-form'),
    qr: document.getElementById('sec-qr-login'),
    hub: document.getElementById('sec-attention-hub'),
    lsp: document.getElementById('sec-lsp-modes'),
    tramites: document.getElementById('sec-mis-tramites'),
    ayuda: document.getElementById('sec-ayuda'),
    config: document.getElementById('sec-config')
  };

  let currentView = 'tutorial';
  const showUserSection = (key, title) => {
    Object.values(sections).forEach(s => s.classList.add('hidden'));
    sections[key].classList.remove('hidden');
    subbar.textContent = title;
    currentView = key;
  };

  // Cargar perfil guardado si existe
  const loadProfileForm = () => {
    const saved = JSON.parse(localStorage.getItem('ts_user_profile') || 'null');
    if (!saved) return;
    document.getElementById('prof-nombre').value = saved.nombre || '';
    document.getElementById('prof-apellidos').value = saved.apellidos || '';
    document.getElementById('prof-dni').value = saved.dni || '';
    document.getElementById('prof-pais').value = saved.pais || 'Perú';
    document.getElementById('prof-region').value = saved.region || '';
    if (saved.genero === 'Femenino') document.getElementById('gen-f').checked = true;
    if (saved.genero === 'Masculino') document.getElementById('gen-m').checked = true;
  };
  loadProfileForm();

  // Guardar mini formulario de Perfil de Usuario
  document.getElementById('user-profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const generoChecked = document.querySelector('input[name="prof-genero"]:checked');
    const profileData = {
      nombre: document.getElementById('prof-nombre').value.trim(),
      apellidos: document.getElementById('prof-apellidos').value.trim(),
      dni: document.getElementById('prof-dni').value.trim(),
      pais: document.getElementById('prof-pais').value.trim(),
      region: document.getElementById('prof-region').value.trim(),
      genero: generoChecked ? generoChecked.value : ''
    };
    localStorage.setItem('ts_user_profile', JSON.stringify(profileData));
    if (profileData.dni) localStorage.setItem('ts_user_dni', profileData.dni);
    document.getElementById('profile-saved-status').textContent = '✔ Perfil guardado';
  });

  // Botón superior "Perfil" abre directamente Configuración y Perfil
  document.getElementById('btn-open-profile').addEventListener('click', () => {
    showUserSection('config', 'Configuración y Perfil');
  });

  // Tutorial LSP de 4 pasos
  const tutorialSteps = [
    { img: '../assets/imagenes/lsp-icon.png', title: 'Inicie el tutorial en LSP', desc: 'Aprende de forma visual cómo ingresar con DNI o QR, usar la cámara de señas y confirmar tus trámites.' },
    { img: '../assets/imagenes/tutorial/tarjeta-modPosible3.png', title: '1. Tutorial de acceso (3 formas)', desc: 'Puedes ingresar con DNI (8 dígitos), Escaneo Visual o Código QR.' },
    { img: '../assets/imagenes/tutorial/tarjeta-Ate-LSP.png', title: '2. Tutorial de atención', desc: 'Usa Atención LSP, Frases Rápidas (Banco, Servicios, Hospital) o Teclado de Pictogramas.' },
    { img: '../assets/imagenes/tutorial/tarjeta-btonSalir.png', title: '3. Confirmación y cierre seguro', desc: 'Revisa tus trámites y finaliza limpiando tus datos automáticamente.' }
  ];
  let tutIndex = 0;

  document.getElementById('btn-tut-next').addEventListener('click', () => {
    tutIndex++;
    if (tutIndex < tutorialSteps.length) {
      const step = tutorialSteps[tutIndex];
      document.getElementById('tut-step-badge').textContent = `Paso ${tutIndex + 1} de 4`;
      document.getElementById('tut-visual-img').src = step.img;
      document.getElementById('tut-title').textContent = step.title;
      document.getElementById('tut-desc').textContent = step.desc;
      document.getElementById('btn-tut-next').textContent = tutIndex === 3 ? 'Continuar' : 'Siguiente →';
    } else {
      showUserSection('access', 'Bienvenido');
    }
  });

  document.getElementById('btn-tut-skip').addEventListener('click', () => {
    showUserSection('access', 'Bienvenido');
  });

  document.getElementById('opt-dni').addEventListener('click', () => showUserSection('dni', 'Bienvenido >> Ingrese su DNI'));
  document.getElementById('opt-qr').addEventListener('click', () => showUserSection('qr', 'Escanear QR'));
  document.getElementById('opt-visual').addEventListener('click', () => {
    localStorage.setItem('ts_user_dni', '74829104');
    showUserSection('hub', 'Módulo de atención');
  });

  // Teclado Numérico DNI
  const dniDisplay = document.getElementById('dni-display');
  const dniErr = document.getElementById('dni-error-msg');
  const numpad = document.getElementById('dni-numpad');
  let dniValue = '';

  ['1','2','3','4','5','6','7','8','9','⌫','0','✔'].forEach(key => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'num-key';
    btn.textContent = key;
    btn.addEventListener('click', () => {
      dniErr.textContent = '';
      if (key === '⌫') {
        dniValue = dniValue.slice(0, -1);
      } else if (key === '✔') {
        if (dniValue.length !== 8) {
          dniErr.textContent = 'Son 8 dígitos — Secuencia incorrecta';
          return;
        }
        localStorage.setItem('ts_user_dni', dniValue);
        showUserSection('hub', 'Módulo de atención');
      } else if (dniValue.length < 8) {
        dniValue += key;
      }
      dniDisplay.value = dniValue;
    });
    numpad.appendChild(btn);
  });

  document.getElementById('btn-qr-success').addEventListener('click', () => {
    showUserSection('hub', 'Módulo de atención');
  });

  document.getElementById('btn-qr-expire').addEventListener('click', () => {
    document.getElementById('qr-status-title').textContent = '⚠️ CÓDIGO EXPIRADO — Generando otro código...';
    setTimeout(() => {
      document.getElementById('qr-status-title').textContent = '✅ Nuevo QR generado — Escanea ahora';
    }, 1000);
  });

  document.getElementById('hub-atencion-lsp').addEventListener('click', () => showUserSection('lsp', 'Atención LSP'));
  document.getElementById('hub-mis-tramites').addEventListener('click', () => showUserSection('tramites', 'Mis trámites'));
  document.getElementById('hub-ayuda').addEventListener('click', () => showUserSection('ayuda', 'Ayuda y Preguntas Frecuentes'));
  document.getElementById('hub-config').addEventListener('click', () => showUserSection('config', 'Configuración y Perfil'));

  let repeatCount = 0;
  document.getElementById('btn-repeat-phrase').addEventListener('click', () => {
    if (repeatCount < 3) {
      repeatCount++;
      const banner = document.getElementById('live-subtitle-banner');
      banner.style.outline = '4px solid #22C55E';
      setTimeout(() => banner.style.outline = 'none', 600);
    }
  });

  document.getElementById('btn-expand-subtitles').addEventListener('click', () => {
    document.getElementById('live-subtitle-banner').classList.toggle('expanded');
  });

  document.getElementById('mode-lsp-camera').addEventListener('click', () => {
    document.getElementById('subview-camera-live').classList.remove('hidden');
    document.getElementById('subview-pictograms').classList.add('hidden');
  });

  document.getElementById('btn-sim-bad-pos').addEventListener('click', () => {
    const st = document.getElementById('cam-live-status');
    st.style.color = '#DC2626';
    st.textContent = '❌ Ajustar posición dentro del recuadro (Mitad del cuerpo)';
  });

  document.getElementById('btn-sim-sign').addEventListener('click', () => {
    const st = document.getElementById('cam-live-status');
    st.style.color = '#22C55E';
    st.textContent = '✅ Posición válida — Seña traducida en 0.8s';
  });

  document.getElementById('mode-lsp-pictograms').addEventListener('click', () => {
    document.getElementById('subview-pictograms').classList.remove('hidden');
    document.getElementById('subview-camera-live').classList.add('hidden');
  });

  const sentenceSpan = document.getElementById('picto-sentence');
  document.querySelectorAll('.picto-card').forEach(card => {
    card.addEventListener('click', () => {
      sentenceSpan.textContent += ` ${card.dataset.word}`;
    });
  });

  document.getElementById('btn-clear-picto').addEventListener('click', () => {
    sentenceSpan.textContent = 'Yo';
  });

  document.getElementById('btn-send-picto').addEventListener('click', () => {
    document.getElementById('subtitle-text').textContent = `Usuario (LSP): “${sentenceSpan.textContent}”`;
    showUserSection('hub', 'Módulo de atención');
  });

  const tramitesBox = document.getElementById('tramites-detail-box');
  document.getElementById('btn-gen-ticket').addEventListener('click', () => {
    tramitesBox.innerHTML = `
      <h3 style="color:var(--primary-blue);">🎟️ Ticket Preferencial Generado: <strong>P-023</strong></h3>
      <p>Personas en cola adaptada: <strong>7</strong> • Asignado a Ventanilla 04</p>
    `;
  });

  document.getElementById('btn-show-receipts').addEventListener('click', () => {
    const dni = localStorage.getItem('ts_user_dni') || '98765432';
    tramitesBox.innerHTML = `
      <h3>🧾 Comprobante de Atención</h3>
      <p>Trámite: <strong>Consulta / Atención</strong> | DNI: <strong>${dni}</strong> | Estado: <strong>Atendido</strong></p>
    `;
  });

  document.getElementById('btn-show-history').addEventListener('click', () => {
    tramitesBox.innerHTML = `
      <h3>🗂️ Historial de Trámites (AES-256)</h3>
      <p>• 17/06/2026 — Consulta en ventanilla — <strong>Atendido</strong></p>
      <p>• 18/06/2026 — Ticket preferencial P-023 — <strong>Finalizado</strong></p>
    `;
  });

  document.getElementById('btn-replay-tutorial').addEventListener('click', () => {
    tutIndex = 0;
    document.getElementById('tut-visual-img').src = tutorialSteps[0].img;
    document.getElementById('tut-title').textContent = tutorialSteps[0].title;
    document.getElementById('tut-desc').textContent = tutorialSteps[0].desc;
    showUserSection('tutorial', 'Tutorial');
  });

  document.getElementById('btn-help-contacts').addEventListener('click', () => {
    document.getElementById('ayuda-detail-box').innerHTML = `
      <h3 style="color:var(--primary-blue); margin-bottom:8px;">📞 Contactos de Soporte Accesible</h3>
      <p><strong>Central Rimay Group:</strong> Videollamada LSP disponible en ventanilla • Teléfono accesible: (01) 555-0199.</p>
    `;
  });

  document.getElementById('btn-help-faq').addEventListener('click', () => {
    document.getElementById('ayuda-detail-box').innerHTML = `
      <h3 style="color:var(--primary-blue); margin-bottom:10px;">Preguntas Frecuentes (FAQ)</h3>
      <p><strong>1. ¿Cómo ingresar con DNI?</strong> Selecciona “Ingresar con DNI” y digita tus 8 números en el teclado táctil con la guía en LSP.</p>
      <p><strong>2. ¿Cómo usar el código QR?</strong> Escanea el QR de la pantalla con tu teléfono en menos de 3 minutos; si caduca, solicita uno nuevo.</p>
      <p><strong>3. ¿Cómo cambiar la variante regional de LSP o mis datos?</strong> Entra a <strong>Configuración y Perfil</strong> para actualizar tu perfil, región, contraste o tamaño de letra.</p>
      <p><strong>4. ¿Qué pasa al finalizar el trámite?</strong> El sistema limpia automáticamente tus datos y te da 3 segundos para deshacer el cierre si lo necesitas.</p>
    `;
  });

  let largeFont = false;
  document.getElementById('cfg-font-size').addEventListener('click', () => {
    largeFont = !largeFont;
    const scale = largeFont ? '1.2' : '1';
    document.documentElement.style.setProperty('--font-scale', scale);
    localStorage.setItem('ts_font_scale', scale);
  });

  document.getElementById('cfg-contrast').addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
  });

  document.getElementById('select-lsp-region').addEventListener('change', (e) => {
    document.getElementById('region-badge').innerHTML =
      `<img src="../assets/imagenes/idiomas-icon.png" alt="" class="ui-icon-img"> LSP: ${e.target.value}`;
  });

  document.getElementById('btn-human-interpreter').addEventListener('click', () => {
    document.getElementById('subtitle-text').textContent = '🆘 Conectando con Intérprete Humano Certificado en LSP (< 2 min)...';
    showUserSection('hub', 'Módulo de atención');
  });

  document.getElementById('btn-privacy-shield').addEventListener('click', () => {
    document.getElementById('user-workspace').classList.toggle('privacy-blur');
  });

  document.getElementById('btn-user-back').addEventListener('click', () => {
    if (['lsp', 'tramites', 'ayuda', 'config'].includes(currentView)) {
      showUserSection('hub', 'Módulo de atención');
    } else {
      window.location.href = 'index.html';
    }
  });

  document.getElementById('btn-user-home').addEventListener('click', () => {
    showUserSection('hub', 'Módulo de atención');
  });
}

/* ==========================================================================
   3. PÁGINA FRASES: Asistente (sin "retirar/depositar" en Banco y solo 1 video en Comisaría)
                    Usuario sordo separado: Banco, Servicios, Hospital
   ========================================================================== */
function initFrasesPage() {
  const params = new URLSearchParams(window.location.search);
  const role = params.get('role') || localStorage.getItem('ts_role') || 'asistente';
  const isUserRole = role === 'usuario';

  document.getElementById('role-indicator-badge').textContent =
    isUserRole ? 'Modo: Usuario (Banco, Servicios, Hospital)' : 'Modo: Asistente de Ventanilla';

  // Catálogo para ASISTENTE DE VENTANILLA
  const asistenteCatalog = {
    Salud: {
      img: '../assets/imagenes/hospital-icon.png',
      theme: 'theme-salud',
      borderClass: 'sector-salud',
      phrases: [
        { text: '¿Dónde duele?', caption: '¿Dónde te duele?', picto: '👉🤕❓', video: '../assets/videos/Hospital-DonDoler.mp4' },
        { text: '¿Tienes cita hoy?', caption: '¿Tienes una cita hoy?', picto: '👉📅👨‍⚕️❓', video: '../assets/videos/Hospital-citaHoy.mp4' },
        { text: 'Toma tu receta.', caption: 'Toma tu receta', picto: '👊💊📄', video: '../assets/videos/Salud-tomReceta.mp4' }
      ]
    },
    Banco: {
      img: '../assets/imagenes/banco-icon.png',
      theme: 'theme-banco',
      borderClass: 'sector-banco',
      phrases: [
        { text: 'Pon tu tarjeta y clave.', caption: 'Pon tu tarjeta', picto: '👉💳🔐', video: '../assets/videos/Banco-TarjeClave.mp4' },
        { text: 'Toma tu dinero y recibo.', caption: 'Toma tu dinero y recibo', picto: '👉💵🧾', video: '../assets/videos/Banco-TomaTudinero.mp4' }
      ]
    },
    Comisaria: {
      img: '../assets/imagenes/servicios-icon.png',
      theme: 'theme-comisaria',
      borderClass: 'sector-comisaria',
      phrases: [
        { text: '¿Qué pasó?', caption: '¿Qué pasó?', picto: '👉🤔👂❓', video: '../assets/videos/Comisaria-QuePas.mp4' }
      ]
    },
    Municipio: {
      img: '../assets/imagenes/servicios-icon.png',
      theme: 'theme-municipio',
      borderClass: 'sector-municipio',
      phrases: [
        { text: '¿Qué trámite buscas?', caption: '¿Qué trámite buscas?', picto: '👉📋❓', video: '../assets/videos/Munici-tipoTram.mp4' },
        { text: 'Paga en caja primero.', caption: 'Paga en caja primero.', picto: '👊1️⃣💵2️⃣', video: '../assets/videos/Municip-pagCaj.mp4' },
        { text: 'Tu documento está listo.', caption: 'Su trámite está listo', picto: '👍👩‍💼✅', video: '../assets/videos/Munici-TramList.mp4' }
      ]
    }
  };

  // Catálogo exclusivo para USUARIO SORDO: Banco, Servicios, Hospital
  const usuarioCatalog = {
    Banco: {
      img: '../assets/imagenes/banco-icon.png',
      theme: 'theme-banco',
      borderClass: 'sector-banco',
      phrases: [
        { text: 'Necesito ayuda con mi tarjeta y clave.', caption: 'Tarjeta y clave', picto: '💳🔐', video: '../assets/videos/Banco-TarjeClave.mp4', openBanking: true },
        { text: 'Voy a recoger mi dinero y recibo.', caption: 'Dinero y recibo', picto: '💵🧾', video: '../assets/videos/Banco-TomaTudinero.mp4' }
      ]
    },
    Servicios: {
      img: '../assets/imagenes/servicios-icon.png',
      theme: 'theme-municipio',
      borderClass: 'sector-municipio',
      phrases: [
        { text: 'Consulto sobre mi trámite.', caption: 'Tipo de trámite', picto: '📋❓', video: '../assets/videos/Munici-tipoTram.mp4' },
        { text: 'Deseo realizar el pago en caja.', caption: 'Pago en caja', picto: '💵🏦', video: '../assets/videos/Municip-pagCaj.mp4' },
        { text: 'Vengo a recoger mi documento listo.', caption: 'Documento listo', picto: '📄✅', video: '../assets/videos/Munici-TramList.mp4' }
      ]
    },
    Hospital: {
      img: '../assets/imagenes/hospital-icon.png',
      theme: 'theme-salud',
      borderClass: 'sector-salud',
      phrases: [
        { text: 'Tengo dolor y necesito atención.', caption: '¿Dónde duele?', picto: '🤕🏥', video: '../assets/videos/Hospital-DonDoler.mp4' },
        { text: 'Tengo una cita médica programada hoy.', caption: 'Cita hoy', picto: '📅👨‍⚕️', video: '../assets/videos/Hospital-citaHoy.mp4' },
        { text: 'Vengo por mi receta médica.', caption: 'Tomar receta', picto: '💊📄', video: '../assets/videos/Salud-tomReceta.mp4' }
      ]
    }
  };

  const activeCatalog = isUserRole ? usuarioCatalog : asistenteCatalog;
  const sectorsContainer = document.getElementById('sectors-grid-container');
  const viewSectors = document.getElementById('view-sectors');
  const viewPhrases = document.getElementById('view-sector-phrases');
  const viewBanking = document.getElementById('view-secure-banking');
  const subbar = document.getElementById('frases-subbar');
  const breadcrumb = document.getElementById('frases-breadcrumb');

  if (isUserRole) {
    sectorsContainer.style.gridTemplateColumns = 'repeat(3, 1fr)';
  }

  // Renderizar tarjetas según rol
  Object.keys(activeCatalog).forEach(key => {
    const item = activeCatalog[key];
    const card = document.createElement('div');
    card.className = `sector-card ${item.borderClass}`;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.innerHTML = `
      <h3>${key}</h3>
      <img src="${item.img}" alt="${key}" class="ui-icon-xl" style="margin:12px auto 0; display:block;">
    `;

    card.addEventListener('click', () => {
      viewSectors.classList.add('hidden');
      viewBanking.classList.add('hidden');
      viewPhrases.classList.remove('hidden');

      subbar.classList.add('hidden');
      breadcrumb.classList.remove('hidden');
      document.getElementById('bc-sector-name').textContent = key;

      const sideCard = document.getElementById('sidebar-sector-card');
      sideCard.className = `sector-card ${item.borderClass}`;
      document.getElementById('sidebar-sector-title').textContent = key;
      document.getElementById('sidebar-sector-img').src = item.img;

      const listContainer = document.getElementById('dynamic-phrases-list');
      const videoPlayer = document.getElementById('phrase-video-player');
      const activeBadge = document.getElementById('active-phrase-badge');
      videoPlayer.classList.add('hidden');
      activeBadge.classList.add('hidden');
      listContainer.innerHTML = '';

      item.phrases.forEach(ph => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `phrase-pill-btn ${item.theme}`;
        btn.textContent = `• ${ph.text}`;
        btn.addEventListener('click', () => {
          document.getElementById('video-phrase-caption').textContent = `• ${ph.caption}`;
          document.getElementById('video-pictogram-icon').textContent = ph.picto;

          const clipVideo = document.getElementById('lsp-clip-video');
          const clipSource = document.getElementById('lsp-clip-source');
          clipSource.src = ph.video;
          clipVideo.load();
          clipVideo.play().catch(() => {});

          videoPlayer.classList.remove('hidden');

          activeBadge.className = `phrase-pill-btn ${item.theme}`;
          activeBadge.textContent = `• ${ph.text}`;
          activeBadge.classList.remove('hidden');

          if (ph.openBanking && isUserRole) {
            setTimeout(() => {
              viewPhrases.classList.add('hidden');
              viewBanking.classList.remove('hidden');
              renderSecureNumpad(false);
            }, 900);
          }
        });
        listContainer.appendChild(btn);
      });
    });

    sectorsContainer.appendChild(card);
  });

  // Teclado Seguro Bancario
  let bankPhase = 'PIN';
  let secureBuffer = '';
  const secureInput = document.getElementById('secure-input-display');
  const secureFeedback = document.getElementById('secure-feedback');
  const confirmBox = document.getElementById('discrete-confirm-box');

  function renderSecureNumpad(shuffle) {
    const pad = document.getElementById('secure-numpad');
    pad.innerHTML = '';
    let digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    if (shuffle) digits.sort(() => Math.random() - 0.5);
    const keys = [...digits.slice(0, 9), 'Limpiar', digits[9], 'Confirmar'];

    keys.forEach(k => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'num-key';
      btn.style.fontSize = k.length > 1 ? '0.95rem' : '1.35rem';
      btn.textContent = k;
      btn.addEventListener('click', () => {
        secureFeedback.textContent = '';
        if (k === 'Limpiar') {
          secureBuffer = '';
        } else if (k === 'Confirmar') {
          if (bankPhase === 'PIN') {
            if (secureBuffer.length !== 4) {
              secureFeedback.textContent = 'PIN incorrecto. Ingresa 4 dígitos.';
              return;
            }
            bankPhase = 'AMOUNT';
            secureBuffer = '';
            secureInput.type = 'text';
            secureInput.placeholder = 'S/ 0.00';
            document.getElementById('secure-step-label').textContent = '✅ PIN aceptado — Paso 2: Ingresa la cantidad (S/)';
          } else {
            const amount = parseFloat(secureBuffer);
            if (!amount || amount <= 0) {
              secureFeedback.textContent = 'Ingresa una cantidad válida.';
              return;
            }
            document.getElementById('confirm-summary-text').textContent = `Operación Bancaria: S/ ${amount.toFixed(2)}`;
            confirmBox.classList.remove('hidden');
          }
        } else {
          secureBuffer += k;
        }
        secureInput.value = bankPhase === 'PIN' ? secureBuffer : (secureBuffer ? `S/ ${secureBuffer}` : '');
      });
      pad.appendChild(btn);
    });
  }

  document.getElementById('btn-shuffle-keys').addEventListener('click', () => renderSecureNumpad(true));

  document.getElementById('btn-confirm-tx').addEventListener('click', () => {
    confirmBox.innerHTML = '<strong>✅ Transacción confirmada y comprobante generado.</strong>';
  });

  document.getElementById('btn-correct-tx').addEventListener('click', () => {
    confirmBox.classList.add('hidden');
    secureBuffer = '';
    secureInput.value = '';
  });

  let voiceMode = true;
  document.getElementById('btn-voice-mode-toggle').addEventListener('click', (e) => {
    voiceMode = !voiceMode;
    e.target.textContent = voiceMode ? '🎙️ Modo Voz: Óptimo' : '⌨️ Modo Teclado Activo';
  });

  document.getElementById('btn-frases-back').addEventListener('click', () => {
    if (!viewBanking.classList.contains('hidden')) {
      viewBanking.classList.add('hidden');
      viewPhrases.classList.remove('hidden');
    } else if (!viewPhrases.classList.contains('hidden')) {
      viewPhrases.classList.add('hidden');
      viewSectors.classList.remove('hidden');
      breadcrumb.classList.add('hidden');
      subbar.classList.remove('hidden');
    } else {
      window.location.href = isUserRole ? 'atencion.html' : 'index.html';
    }
  });

  document.getElementById('btn-frases-home').addEventListener('click', () => {
    viewPhrases.classList.add('hidden');
    viewBanking.classList.add('hidden');
    viewSectors.classList.remove('hidden');
    breadcrumb.classList.add('hidden');
    subbar.classList.remove('hidden');
  });
}

/* ==========================================================================
   4. PÁGINA CIERRE: Limpieza Automática (3s Deshacer) y Encuesta
   ========================================================================== */
function initCierrePage() {
  const viewClean = document.getElementById('view-auto-clean');
  const viewSurvey = document.getElementById('view-survey');
  const subbar = document.getElementById('cierre-subbar');
  const countdownSpan = document.getElementById('undo-countdown');

  let secondsLeft = 3;
  const timer = setInterval(() => {
    secondsLeft--;
    if (countdownSpan) countdownSpan.textContent = secondsLeft;
    if (secondsLeft <= 0) {
      clearInterval(timer);
      goToSurvey();
    }
  }, 1000);

  const goToSurvey = () => {
    localStorage.removeItem('ts_user_dni');
    viewClean.classList.add('hidden');
    viewSurvey.classList.remove('hidden');
    subbar.textContent = 'Califícanos';
  };

  document.getElementById('btn-undo-close').addEventListener('click', (e) => {
    e.stopPropagation();
    clearInterval(timer);
    window.history.back();
  });

  viewClean.addEventListener('click', () => {
    clearInterval(timer);
    goToSurvey();
  });

  const stars = document.querySelectorAll('.star-item');
  stars.forEach(star => {
    star.addEventListener('click', () => {
      const val = parseInt(star.dataset.val, 10);
      stars.forEach(s => {
        s.classList.toggle('active', parseInt(s.dataset.val, 10) <= val);
      });
    });
  });

  document.querySelectorAll('.reason-chip').forEach(chip => {
    chip.addEventListener('click', () => chip.classList.toggle('selected'));
  });

  document.getElementById('btn-skip-survey').addEventListener('click', () => {
    window.location.href = 'index.html';
  });

  document.getElementById('btn-submit-survey').addEventListener('click', () => {
    window.location.href = 'index.html';
  });
}
