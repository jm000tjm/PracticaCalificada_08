// Función pr Renderizar un Producto n la Tabla
function renderProducto({ nombre, precio, stock, ...rest }) {

  const tbody = document.getElementById('tbodyProductos');

  const fila = document.createElement('tr'); // Crear Nueva fila (tr)

  // Crear Celdas (td)
  const celdaNombre = `<td>${nombre}</td>`;
  const celdaPrecio = `<td>$${precio.toFixed(2)}</td>`;
  const celdaStock = `<td>${stock}</td>`;
    
  // Procesar Campos Adicionales c el (...rest)
  const infoAdicional = JSON.stringify(rest);//Convertir el Objeto  rest  n Cdn d Txt

  const celdaRest = `<td> ${ infoAdicional } </td>`;

  // Insrtr Clds n la fila
  fila.innerHTML = celdaNombre + celdaPrecio + celdaStock + celdaRest;

  tbody.appendChild(fila);  // Añadir fila al tbody
}

// Prdcts d Ej
const producto1 = { nombre: "Laptop", precio: 800, stock: 10, marca: "Dell", color: "Negro" };
const producto2 = { nombre: "Mouse", precio: 20, stock: 50, tipo: "Inalámbrico" };
const producto3 = { nombre: "Teclado", precio: 50, stock: 30, retroiluminado: true, color: "RGB" };

// Renderizar Prdcts
renderProducto(producto1);
renderProducto(producto2);
renderProducto(producto3);
