// 1. CUESTIONARIO
// Cada situación tiene texto, opciones, posición de la mejor opción y explicación
const situaciones = [
  {
    texto: "A un compañero lo excluyen seguido porque no puede comprar lo mismo que los demás.",
    opciones: ["Ignorarlo", "Incluirlo y avisar a alguien de confianza", "Burlarme para encajar"],
    correcta: 1,
    explicacion: "Excluir por condición económica es discriminación. Acompañar y pedir apoyo ayuda."
  },
  {
    texto: "En un chat comparten burlas sobre la orientación sexual de alguien.",
    opciones: ["No reenviarlas y pedir ayuda", "Reaccionar con risas", "Reenviarlas"],
    correcta: 0,
    explicacion: "Difundir burlas aumenta el daño. Guarda la evidencia sin compartirla y acude con una persona adulta."
  },
  {
    texto: "No dejan participar a una alumna en una actividad \"porque es de hombres\".",
    opciones: ["Aceptar que así es", "Insultar a quien lo dijo", "Apoyar que participe y avisar a un docente"],
    correcta: 2,
    explicacion: "Excluir por género es discriminación. Se puede apoyar sin agredir."
  }
];

let actual = 0;
const pregunta = document.getElementById("pregunta");
const opciones = document.getElementById("opciones");
const respuesta = document.getElementById("respuesta");
const siguiente = document.getElementById("siguiente");

function mostrarSituacion() {
  const s = situaciones[actual];
  pregunta.textContent = (actual + 1) + ". " + s.texto;
  opciones.innerHTML = "";
  respuesta.textContent = "";
  siguiente.hidden = true;

  s.opciones.forEach(function (texto, i) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = texto;
    boton.addEventListener("click", function () {
      const inicio = i === s.correcta ? "Buena decisión. " : "Hay una mejor opción. ";
      respuesta.textContent = inicio + s.explicacion;
      siguiente.hidden = false;
    });
    opciones.appendChild(boton);
  });

  siguiente.textContent = actual === situaciones.length - 1 ? "Reiniciar" : "Siguiente";
}

siguiente.addEventListener("click", function () {
  actual = (actual + 1) % situaciones.length; // al final regresa a 0
  mostrarSituacion();
});

mostrarSituacion();

// 2. FILTRO DEL DIRECTORIO
const filtro = document.getElementById("filtro");

filtro.addEventListener("change", function () {
  document.querySelectorAll("#directorio article").forEach(function (tarjeta) {
    tarjeta.hidden = filtro.value !== "todos" && tarjeta.dataset.tipo !== filtro.value;
  });
});

// 3. VALIDACIÓN DEL REPORTE SIMULADO
const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // evita que la página se recargue

  const tipo = document.getElementById("tipo").value;
  const lugar = document.getElementById("lugar").value;
  const descripcion = document.getElementById("descripcion").value.trim();
  const errores = [];

  if (tipo === "") errores.push("elige qué ocurrió");
  if (lugar === "") errores.push("elige dónde");
  if (descripcion.length < 20) errores.push("escribe al menos 20 caracteres");

  if (errores.length > 0) {
    mensaje.className = "error";
    mensaje.textContent = "Falta: " + errores.join(", ") + ".";
    return;
  }

  mensaje.className = "exito";
  mensaje.textContent = "Simulación completada. No se envió ni se guardó nada. Si esto ocurre de verdad, acude con orientación o una persona adulta de confianza.";
  formulario.reset();
});
