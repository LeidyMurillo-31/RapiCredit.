// 4 vectores para almacenar la información de los clientes
const vecNombres = [];
const vecFechas = [];
const vecProfesiones = [];
const vecSalarios = [];

function procesarSalarios(sal1, sal2, sal3) {
  const s1 = Number(sal1);
  const s2 = Number(sal2);
  const s3 = Number(sal3);

  if (isNaN(s1) || isNaN(s2) || isNaN(s3) || s1 < 0 || s2 < 0 || s3 < 0) {
    throw new Error("Los salarios deben ser valores numéricos válidos.");
  }

  const promedio = (s1 + s2 + s3) / 3;
  const aprobado = promedio > 3000000;

  return {
    salarios: [s1, s2, s3],
    promedio: Math.round(promedio),
    aprobado: aprobado,
    estado: aprobado ? "Aprobado" : "Rechazado"
  };
}

function mostrarPestana(idSeccion, botonSeleccionado) {
  const secciones = document.querySelectorAll(".panel-contenido");
  const botones = document.querySelectorAll(".pestana");

  secciones.forEach((sec) => sec.classList.add("oculto"));
  botones.forEach((btn) => btn.classList.remove("activa"));

  document.getElementById(idSeccion).classList.remove("oculto");
  botonSeleccionado.classList.add("activa");
}

function cerrarSesion() {
  window.location.href = "index.html";
}

function formatearFechaInput(fecha) {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return `${anio}-${mes}-${dia}`;
}

function configurarLimiteFecha() {
  const inputFecha = document.getElementById("fechaNacimiento");
  if (!inputFecha) return;

  const hoy = new Date();
  const hace120Anios = new Date(hoy.getFullYear() - 120, hoy.getMonth(), hoy.getDate());

  inputFecha.max = formatearFechaInput(hoy);
  inputFecha.min = formatearFechaInput(hace120Anios);
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const formLogin = document.getElementById("formLogin");
    if (formLogin) {
      formLogin.addEventListener("submit", login);
    }

    const formCredito = document.getElementById("formCredito");
    if (formCredito) {
      configurarLimiteFecha();
      formCredito.addEventListener("submit", registrarCliente);
    }
  });
}

function login(e) {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const contrasena = document.getElementById("contrasena").value.trim();
  const mensajeError = document.getElementById("mensajeError");

  if (usuario === "Admin1" && contrasena === "Empresa1") {
    mensajeError.classList.add("oculto");
    window.location.href = "credito.html";
  } else {
    mensajeError.classList.remove("oculto");
  }
}

function registrarCliente(e) {
  e.preventDefault();

  const primerNombre = document.getElementById("primerNombre").value.trim();
  const inputFecha = document.getElementById("fechaNacimiento");
  const fechaNacimiento = inputFecha.value;
  const profesion = document.getElementById("profesion").value.trim();
  const sal1 = document.getElementById("salario1").value;
  const sal2 = document.getElementById("salario2").value;
  const sal3 = document.getElementById("salario3").value;

  if (fechaNacimiento < inputFecha.min || fechaNacimiento > inputFecha.max) {
    alert("Ingresa una fecha de nacimiento válida (no mayor a 120 años ni posterior a hoy).");
    return;
  }

  const resultado = procesarSalarios(sal1, sal2, sal3);

  // Almacenamiento en los 4 vectores
  vecNombres.push(primerNombre);
  vecFechas.push(fechaNacimiento);
  vecProfesiones.push(profesion);
  vecSalarios.push({
    salarios: resultado.salarios,
    promedio: resultado.promedio,
    estado: resultado.estado
  });

  const cajaResultado = document.getElementById("resultadoCredito");
  cajaResultado.classList.remove("oculto", "aprobado", "rechazado");
  cajaResultado.classList.add(resultado.aprobado ? "aprobado" : "rechazado");
  cajaResultado.innerHTML = `
    <strong>Cliente:</strong> ${primerNombre}<br>
    <strong>Promedio salarial:</strong> $${resultado.promedio.toLocaleString("es-CO")}<br>
    <strong>Resultado:</strong> Préstamo ${resultado.estado}
  `;

  actualizarTablaClientes();
  document.getElementById("formCredito").reset();
}

function actualizarTablaClientes() {
  const cuerpoTabla = document.getElementById("cuerpoTablaClientes");
  const totalRegistros = document.getElementById("totalRegistros");

  totalRegistros.textContent = `${vecNombres.length} guardados`;
  cuerpoTabla.innerHTML = "";

  for (let i = 0; i < vecNombres.length; i++) {
    const info = vecSalarios[i];
    const claseBadge = info.estado === "Aprobado" ? "badge-aprobado" : "badge-rechazado";

    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${vecNombres[i]}</td>
      <td>${vecFechas[i]}</td>
      <td>${vecProfesiones[i]}</td>
      <td>$${info.promedio.toLocaleString("es-CO")}</td>
      <td><span class="${claseBadge}">${info.estado}</span></td>
    `;
    cuerpoTabla.appendChild(fila);
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { procesarSalarios };
}