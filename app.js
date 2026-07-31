// Selección de elementos del DOM
const input = document.getElementById('ingresar-tarea');
const boton = document.getElementById('btn-crear');
const listaDeTareas = document.getElementById('lista-de-tareas');

// Función principal para agregar una tarea
function agregarTarea() {
  const textoTarea = input.value.trim();

  // Validar que el campo no esté vacío
  if (textoTarea === '') {
    alert('Por favor ingresa una tarea válida.');
    return;
  }

  // 1. Crear el contenedor principal de la tarea
  const tareaNueva = document.createElement('div');
  tareaNueva.classList.add('tarea');

  // 2. Crear el elemento de texto
  const texto = document.createElement('p');
  texto.classList.add('texto-tarea');
  texto.innerText = textoTarea;
  tareaNueva.appendChild(texto);

  // 3. Crear el contenedor para los íconos de acciones
  const contenedorIconos = document.createElement('div');
  contenedorIconos.classList.add('iconos-acciones');

  // A) Ícono de Completar / Tachar
  const completar = document.createElement('i');
  completar.classList.add('bi', 'bi-check-circle-fill', 'icono', 'icono-completar');
  completar.addEventListener('click', completarTarea);

  // B) Ícono de Editar
  const editar = document.createElement('i');
  editar.classList.add('bi', 'bi-pencil-square', 'icono', 'icono-editar');
  editar.addEventListener('click', editarTarea);

  // C) Ícono de Eliminar
  const eliminar = document.createElement('i');
  eliminar.classList.add('bi', 'bi-trash-fill', 'icono', 'icono-eliminar');
  eliminar.addEventListener('click', eliminarTarea);

  // Insertar íconos en el contenedor de acciones
  contenedorIconos.append(completar, editar, eliminar);
  tareaNueva.appendChild(contenedorIconos);

  // 4. Agregar la tarea completa a la lista
  listaDeTareas.appendChild(tareaNueva);

  // Limpiar el campo de entrada
  input.value = '';
}

// Función para tachar / marcar como completada
function completarTarea(e) {
  // Navega al contenedor de la tarea (el div .tarea)
  const tarea = e.target.closest('.tarea');
  tarea.classList.toggle('completada');
}

// Función para editar el texto de una tarea
function editarTarea(e) {
  const tarea = e.target.closest('.tarea');
  const textoElemento = tarea.querySelector('.texto-tarea');

  const nuevoTexto = prompt('Edita tu tarea:', textoElemento.innerText);

  if (nuevoTexto !== null && nuevoTexto.trim() !== '') {
    textoElemento.innerText = nuevoTexto.trim();
  }
}

// Función para eliminar una tarea del DOM
function eliminarTarea(e) {
  const tarea = e.target.closest('.tarea');
  tarea.remove();
}

// Escuchadores de eventos para agregar tareas
boton.addEventListener('click', agregarTarea);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    agregarTarea();
  }
});