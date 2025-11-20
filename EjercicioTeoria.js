document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM completamente cargado y listo para manipulación.");

    // --- 3. Seleccionar el primer elemento <h2> del documento y muestra su texto en la consola
    const primerH2 = document.querySelector('h2');
    if (primerH2) {
        console.log(`[3] Texto del primer <h2>: ${primerH2.textContent}`);
    }

    // --- 4. Cambiar el contenido de todos los párrafos <p> para que diga: "Texto actualizado dinámicamente"
    const parrafos = document.querySelectorAll('p');
    parrafos.forEach(p => {
        p.textContent = "Texto actualizado dinámicamente";
    });
    console.log("[4] Contenido de todos los párrafos <p> actualizado.");

    // --- 5. Seleccionar la primera imagen del documento y cambia sus atributos src y alt
    const primeraImagen = document.querySelector('img');
    if (primeraImagen) {
        primeraImagen.src = "nueva_imagen.jpg"; // Asegúrate de tener esta imagen o usa una URL real
        primeraImagen.alt = "Descripción de la nueva imagen";
        console.log(`[5] Atributos 'src' y 'alt' de la primera imagen actualizados.`);
    }

    // --- 6. Agregar la clase "resaltado" a todos los elementos <li> y elimina la clase "oculto" si la tienen
    const listasItems = document.querySelectorAll('li');
    listasItems.forEach(li => {
        li.classList.add('resaltado');
        li.classList.remove('oculto');
    });
    console.log("[6] Clases 'resaltado' agregadas y 'oculto' eliminadas de todos los <li>.");

    // --- 7. Seleccionar un <ul> por su id y muestra en consola el texto de cada hijo <li> usando un bucle for...of
    const listaColores = document.getElementById('lista-colores');
    if (listaColores) {
        console.log("[7] Recorriendo elementos de la lista 'lista-colores':");
        for (const listItem of listaColores.children) {
            // Se verifica si el elemento es un <li>, aunque `children` suele devolver solo elementos
            if (listItem.tagName === 'LI') {
                console.log(`- ${listItem.textContent}`);
            }
        }
    }

    // --- 8. Para cada <div> del documento, cambiar su color de fondo a un color diferente (por ejemplo, usando un array de colores)
    const divs = document.querySelectorAll('div');
    const colores = ['#f0f8ff', '#e6e6fa', '#ffe4e1', '#f0fff0']; // Array de colores suaves
    divs.forEach((div, index) => {
        const color = colores[index % colores.length]; // Usa el módulo para ciclar los colores
        div.style.backgroundColor = color;
        console.log(`[8] Fondo del <div> ${index + 1} cambiado a ${color}.`);
    });

    // --- 9. Crear un nuevo elemento <p> con texto "Elemento insertado con JS" y agrégalo al final del body
    const nuevoParrafo = document.createElement('p');
    nuevoParrafo.textContent = "Elemento insertado con JS";
    document.body.appendChild(nuevoParrafo);
    console.log("[9] Nuevo <p> agregado al final del <body>.");

    // --- 10. Crear un nuevo <h3> y colócalo antes del primer <p> existente del documento
    const nuevoH3 = document.createElement('h3');
    nuevoH3.textContent = "Nuevo título H3 antes del primer párrafo";
    const primerParrafoExistente = document.querySelector('p');
    if (primerParrafoExistente) {
        document.body.insertBefore(nuevoH3, primerParrafoExistente);
        console.log("[10] Nuevo <h3> insertado antes del primer <p>.");
    }

    // --- 11. Crear un <ul> y agrega 5 <li> con los textos "Elemento 1", "Elemento 2", ... "Elemento 5". Inserta la lista dentro de una <section> existente
    const nuevaLista = document.createElement('ul');
    for (let i = 1; i <= 5; i++) {
        const li = document.createElement('li');
        li.textContent = `Elemento ${i}`;
        nuevaLista.appendChild(li);
    }
    const primeraSection = document.querySelector('section');
    if (primeraSection) {
        primeraSection.appendChild(nuevaLista);
        console.log("[11] Nueva lista <ul> con 5 <li> insertada en la primera <section>.");
    }

    // --- 12. Seleccionar un párrafo y reemplázalo por un nuevo elemento <div> con texto "Párrafo reemplazado"
    const parrafoAReemplazar = document.querySelector('section:nth-child(2) p');
    const nuevoDivReemplazo = document.createElement('div');
    nuevoDivReemplazo.textContent = "Párrafo reemplazado";
    if (parrafoAReemplazar && parrafoAReemplazar.parentNode) {
        parrafoAReemplazar.parentNode.replaceChild(nuevoDivReemplazo, parrafoAReemplazar);
        console.log("[12] Un párrafo ha sido reemplazado por un nuevo <div>.");
    }

    // --- 13. Seleccionar el último elemento <p> y elimínalo del DOM
    const contenedorParrafos = document.getElementById('contenedor-parrafos');
    if (contenedorParrafos) {
        const ultimoParrafo = contenedorParrafos.querySelector('p:last-child');
        if (ultimoParrafo) {
            ultimoParrafo.remove(); // Método moderno y simple
            // Alternativa: ultimoParrafo.parentNode.removeChild(ultimoParrafo);
            console.log("[13] Último <p> del contenedor 'contenedor-parrafos' eliminado.");
        }
    }

    // --- 14. Vaciar por completo el contenido de un contenedor con id "contenido" sin borrar el contenedor
    const contenedorAVaciar = document.getElementById('contenido-a-vaciar');
    if (contenedorAVaciar) {
        contenedorAVaciar.innerHTML = ''; // Método rápido para vaciar
        // Alternativa con bucle: while(contenedorAVaciar.firstChild) { contenedorAVaciar.removeChild(contenedorAVaciar.firstChild); }
        console.log("[14] Contenido del contenedor 'contenido-a-vaciar' vaciado.");
    }

    // --- 15. Clonar el primer <article> del documento y agrégalo al final del <main>
    const primerArticle = document.querySelector('article');
    const main = document.querySelector('main');
    if (primerArticle && main) {
        // true para clonación profunda (incluye hijos)
        const articleClonado = primerArticle.cloneNode(true);
        // Opcional: cambiar el ID o contenido del clon si lo tuviera, para evitar duplicados
        main.appendChild(articleClonado);
        console.log("[15] Primer <article> clonado y agregado al final de <main>.");
    }

    // --- 16. Seleccionar el primer <ul> y mueve su último <li> al principio de la lista
    const lista16 = document.getElementById('lista-ejercicio-16');
    if (lista16) {
        const ultimoLi = lista16.lastElementChild;
        if (ultimoLi) {
            // insertBefore(elemento a mover, elemento de referencia)
            lista16.insertBefore(ultimoLi, lista16.firstElementChild);
            console.log("[16] Último <li> del <ul> movido al principio.");
        }
    }

    // --- 17. Tomar todos los <p> dentro de un contenedor y reordenarlos alfabéticamente según su texto.
    const contenedorParrafosOrdenar = document.getElementById('contenedor-parrafos-ordenar');
    if (contenedorParrafosOrdenar) {
        const parrafosOrdenar = contenedorParrafosOrdenar.querySelectorAll('p');

        // 1. Convertir NodeList a Array
        const parrafosArray = Array.from(parrafosOrdenar);

        // 2. Ordenar el Array
        parrafosArray.sort((a, b) => a.textContent.localeCompare(b.textContent));

        // 3. Reinsertar los elementos en el DOM en el nuevo orden
        parrafosArray.forEach(p => {
            contenedorParrafosOrdenar.appendChild(p); // appendChild automáticamente lo mueve
        });
        console.log("[17] Párrafos dentro del contenedor 'contenedor-parrafos-ordenar' reordenados alfabéticamente.");
    }

    // --- 18. A cada <section> del documento, agregar un atributo data-index con el número de posición de la sección
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.dataset.index = index + 1; // data-index="1", "2", etc.
        console.log(`[18] <section> ${index + 1} con atributo data-index=${index + 1} añadido.`);
    });

    // --- 19. Contar cuántos nodos <div> hay en el documento y muestra el resultado en un nuevo <p> creado dinámicamente
    const conteoDivs = document.querySelectorAll('div').length;
    const parrafoConteo = document.createElement('p');
    parrafoConteo.textContent = `[19] Número total de elementos <div> en el documento: ${conteoDivs}.`;
    document.body.appendChild(parrafoConteo);
    console.log(`[19] Conteo de <div>s: ${conteoDivs}. Resultado mostrado en un nuevo <p>.`);

    // --- 20. Crear dinámicamente un elemento <ul> que contenga varios <li>, y dentro de cada <li> un <span> con texto "Nivel interno"
    const listaDinamica = document.createElement('ul');
    listaDinamica.id = 'lista-nivel-interno';
    for (let i = 0; i < 3; i++) {
        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = "Nivel interno";
        li.textContent = `Item ${i + 1}: `;
        li.appendChild(span);
        listaDinamica.appendChild(li);
    }
    document.body.appendChild(listaDinamica);
    console.log("[20] Nueva lista <ul> con <li> y <span> internos creada y agregada.");


    // --- 21. Crear 3 nuevos párrafos dentro de un div con id "contenedor". Luego elimina el segundo párrafo
    const contenedor = document.getElementById('contenedor');
    if (contenedor) {
        // Crear 3 párrafos (ya existen algunos, pero crearemos 3 más)
        const p1 = document.createElement('p'); p1.textContent = "Nuevo Párrafo 1.";
        const p2 = document.createElement('p'); p2.textContent = "Nuevo Párrafo 2 (a eliminar).";
        const p3 = document.createElement('p'); p3.textContent = "Nuevo Párrafo 3.";

        contenedor.appendChild(p1);
        contenedor.appendChild(p2);
        contenedor.appendChild(p3);
        
        // Eliminar el segundo de los NUEVOS párrafos (el que dice "Nuevo Párrafo 2 (a eliminar).")
        // O: Si se refiere al segundo párrafo de TODO el div (el que dice "Segundo párrafo, a eliminar."), ya fue eliminado en el HTML base. 
        // Eliminaremos el p2 que acabamos de crear para seguir la instrucción literalmente.
        p2.remove(); 
        
        console.log("[21] Se crearon 3 nuevos <p> y se eliminó el segundo de ellos.");
    }
    
    // --- 22. Dentro de una <section>, crear un <h2> con texto "Título nuevo", agregar debajo un <p> con texto "Descripción generada", agregar una lista <ul> con 3 items y finalmente, eliminar el <h2> original de esa sección (si existía)
    
    // Usaremos la última <section>
    const ultimaSection = document.querySelector('section:last-child');
    if (ultimaSection) {
        // 1. Crear un <h2> con texto "Título nuevo"
        const nuevoH2_22 = document.createElement('h2');
        nuevoH2_22.textContent = "Título nuevo";
        ultimaSection.appendChild(nuevoH2_22);

        // 2. Agregar debajo un <p> con texto "Descripción generada"
        const nuevoP_22 = document.createElement('p');
        nuevoP_22.textContent = "Descripción generada";
        ultimaSection.appendChild(nuevoP_22);

        // 3. Agregar una lista <ul> con 3 items
        const nuevaLista_22 = document.createElement('ul');
        for (let i = 1; i <= 3; i++) {
            const li = document.createElement('li');
            li.textContent = `Item de la lista ${i}`;
            nuevaLista_22.appendChild(li);
        }
        ultimaSection.appendChild(nuevaLista_22);

        // 4. Eliminar el <h2> original de esa sección (si existía)
        // El <h2> original de la sección 3 no está definido en el HTML base, lo vamos a asumir como el primer <h2> encontrado en ella, o si la sección solo tiene un div, el h3 dentro del div (aunque se pide un h2).
        // Si nos referimos al <h2> original de las secciones del HTML base (ej: Sección 1 o 2), lo buscamos.
        // Vamos a eliminar el *primer* <h2> que encuentre dentro de la *primera* sección (para un ejemplo claro de eliminación).

        const h2OriginalDeSection1 = document.querySelector('section:first-child h2');
        if (h2OriginalDeSection1) {
             h2OriginalDeSection1.remove(); // Elimina el <h2> original de la primera sección
        }

        console.log("[22] Elementos agregados a la última <section> y el <h2> original de la primera <section> eliminado como ejemplo.");
    }

    // --- 23. Crear un repositorio remoto en GitHub y subir tu repositorio local. Compartir URL y pdf con captura de pantalla de la salida del código de los archivos js y de la ejecución
    // Esto es una tarea externa de configuración y no requiere código JS.

});

