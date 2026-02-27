// Array d Tareas Inicial (Inmutable)
let tareas = [
  { titulo: 'Estudiar JS', descripcion: 'Repasar spread', 
    fecha: '2026-10-01', prioridad: 'Alta' }
];
// Rfrncia al DOM, busco el (ul)
const listaDOM = document.getElementById('listaTareas');

// Fncn agregarTarea
function agregarTarea(nuevaTarea) {
// Mantener sin cambios(Inmutable) el Arry Orgnl: creando Nvo Array Usndo spread
tareas = [...tareas, nuevaTarea];

// Crear elementos HTML
const li = document.createElement('li');
            
// Dsstrctrcn pr obtnr claves: titulo y descripcion,  y ...extra
const { titulo, descripcion, ...extra } = nuevaTarea;
            
li.innerHTML = `
<span> <strong> ${ titulo } </strong>: ${ descripcion } </span>   `;

// Crear btn "Ver más"
const btnVerMas = document.createElement('button');
btnVerMas.innerText = 'Ver más';
            
// Btn Ver más scucha clic pr mostrar Prpdds Adicionales n consola
btnVerMas.addEventListener('click', 
  () => {
    console.log('--- Detalles adicionales ---');
    console.table(extra); // Muestra extra en formato tabla
  });
  li.appendChild(btnVerMas);
  listaDOM.appendChild(li);
}

agregarTarea({ 
  titulo: 'Comprar verduras', 
  descripcion: 'Ir al supermercado', 
  lugar: 'Soriana', 
  hora: '10:00 AM' 
});
        
agregarTarea({ 
  titulo: 'Hacer ejercicio', 
  descripcion: 'Trotar', 
  tipo: 'Cardio' 
});

console.log('Array de tareas actualizado:', tareas);
