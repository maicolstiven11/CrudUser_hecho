// Importaciones
import { armarCiudades, armarGenero } from "./components/index.js";
import { armarCardUsuario } from "./components/usuario.js";
import { validar } from "./helpers/validarFormulario.js";
import { ciudades, generos } from "./use-case/index.js";
import { getUsers } from "./use-case/usuarios/getUsers.js";
import { createUser } from "./use-case/usuarios/createUser.js";
import { getUserById } from "./use-case/usuarios/getuserById.js"
import { deleteUser } from "./use-case/usuarios/deleteUser.js"
import { updateUser } from "./use-case/usuarios/updateUser.js"

// variables
const formulario = document.querySelector('form');
const documento = document.querySelector("#documento");
const nombre = document.querySelector("#nombre");
const correo = document.querySelector("#correo");
const divGeneros = document.getElementById("generos");
const ciudad = document.querySelector("#ciudadId");
const divUsuarios = document.querySelector("#usuarios");
let usuarioSeleccionado = null;

const reglas =
{
  documento: { required: true, min: 8, max: 10, mensaje: "El campo es obligatorio" },
  nombre: { required: true, mensaje: "El campo es obligatorio" },
  genero: { required: true, mensaje: "Por favor seleccione su genero" },
  ciudad: { required: true, mensaje: "Por favor seleccione su ciudad" },
  correo: { required: true, mensaje: "El campo es obligatorio" }
};

// Métodos

/**
 * Función para validar los campos del formulario formulario
 * 
 * @param {HTMLFormElement} form - Formulario a validar
 * @returns  {Object} - {esValido: boolean, documento: string, nombre: string, genero: string, ciuda: string, correo: string }
 */
const validarFormulario = (e) => {
  let respuesta = validar(e, reglas);
  documento.classList.remove('error')
  nombre.classList.remove('error')
  ciudad.classList.remove('error');
  divGeneros.classList.remove('error')
  correo.classList.remove('error')
  if (!respuesta.valido) {
    if (respuesta.errores.documento) {
      documento.classList.add('error')
    }
    if (respuesta.errores.nombre) {
      nombre.classList.add('error')
    }
    if (respuesta.errores.ciudad) {
      ciudad.classList.add('error')
    }
    if (respuesta.errores.genero) {
      divGeneros.classList.add('error')
    }
    if (respuesta.errores.correo) {
      correo.classList.add('error')
    }
  }
  if (!respuesta.valido) {
    return {
      esValido: respuesta.valido
    }
  } else {
    return {
      esValido: respuesta.valido,
      documento: documento.value,
      nombre: nombre.value,
      genero: e.querySelector('input[name="genero"]:checked').value,
      ciudad: ciudad.value,
      correo: correo.value
    }
  }
}

const crearUsuario = async (documento, nombre, genero, ciudad, correo) => {
  const data = await createUser(documento, nombre, genero, ciudad, correo);
  armarCardUsuario(divUsuarios, data);
  limpiarFormulario();
}

const consultarUsuario = async (usuarioId) => {
  const data = await getUserById(usuarioId);
  documento.value = data.documento;
  nombre.value = data.nombre;
  correo.value = data.correo;
  formulario.elements['genero'].value = data.genero_id;
  ciudad.value = data.ciudad_id;
  if (usuarioSeleccionado) {
    formulario.querySelector('button').textContent = "Editar";
  }
}

/**
 * Función para eliminar el usuario seleccionado
 * 
 * @param {Integer} usuarioId - Identificador del usuario
 */
const eliminarUsuario = (usuarioId) => {
  // Agregamos la clase eliminando para dar una animación
  usuarioSeleccionado.classList.add('eliminando')
  // Escuchamos el evento que genera la eliminación del elemento
  usuarioSeleccionado.addEventListener('transitionend', () => {
    if (usuarioSeleccionado) {
      // Validamos si el usuario fue eliminado
      if (deleteUser(usuarioId)) {
        // Eliminamos el elemento seleccionado
        usuarioSeleccionado.remove()
        // Limpiamos el elemento selecionado
        usuarioSeleccionado = null;
      }
    }
  }, { once: true }); // 'once' asegura que el evento se dispare solo una vez
}

/**
 * Función para editar (actualizar) el usuario seleccionado en la API y el HTML
 */
const editarUsuario = async (userId, documento, nombre, genero, ciudad, correo) => {
  // 1. Enviamos los datos actualizados a la API usando el ID del usuario
  const data = await updateUser(userId, documento, nombre, genero, ciudad, correo);
  // 2. Eliminamos la tarjeta (card) antigua del usuario que estaba en la lista
  usuarioSeleccionado.remove();
  // 3. Creamos una nueva tarjeta con la información que nos devolvió la API y la agregamos
  armarCardUsuario(divUsuarios, data);
  // 4. Limpiamos los campos del formulario y devolvemos el botón a su estado original "Enviar"
  limpiarFormulario();
  // 5. Ponemos en null la variable de selección para que el siguiente envío sea un registro nuevo
  usuarioSeleccionado = null;
}

const limpiarFormulario = () => {
  formulario.reset();
  formulario.querySelector('button').textContent = "Enviar";
}

// Eventos

// Evento que se ejecuta al momento de terminar de cargar la página
document.addEventListener("DOMContentLoaded", async () => {
  let datosCiudades = await ciudades();
  let datosGeneros = await generos();
  let usuarios = await getUsers();
  armarGenero(divGeneros, datosGeneros);
  armarCiudades(ciudad, datosCiudades)
  // Recorre los usuarios que llegan de la API
  usuarios.forEach(usuario => {
    armarCardUsuario(divUsuarios, usuario)
  });
})

// Evento para capturar el envío del formulario (Crear o Editar)
formulario.addEventListener("submit", (e) => {
  // Evitamos que la página se refresque automáticamente
  e.preventDefault();
  // Validamos que todos los campos del formulario cumplan las reglas
  const { esValido, documento, nombre, genero, ciudad, correo } = validarFormulario(e.target);
  // Si algo no es válido, detenemos el proceso aquí mismo
  if (!esValido) return;

  // Si la variable usuarioSeleccionado tiene algo, significa que estamos EDITANDO
  if (usuarioSeleccionado) {
    // Sacamos el ID del usuario desde el atributo data-card-id de la tarjeta
    const cardId = usuarioSeleccionado.dataset.cardId;
    // Llamamos a la función editarUsuario enviando el ID y los datos del formulario
    editarUsuario(cardId, documento, nombre, genero, ciudad, correo);
  } else {
    // Si no hay nada seleccionado, entonces simplemente CREAMOS un usuario nuevo
    crearUsuario(documento, nombre, genero, ciudad, correo);
  }
});

// Evento para detectar los clicks de la lista de usuarios
divUsuarios.addEventListener('click', (e) => {
  // Detectamos si el evento fue geneado en un elemento con la clase btn
  const btn = e.target.closest('.btn');
  // Si el evento no fue generado desde un elemento con la clase btn lo ignoramos
  if (!btn) return;
  // Buscamos entre los ancestros la card con el atributo data-card-id
  const card = btn.closest('.card[data-card-id]');
  // Validamos que la card exista
  if (card) {
    usuarioSeleccionado = card;
    const cardId = card.dataset.cardId;
    // identificamos que botón genero el evento dentro de la card
    if (btn.classList.contains('delete')) {
      // Preguntamos si desea eliminar el usuario seleccionado
      if (confirm('¿Desea eliminar el usuaro seleccionado, no podremos recuperar la información?')) {
        // Llamamos la función para eliminar el usuario seleccionado
        eliminarUsuario(cardId)
      } else {
        // Limpiamos el elemento selecionado
        usuarioSeleccionado = null
      }
    }
    // Identificamos si el botón pulsado es el de editar
    if (btn.classList.contains('edit')) {
      // Preguntamos al usuario si de verdad quiere editar
      if (confirm("Desea editar el usuario?")) {
        // Marcamos la tarjeta actual como la seleccionada para saber a quién vamos a editar luego
        usuarioSeleccionado = card;
        // Llamamos a la función para cargar los datos del usuario en los campos del formulario
        consultarUsuario(cardId);
      } else {
        // Si el usuario cancela, nos aseguramos de que no haya nada seleccionado
        usuarioSeleccionado = null;
      }
    }
  }
});