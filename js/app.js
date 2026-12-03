const CLAVE_STORAGE = "navega_seguro_partida";
const CLAVE_HISTORIAL = "navega_seguro_historial_enviados";
const URL_SHEETS = "https://script.google.com/macros/s/AKfycbxsspYoWhLyieLADuXxXaXc2Djag75e_GRPxgW7CTPyYlaZhuT5MPFj6xy4KXyeRe2T-w/exec";

const partida = {
  codigo: "",
  momento: "",
  redes: "",
  indice: 0,
  puntos: 0,
  respondida: false,
  aciertosPorBloque: {},
  opcionesActuales: []
};

const pestanas = document.querySelectorAll(".pestana");
const vistas = {
  inicio: document.getElementById("vista-inicio"),
  simulador: document.getElementById("vista-simulador"),
  "como-funciona": document.getElementById("vista-como-funciona"),
  "quienes-somos": document.getElementById("vista-quienes-somos")
};

const formCodigo = document.getElementById("form-codigo");
const inputCodigo = document.getElementById("input-codigo");
const tituloPregunta = document.getElementById("titulo-pregunta");
const zonaPregunta = document.getElementById("zona-pregunta");
const estadoActual = document.getElementById("estado-actual");
const barraProgresoRelleno = document.getElementById("barra-progreso-relleno");

const resCodigo = document.getElementById("res-codigo");
const resMomento = document.getElementById("res-momento");
const resRedes = document.getElementById("res-redes");
const resProgreso = document.getElementById("res-progreso");
const resPuntos = document.getElementById("res-puntos");

function mezclarArray(lista) {
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copia[i];
    copia[i] = copia[j];
    copia[j] = temp;
  }
  return copia;
}

function guardarEnLocal() {
  try {
    const datosGuardar = {
      codigo: partida.codigo,
      momento: partida.momento,
      redes: partida.redes,
      indice: partida.indice,
      puntos: partida.puntos,
      aciertosPorBloque: partida.aciertosPorBloque
    };
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(datosGuardar));
  } catch (e) {
    // Ignorar fallo de storage
  }
}

function cargarDeLocal() {
  try {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    if (!guardado) return false;
    const datos = JSON.parse(guardado);
    if (!datos || !datos.codigo) return false;

    partida.codigo = datos.codigo;
    partida.momento = datos.momento || "-";
    partida.redes = datos.redes || "-";
    partida.indice = Number(datos.indice) || 0;
    partida.puntos = Number(datos.puntos) || 0;
    partida.respondida = false;
    partida.aciertosPorBloque = datos.aciertosPorBloque || {};
    inputCodigo.value = partida.codigo;
    return true;
  } catch (e) {
    return false;
  }
}

function formatearBloques(aciertosPorBloque) {
  return Object.entries(aciertosPorBloque)
    .map(([nombre, info]) => `${nombre}: ${info.ok}/${info.total}`)
    .join(" | ");
}

function enviarResultadoASheets(payload) {
  try {
    const historial = JSON.parse(localStorage.getItem(CLAVE_HISTORIAL) || "[]");
    historial.push(payload);
    localStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(historial));
  } catch (e) {
    // Ignorar fallo de storage
  }

  if (!URL_SHEETS || URL_SHEETS.includes("PEGA_AQUI")) return Promise.resolve(false);

  return fetch(URL_SHEETS, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  })
    .then(() => true)
    .catch(() => false);
}

function mostrarVista(nombre) {
  for (const [clave, elem] of Object.entries(vistas)) {
    elem.classList.toggle("oculto", clave !== nombre);
  }

  for (const btn of pestanas) {
    btn.classList.toggle("activa", btn.dataset.vista === nombre);
  }
}

function refrescarResumen() {
  const hechas = Math.min(partida.indice + (partida.respondida ? 1 : 0), PREGUNTAS.length);
  const porcentaje = Math.round((hechas / PREGUNTAS.length) * 100);

  resCodigo.textContent = partida.codigo || "-";
  resMomento.textContent = partida.momento || "-";
  resRedes.textContent = partida.redes || "-";
  resProgreso.textContent = `${hechas}/${PREGUNTAS.length}`;
  resPuntos.textContent = `${partida.puntos}`;
  barraProgresoRelleno.style.width = `${porcentaje}%`;
}

function pintarMuestra(item) {
  if (item.tipo === "chat") {
    return `
      <div class="muestra">
        <div class="cabecera-muestra">${item.origen}</div>
        <div class="mensaje-chat">${item.texto}</div>
      </div>
    `;
  }

  if (item.tipo === "aviso") {
    return `
      <div class="muestra aviso">
        <div class="cabecera-muestra">AVISO · ${item.origen}</div>
        <p class="texto-muestra">${item.texto}</p>
      </div>
    `;
  }

  return `
    <div class="muestra publicacion">
      <div class="cabecera-muestra">PUBLICACIÓN · ${item.origen}</div>
      <p class="texto-muestra">${item.texto}</p>
    </div>
  `;
}

function cargarPregunta() {
  partida.respondida = false;
  refrescarResumen();
  guardarEnLocal();

  if (partida.indice >= PREGUNTAS.length) {
    mostrarFinal();
    return;
  }

  const item = PREGUNTAS[partida.indice];
  partida.opcionesActuales = mezclarArray(item.opciones);

  tituloPregunta.textContent = `Pregunta ${partida.indice + 1} · ${item.bloque}`;
  estadoActual.textContent = `${partida.codigo} · ${partida.indice + 1}/${PREGUNTAS.length}`;

  const botones = partida.opcionesActuales
    .map((op, i) => `<button type="button" class="btn-opcion" data-i="${i}">${op.texto}</button>`)
    .join("");

  zonaPregunta.innerHTML = `
    ${pintarMuestra(item)}
    <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;">
      <p class="etiqueta-campo" style="margin-bottom: 0;">${item.pregunta}</p>
      <button type="button" class="btn-secundario" id="btn-pista">Ver pista</button>
    </div>
    <div id="caja-pista" class="caja-pista oculto">${item.pista}</div>
    <div class="lista-opciones">${botones}</div>
    <div id="zona-respuesta"></div>
  `;

  document.getElementById("btn-pista").addEventListener("click", () => {
    document.getElementById("caja-pista").classList.toggle("oculto");
  });

  zonaPregunta.querySelectorAll(".btn-opcion").forEach((btn) => {
    btn.addEventListener("click", () => comprobarRespuesta(Number(btn.dataset.i)));
  });
}

function comprobarRespuesta(indiceElegido) {
  if (partida.respondida) return;
  partida.respondida = true;

  const item = PREGUNTAS[partida.indice];
  const opciones = partida.opcionesActuales;
  const elegida = opciones[indiceElegido];
  const botones = zonaPregunta.querySelectorAll(".btn-opcion");

  botones.forEach((btn, i) => {
    btn.disabled = true;
    if (opciones[i].bien) {
      btn.classList.add("bien");
    } else if (i === indiceElegido) {
      btn.classList.add("mal");
    }
  });

  if (!partida.aciertosPorBloque[item.bloque]) {
    partida.aciertosPorBloque[item.bloque] = { ok: 0, total: 0 };
  }
  partida.aciertosPorBloque[item.bloque].total += 1;

  if (elegida.bien) {
    partida.puntos += 1;
    partida.aciertosPorBloque[item.bloque].ok += 1;
  }

  refrescarResumen();

  const quedaMas = partida.indice + 1 < PREGUNTAS.length;
  const zonaRespuesta = document.getElementById("zona-respuesta");
  zonaRespuesta.innerHTML = `
    <div class="aviso-respuesta">
      <strong>${elegida.bien ? "Bien (+1)" : "No es la mejor opción"}:</strong> ${item.explicacion}
    </div>
    <div style="margin-top: 12px;">
      <button type="button" class="boton" id="btn-siguiente">
        ${quedaMas ? "Siguiente" : "Ver resultado"}
      </button>
    </div>
  `;

  document.getElementById("btn-siguiente").addEventListener("click", () => {
    partida.indice += 1;
    cargarPregunta();
  });
}

function mostrarFinal() {
  tituloPregunta.textContent = "Resultado final";
  estadoActual.textContent = `${partida.codigo} · Terminado`;
  guardarEnLocal();

  const resumenBloques = formatearBloques(partida.aciertosPorBloque);
  const payload = {
    fecha: new Date().toLocaleString("es-ES"),
    codigo: partida.codigo,
    momento: partida.momento,
    redes: partida.redes,
    puntos: partida.puntos,
    total: PREGUNTAS.length,
    bloques: resumenBloques
  };

  enviarResultadoASheets(payload);

  const filasBloques = Object.entries(partida.aciertosPorBloque)
    .map(([nombre, info]) => `
      <div class="fila-bloque-final">
        <span>${nombre}</span>
        <span class="mono">${info.ok}/${info.total}</span>
      </div>
    `)
    .join("");

  zonaPregunta.innerHTML = `
    <p style="font-size: 0.95rem; margin-bottom: 12px;">
      Has sacado <strong>${partida.puntos} de ${PREGUNTAS.length}</strong> puntos (${partida.momento}).
    </p>
    <div class="lista-resumen-bloques">
      ${filasBloques}
    </div>
    <div class="acciones-finales">
      <button type="button" class="boton" id="btn-repetir">Repetir</button>
    </div>
  `;

  document.getElementById("btn-repetir").addEventListener("click", () => {
    partida.indice = 0;
    partida.puntos = 0;
    partida.aciertosPorBloque = {};
    cargarPregunta();
  });
}

for (const btn of pestanas) {
  btn.addEventListener("click", () => mostrarVista(btn.dataset.vista));
}

formCodigo.addEventListener("submit", (e) => {
  e.preventDefault();
  partida.codigo = inputCodigo.value.trim().toUpperCase();
  partida.momento = formCodigo.querySelector('input[name="momento"]:checked')?.value || "Antes de la prueba";
  partida.redes = formCodigo.querySelector('input[name="redes"]:checked')?.value || "No tengo";
  partida.indice = 0;
  partida.puntos = 0;
  partida.aciertosPorBloque = {};

  cargarPregunta();
  mostrarVista("simulador");
});

if (cargarDeLocal()) {
  cargarPregunta();
} else {
  refrescarResumen();
}
