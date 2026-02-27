// Arry d Objts Incl
let listaEstudiantes = [
  { nombre: "Ana", edad: 17, notas: [8, 9, 9] },
  { nombre: "Pedro", edad: 17, notas: [7, 7, 8] }
];

// Renderizar la Tabla n el DOM
// Uso Spread (...) pr recibir ls argumentos 
function mostrarEstudiantes(...estudiantes) {
  const tbody = document.getElementById("cuerpo-tabla");
  tbody.innerHTML = ""; // Limpiar Tabla antes d Renderizar

  estudiantes.forEach(({ nombre, edad, notas }) => {
    // Cálculo dl Promedio usando reduce
    const promedio = notas.reduce((a, b) => a + b, 0) / notas.length;

    const fila = `
      <tr>
        <td>${nombre}</td>
        <td>${edad}</td>
        <td>${promedio.toFixed(2)}</td>
      </tr>
    `;
    tbody.innerHTML += fila;
  });
}

// Fncn pr Actlzr datos sin Mutar el Original
const actualizarEstudiante = (nombreObjetivo, nuevosDatos) => {
  // Uso d .map() y el Operador  spread  pr Crear un Nvo Array
  listaEstudiantes = listaEstudiantes.map(estudiante => 
    estudiante.nombre === nombreObjetivo 
      ? { ...estudiante, ...nuevosDatos } 
      : estudiante
  );
  
  // Volver a Renderizar
  mostrarEstudiantes(...listaEstudiantes);
};

// --- Eventos y Ejecución Inicial ---

// Render inicial
mostrarEstudiantes(...listaEstudiantes);

// Bonus: Botón para actualizar
document.getElementById("btn-actualizar").addEventListener("click", () => {
  actualizarEstudiante("Ana", { notas: [10, 10, 10], edad: 22 });
});
