// --- 3 & 4. Cambiar Contenido Dinámicamente (Alternado) ---
const textoDinamico = document.getElementById('textoDinamico');
const btnCambiarTexto = document.getElementById('btnCambiarTexto');
const TEXTO_ORIGINAL = 'Texto original';
const TEXTO_CAMBIADO = 'Texto cambiado';

btnCambiarTexto.addEventListener('click', () => {
    if (textoDinamico.textContent === TEXTO_ORIGINAL) {
        textoDinamico.textContent = TEXTO_CAMBIADO;
    } else {
        textoDinamico.textContent = TEXTO_ORIGINAL;
    }
});

// --- 5. Manipular Clases CSS (Modo Oscuro) ---
const body = document.getElementById('body');
const btnModoOscuro = document.getElementById('btnModoOscuro');

btnModoOscuro.addEventListener('click', () => {
    // toggle() añade la clase si no existe, o la quita si existe
    body.classList.toggle('oscuro');
});

// 6. Contador Interactivo
const contadorValor = document.getElementById('contadorValor');
const btnSumar = document.getElementById('btnSumar');
const btnRestar = document.getElementById('btnRestar');
const contadorMensaje = document.getElementById('contadorMensaje');
let contador = 0;

btnSumar.addEventListener('click', () => {
    contador++;
    contadorValor.textContent = contador;
    contadorMensaje.textContent = '';
});

btnRestar.addEventListener('click', () => {
    if (contador > 0) {
        contador--;
        contadorValor.textContent = contador;
        contadorMensaje.textContent = '';
    } else {
        contadorMensaje.textContent = 'El contador no puede ser menor a cero.';
    }
});

// 7. Agregar y Eliminar Elementos de una Lista 
const inputLista = document.getElementById('inputLista');
const btnAgregarLi = document.getElementById('btnAgregarLi');
const btnEliminarUltimo = document.getElementById('btnEliminarUltimo');
const listaDinamica = document.getElementById('listaDinamica');
btnAgregarLi.addEventListener('click', () => {
    const texto = inputLista.value.trim();
    if (texto) {
        const nuevoLi = document.createElement('li');
        nuevoLi.textContent = texto;
        listaDinamica.appendChild(nuevoLi);
        inputLista.value = '';
    }
});
btnEliminarUltimo.addEventListener('click', () => {
    const ultimoElemento = listaDinamica.lastElementChild;
    if (ultimoElemento) {
        listaDinamica.removeChild(ultimoElemento);
    }
});

// 8. Validar Formulario con DOM 
const formularioValidacion = document.getElementById('formularioValidacion');
const inputNombre = document.getElementById('inputNombre');
const inputCorreo = document.getElementById('inputCorreo');

formularioValidacion.addEventListener('submit', (event) => {
    event.preventDefault();
    let esValido = true;

    // Función auxiliar para limpiar y mostrar errores
    const manejarError = (input, mensaje) => {
        const spanExistente = input.parentNode.querySelector('.error');
        if (spanExistente) spanExistente.remove();

        if (mensaje) {
            const errorSpan = document.createElement('span');
            errorSpan.textContent = mensaje;
            errorSpan.classList.add('error');
            input.parentNode.insertBefore(errorSpan, input.nextElementSibling);
            esValido = false;
        }
    };
    // Limpiar errores primero
    manejarError(inputNombre, null);
    manejarError(inputCorreo, null);
    // Validar
    if (inputNombre.value.trim() === '') {
        manejarError(inputNombre, 'El campo Nombre es obligatorio.');
    }
    if (inputCorreo.value.trim() === '') {
        manejarError(inputCorreo, 'El campo Correo es obligatorio.');
    }
    if (esValido) {
        alert('Formulario validado con éxito!');
        // Aquí se enviaría el formulario
    }
});

// 9. Galería con Miniaturas
const imgGrande = document.getElementById('imgGrande');
const miniaturasContenedor = document.getElementById('miniaturas');
const placeholderTexto = document.getElementById('placeholderTexto');

miniaturasContenedor.addEventListener('click', (event) => {
    if (event.target.tagName === 'IMG') {
        const urlCompleta = event.target.getAttribute('data-full');
        imgGrande.src = urlCompleta;
        imgGrande.style.display = 'block';
        placeholderTexto.style.display = 'none';
    }
});

// 10. Tabla Dinámica desde JavaScript 
const btnGenerarTabla = document.getElementById('btnGenerarTabla');
const contenedorTabla = document.getElementById('contenedorTabla');
const productos = [
    { nombre: "Laptop", precio: 3500 },
    { nombre: "Mouse", precio: 80 },
];

btnGenerarTabla.addEventListener('click', () => {
    // Si ya existe la tabla, no hacer nada
    if (contenedorTabla.querySelector('table')) return;

    const tabla = document.createElement('table');
    tabla.setAttribute('border', '1');
    tabla.style.width = '100%';

    // Encabezado
    const thead = document.createElement('thead');
    thead.innerHTML = '<tr><th>Nombre</th><th>Precio</th></tr>';
    tabla.appendChild(thead);

    // Cuerpo de la tabla
    const tbody = document.createElement('tbody');
    productos.forEach(producto => {
        const fila = document.createElement('tr');
        fila.innerHTML = `<td>${producto.nombre}</td><td>S/. ${producto.precio.toFixed(2)}</td>`;
        tbody.appendChild(fila);
    });
    tabla.appendChild(tbody);
    contenedorTabla.appendChild(tabla);
});

// 11. Delegación de Eventos
const listaDelegacion = document.getElementById('listaDelegacion');

listaDelegacion.addEventListener('click', (event) => {
    // Verifica si el elemento clicado es un <li>
    if (event.target.tagName === 'LI') {
        event.target.remove();
    }
});

// 12. Animación con DOM y CSS 
const cuadradoAnimacion = document.getElementById('cuadradoAnimacion');
const btnMover = document.getElementById('btnMover');
const btnReiniciar = document.getElementById('btnReiniciar');

btnMover.addEventListener('click', () => {
    cuadradoAnimacion.classList.add('mover');
});

btnReiniciar.addEventListener('click', () => {
    cuadradoAnimacion.classList.remove('mover');
});

// 13. Pequeña Interfaz CRUD 
const formularioCRUD = document.getElementById('formularioCRUD');
const tablaCRUD = document.getElementById('tablaCRUD');
let usuarios = [];
let userId = 0;

const renderUsuarios = () => {
    tablaCRUD.innerHTML = '';
    usuarios.forEach(usuario => {
        const fila = document.createElement('tr');
        fila.dataset.id = usuario.id;

        fila.innerHTML = `
            <td data-field="nombre">${usuario.nombre}</td>
            <td data-field="edad">${usuario.edad}</td>
            <td>
                <button class="btn-editar" data-id="${usuario.id}">Editar</button>
                <button class="btn-eliminar" data-id="${usuario.id}">Eliminar</button>
            </td>
        `;
        tablaCRUD.appendChild(fila);
    });
};

// Añadir Usuario
formularioCRUD.addEventListener('submit', (event) => {
    event.preventDefault();
    const nombre = document.getElementById('crudNombre').value.trim();
    const edad = parseInt(document.getElementById('crudEdad').value);

    if (nombre && !isNaN(edad)) {
        usuarios.push({ id: ++userId, nombre, edad });
        document.getElementById('crudNombre').value = '';
        document.getElementById('crudEdad').value = '';
        renderUsuarios();
    }
});

// Editar y Eliminar (Delegación de Eventos)
tablaCRUD.addEventListener('click', (event) => {
    const target = event.target;
    // Asegúrate de que el target tenga el atributo data-id
    const id = parseInt(target.dataset.id);

    if (target.classList.contains('btn-eliminar')) {
        usuarios = usuarios.filter(u => u.id !== id);
        renderUsuarios();
    } else if (target.classList.contains('btn-editar')) {
        const usuario = usuarios.find(u => u.id === id);
        if (usuario) {
            const nuevoNombre = prompt(`Editar nombre de ${usuario.nombre}:`, usuario.nombre);
            const nuevaEdad = parseInt(prompt(`Editar edad de ${usuario.nombre}:`, usuario.edad));

            if (nuevoNombre !== null && nuevoNombre.trim() !== '' && !isNaN(nuevaEdad)) {
                usuario.nombre = nuevoNombre.trim();
                usuario.edad = nuevaEdad;
                renderUsuarios();
            }
        }
    }
});

// ====================================================================
// EJERCICIOS CON JSON Y LOCALSTORAGE
// ====================================================================

// 14. Objeto a JSON y a consola 
const persona = {
    nombre: "Marco",
    edad: 25,
    ciudad: "Arequipa"
};
const personaJSON = JSON.stringify(persona);
console.log("14. Objeto Persona a JSON:", personaJSON);

// 15. JSON a Objeto, mostrar valor en DOM 
const cadenaJSON = '{"animal": "Perro", "raza": "Labrador", "edad": 5}';
const objetoParseado = JSON.parse(cadenaJSON);
document.getElementById('jsonParseResultado').textContent = `El animal es: ${objetoParseado.animal} (Ej. 15)`;
console.log("15. Cadena JSON a Objeto (valor):", objetoParseado.animal);


// 16. Arreglo de objetos a JSON, luego a objeto, mostrar lista 
const productos16 = [
    { nombre: "Teclado", precio: 150 },
    { nombre: "Monitor", precio: 1200 },
];
const productosJSON16 = JSON.stringify(productos16);
const productosObjeto16 = JSON.parse(productosJSON16);

const listaProductosJSON = document.getElementById('listaProductosJSON');
productosObjeto16.forEach(prod => {
    const li = document.createElement('li');
    li.textContent = prod.nombre;
    listaProductosJSON.appendChild(li);
});
console.log("16. Productos (JSON->Objeto):", productosObjeto16.map(p => p.nombre));


// 17. Guardar y recuperar de localStorage 
const datosUsuario = { nombre: "Ana", correo: "ana@unsa.pe", rol: "Estudiante" };
const usuarioJSON_17 = JSON.stringify(datosUsuario);

const STORAGE_KEY_USER = 'usuario_17';
localStorage.setItem(STORAGE_KEY_USER, usuarioJSON_17); // Guardar
console.log("17. Usuario guardado en localStorage:", usuarioJSON_17);

const usuarioRecuperadoJSON = localStorage.getItem(STORAGE_KEY_USER); // Recuperar
const usuarioRecuperado = JSON.parse(usuarioRecuperadoJSON);

document.getElementById('localStorageUsuario').textContent =
    `Nombre: ${usuarioRecuperado.nombre}, Correo: ${usuarioRecuperado.correo}, Rol: ${usuarioRecuperado.rol}`;


// 18. JSON a tabla dinámica 
const librosJSON = `
    [
        {"titulo": "Cien años de soledad", "autor": "Gabriel García Márquez"},
        {"titulo": "Don Quijote de la Mancha", "autor": "Miguel de Cervantes"}
    ]
`;
const libros = JSON.parse(librosJSON);
const tablaLibrosContenedor = document.getElementById('tablaLibrosContenedor');

const tablaLibros = document.createElement('table');
tablaLibros.setAttribute('border', '1');
tablaLibros.innerHTML = `
    <thead><tr><th>Título</th><th>Autor</th></tr></thead>
    <tbody>
        ${libros.map(libro => `<tr><td>${libro.titulo}</td><td>${libro.autor}</td></tr>`).join('')}
    </tbody>
`;
tablaLibrosContenedor.appendChild(tablaLibros);


// 19. Modificar valor en objeto JS y volver a JSON 
const productoJSON_19 = '{"nombre": "Tablet", "precio": 1500}';
let productoObj_19 = JSON.parse(productoJSON_19);

// Modificar valor
productoObj_19.precio = 1800;
console.log("19. Objeto modificado:", productoObj_19);

const productoJSON_Actualizado = JSON.stringify(productoObj_19);
console.log("19. JSON actualizado:", productoJSON_Actualizado);


// 20. Capturar input, guardar en objeto, convertir a JSON y mostrar en consola 
document.getElementById('btnGuardarNombre').addEventListener('click', () => {
    const nombre = document.getElementById('inputNombre20').value;
    const datos = {
        nombre: nombre,
        timestamp: new Date().toISOString()
    };
    const datosJSON = JSON.stringify(datos);
    console.log("20. Datos capturados y convertidos a JSON:", datosJSON);
});


// 21. JSON de Tareas a lista dinámica (con estado) 
const tareasJSON = `
    [
        {"titulo": "Completar Ejercicio 10", "completada": true},
        {"titulo": "Revisar email", "completada": false},
        {"titulo": "Hacer la compra", "completada": true}
    ]
`;
const tareas = JSON.parse(tareasJSON);
const listaTareas = document.getElementById('listaTareas');

tareas.forEach(tarea => {
    const li = document.createElement('li');
    li.textContent = `${tarea.titulo} (${tarea.completada ? 'Completada' : 'Pendiente'})`;
    li.classList.add(tarea.completada ? 'completada' : 'pendiente');
    listaTareas.appendChild(li);
});


// 22. Simulador de Perfil con LocalStorage 
const formularioPerfil = document.getElementById('formularioPerfil');
const perfilGuardadoDiv = document.getElementById('perfilGuardado');
const STORAGE_KEY_PERFIL = 'perfil_usuario_22';

const mostrarPerfil = () => {
    const perfilJSON = localStorage.getItem(STORAGE_KEY_PERFIL);
    if (perfilJSON) {
        const perfil = JSON.parse(perfilJSON);
        perfilGuardadoDiv.innerHTML = `
            <h3>✅ Perfil Guardado (Recuperado)</h3>
            <p><strong>Nombre:</strong> ${perfil.nombre}</p>
            <p><strong>Edad:</strong> ${perfil.edad}</p>
            <p><strong>País:</strong> ${perfil.pais}</p>
        `;
    } else {
        perfilGuardadoDiv.innerHTML = '<h3>Perfil no encontrado. Por favor, llene el formulario.</h3>';
    }
};

// 1. Mostrar perfil al cargar la página (si existe)
mostrarPerfil();

// 2. Guardar perfil al enviar el formulario
formularioPerfil.addEventListener('submit', (event) => {
    event.preventDefault();
    const nombre = document.getElementById('perfilNombre').value;
    const edad = document.getElementById('perfilEdad').value;
    const pais = document.getElementById('perfilPais').value;

    const perfil = { nombre, edad, pais };
    const perfilJSON = JSON.stringify(perfil);

    localStorage.setItem(STORAGE_KEY_PERFIL, perfilJSON);
    alert('Perfil guardado en LocalStorage!');
    mostrarPerfil(); // Actualizar la vista
});

