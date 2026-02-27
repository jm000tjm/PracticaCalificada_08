// Cntndr DOM
const configContainer = document.getElementById('app-config');
const btnUpdate = document.getElementById('btn-update');

// Estdo Inicial d la Configrción
let appSettings = {
  titulo: "Aplicación Monitoreo24 ",
  version: "Versión 1.0.0",
  tema: "Oscuro",
  idioma: "Español"
};

// Fncn pr CONFIGURAR APP 
const configurarApp = (config) => {
  // Dsstrctrción d Prpdds Principales y Resto
  const { titulo, version, ...resto } = config;

  // Generar HTML pr Prpdds Adicionales
  let adicionalesHTML = '';
  for (const [key, value] of Object.entries(resto)) {
    adicionalesHTML += `<li><strong>${key}:</strong> ${value}</li>`;
  }

  // Renderizar n el DOM
  configContainer.innerHTML = `
    <h3> ${ titulo } </h3>
    <p> Versión: ${ version } </p>
    <div class="additional-info">
      <strong> Extras: </strong>
        <ul> ${ adicionalesHTML } </ul>
      </div>
    `;
};

// RENDERIZADO Inicial 
configurarApp(appSettings);

// Actlzr Cnfgrción Sin RECARGAR (SPREAD) 
btnUpdate.addEventListener('click', () => {
  // Crear Nvo Objt Actualizando Vrsión y Añadiendo/Modificando Prpdds
  appSettings = {
    ...appSettings,                 // Copia las Prpdds Antrrs
    version: "1.1.0",               // Actualiza Versión
    tema: "Claro",                  // Modifica Tema
    autor: "Desarrollador Jaime F." // Añade Prpdd Nva
  };

  // Re-renderizar
  configurarApp(appSettings);
});
