/**
 * Servicio de Usuarios
 * Contiene la lógica de negocio para gestionar usuarios
 */

const db = require('../config/db');
const Usuario = require('../entities/Usuario');

const usuarioRepository = db.getRepository(Usuario);

/**
 * Crear un nuevo usuario
 * @param {Object} datosUsuario - { nombre, apellido, email, edad }
 * @returns {Object} El usuario creado
 */
const crearUsuario = async (datosUsuario) => {
  const nuevoUsuario = usuarioRepository.create(datosUsuario);
  return await usuarioRepository.save(nuevoUsuario);
};

/**
 * Obtener todos los usuarios
 * @returns {Array} Array de todos los usuarios
 */
const obtenerTodosLosUsuarios = async () => {
  // TODO: Implementar la obtención de todos los usuarios LISTO
  // Ayudita: Usa usuarioRepository.find()
  return await usuarioRepository.find(); //Espera a que tenga los usuarios de la base de datos y los retorna
  return []; //El corchete hace que devuelva todos los usuarios del array 

};

/**
 * Obtener un usuario por ID
 * @param {Number} id - ID del usuario
 * @returns {Object|null} El usuario encontrado o null
 */
const obtenerUsuarioPorId = async (id) => {
  // TODO: Implementar la obtención de un usuario por ID LISTO
  // Ayudita: Usa usuarioRepository.findOneBy({ id })
  return await usuarioRepository.findOneBy({
    id: parseInt(id) // Convertimos el id a un número entero
  }); //Los parentesis son porque esta llamando una funcion
};

/**
 * Actualizar un usuario existente
 * @param {Number} id - ID del usuario
 * @param {Object} datosActualizados - Campos a actualizar
 * @returns {Object|null} El usuario actualizado o null si no existe
 */
const actualizarUsuario = async (id, datosActualizados) => {
  // TODO: Implementar la actualización de un usuario LISTO
  // Ayudita: Primero usa usuarioRepository.update(id, datosActualizados)
  // Y luego retorna el usuario actualizado usando obtenerUsuarioPorId(id)
  await usuarioRepository.update(parseInt(id), datosActualizados);//Actualiza al usuario con el id y los datos actualizados
  return await usuarioRepository.findOneBy({ id });// Retorna el usuario actualizado usando el id 
  return null; // Si no existe nada retorna null // aunque este return no se va a ejecutar porque el return anterior ya devuelve los usuarios 
};

/**
 * Eliminar un usuario
 * @param {Number} id - ID del usuario
 * @returns {boolean} true si se eliminó, false si no existe
 */
const eliminarUsuario = async (id) => {
  // TODO: Implementar la eliminación de un usuario LISTO
  // Ayudita: Usa usuarioRepository.delete(id) y verifica result.affected
  const result = await usuarioRepository.delete(parseInt(id)); // Elimina al usuario con el id y el resultado lo guardamos en result 
  if (result.affected > 0) { //verificacion si se elimino el usuario si es mayor a 0 se elimino y devolvemos con true en el caso que no se devuelve un false
    return true;
  }
  return false;
};

module.exports = {
  crearUsuario,
  obtenerTodosLosUsuarios,
  obtenerUsuarioPorId,
  actualizarUsuario,
  eliminarUsuario
};
