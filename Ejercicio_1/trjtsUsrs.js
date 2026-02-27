// Contenedor dnd se insertarán las tarjetas
const contenedor = document.getElementById('cntndrDeTarjetas');

// Función pr Crear Tarjeta d Usuario
// N la cbcra d la Fnc´ se hc: Desestructuración d ls 3 Prmrs Campos
// Uso dl Oprdr   rest   (...datosExtra) pr Capturar el resto Campos
function crearTarjetaUsuario({ nombre, edad, pais, ...datosExtra }) {

  // Crear el Elmnt Tarjeta
  const tarjeta = document.createElement('div');
  tarjeta.className = 'tarjeta';

  // Generar el HTML interno c ls Datos
  // Proceso d datosExtra si s necesario, aqí se convierte n txt
    let extraHTML = '';
    for (const [clave, valor] of Object.entries(datosExtra)) {
        extraHTML += `<p> <strong> ${clave}: </strong> ${valor} </p>`;
    }

    tarjeta.innerHTML = `
        <h3 class="text-[22px] font-bold" > ${nombre} </h3>
        <p> Edad: <span class="font-bold" > ${edad} <span> </p>
        <p> País: <span class="font-bold" > ${pais} <span> </p>

        <div class="extra"> ${extraHTML} </div>
    `;

    contenedor.appendChild(tarjeta); // Agregar la Trjt al Cntndr
}

// Llamo a la func´ 3 vcs .
crearTarjetaUsuario({ 
  nombre: 'Mónica', edad: 28, pais: 'México', 
  profesion: 'Desarrolladora', hobbies: 'Leer' });

crearTarjetaUsuario({ 
  nombre: 'Salma', edad: 35, pais: 'España', 
  empresa: 'TechCorp' });

crearTarjetaUsuario({ 
  nombre: 'María', edad: 22, pais: 'Colombia', 
  rol: 'Diseñadora', intereses: 'Arte'  });
