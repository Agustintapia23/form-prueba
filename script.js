// Obtenemos los elementos del DOM
const formulario = document.getElementById('miFormulario');
const inputNombre = document.getElementById('nombre');
const inputApellido = document.getElementById('apellido');
const inputDni = document.getElementById('dni');
const mensajeExito = document.getElementById('mensaje-exito');

// Expresiones regulares para la validación en tiempo real
const regexLetras = /[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g; // Todo lo que NO sea letra o espacio
const regexNumeros = /\D/g; // Todo lo que NO sea número

// Función para restringir la entrada a solo letras
function soloLetras(evento) {
    // Reemplaza cualquier caracter que no coincida con la regex por una cadena vacía
    evento.target.value = evento.target.value.replace(regexLetras, '');
}

// Función para restringir la entrada a solo números
function soloNumeros(evento) {
    evento.target.value = evento.target.value.replace(regexNumeros, '');
}

// Escuchamos el evento 'input' (cada vez que el usuario tipea)
inputNombre.addEventListener('input', soloLetras);
inputApellido.addEventListener('input', soloLetras);
inputDni.addEventListener('input', soloNumeros);

// Manejamos el envío del formulario
formulario.addEventListener('submit', function(evento) {
    // Evitamos que la página se recargue por defecto
    evento.preventDefault();

    // Como usamos required y pattern en HTML, y restringimos el input en JS,
    // si llegamos a este punto es porque el formulario es válido.
    
    // Mostramos el mensaje de éxito
    mensajeExito.classList.remove('oculto');

    // Opcional: limpiar el formulario después de enviarlo
    formulario.reset();

    // Ocultar el mensaje de éxito después de 3 segundos
    setTimeout(() => {
        mensajeExito.classList.add('oculto');
    }, 3000);
});