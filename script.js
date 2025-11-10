const form = document.getElementById("formMatricula");
const tabla = document.querySelector("#tablaEstudiantes tbody");
const mensajeError = document.getElementById("mensajeError");
const mensajeExito = document.getElementById("mensajeExito");
let contador = 1;

form.addEventListener("submit", function (event) {
    event.preventDefault();
    mensajeError.textContent = "";
    mensajeExito.style.display = "none";

    const nombre = document.getElementById("nombre").value.trim();
    const cedula = document.getElementById("cedula").value.trim();
    const nacimiento = document.getElementById("nacimiento").value;
    const grado = document.getElementById("grado").value;
    const encargado = document.getElementById("encargado").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const seccion = document.querySelector("input[name='seccion']:checked")?.value || "";

    // Validación
    if (!nombre || !cedula || !encargado || !telefono) {
        mensajeError.textContent = "⚠️ Por favor completa todos los campos obligatorios.";
        return;
    }

    // Crear fila
    const fila = document.createElement("tr");
    fila.innerHTML = `
        <td class="numero">${contador++}</td>
        <td>${nombre}</td>
        <td>${cedula}</td>
        <td>${nacimiento || "—"}</td>
        <td>${grado || "—"}</td>
        <td>${encargado}</td>
        <td>${telefono}</td>
        <td>${correo || "—"}</td>
        <td>${seccion || "—"}</td>
    `;
    tabla.appendChild(fila);

    // Mostrar mensaje de éxito ✨
    mensajeExito.style.display = "block";
    mensajeExito.textContent = "✨ ¡Estudiante matriculada con éxito! ✨";

    // Ocultar mensaje después de 3 segundos
    setTimeout(() => {
        mensajeExito.style.display = "none";
    }, 3000);

    form.reset();
});
