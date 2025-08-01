let usuario = "";
const tramites = {
  aprobado: ["Informe de evaluación"],
  enproceso: ["Solicitud de obras"],
  archivado: ["Petición antigua"]
};

function login() {
  usuario = document.getElementById("user").value.toLowerCase();
  if (usuario !== "admin" && usuario !== "observador") {
    alert("Usuario inválido. Usa 'admin' o 'observador'");
    return;
  }

  document.querySelector(".login").classList.add("hidden");
  document.getElementById("panel").classList.remove("hidden");
  document.getElementById("role").innerText = usuario;

  if (usuario === "admin") {
    document.getElementById("admin-panel").classList.remove("hidden");
  }

  mostrarTramites();
}

function mostrarTramites() {
  ["aprobado", "enproceso", "archivado"].forEach(estado => {
    const ul = document.getElementById(estado);
    ul.innerHTML = "";
    tramites[estado].forEach(tramite => {
      const li = document.createElement("li");
      li.textContent = tramite;
      ul.appendChild(li);
    });
  });
}

function agregarTramite() {
  const nombre = document.getElementById("nuevoTramite").value;
  const estado = document.getElementById("estadoTramite").value;

  if (nombre === "") {
    alert("Ingresa el nombre del trámite");
    return;
  }

  tramites[estado].push(nombre);
  mostrarTramites();
  document.getElementById("nuevoTramite").value = "";
}
