/**
 * Controlador de Usuarios
 * Maneja las peticiones HTTP relacionadas con usuarios
 */

const { send } = require('express/lib/response');
const { sendSuccess, sendError } = require('../handlers/responseHandler');
const usuarioService = require('../services/usuarioService');
const { createUsuarioSchema, updateUsuarioSchema } = require('../validations/usuarioValidation');

/**
 * POST /usuarios
 * Crea un nuevo usuario
 */
const crearUsuario = async (req, res) => {
  try {
    // 1. Validamos los datos de entrada con Joi
    const { error, value } = createUsuarioSchema.validate(req.body);

    if (error) {
      return sendError(
        res,
        'Error en validación de datos',
        400,
        error.details.map(err => err.message)
      );
    }

    // 2. Llamamos al servicio para crear el usuario
    const usuarioCreado = await usuarioService.crearUsuario(value);

    // 3. Respondemos con éxito
    return sendSuccess(
      res,
      usuarioCreado,
      'Usuario creado exitosamente',
      201
    );
  } catch (error) {
    console.error(error);
    return sendError(res, 'Error al crear usuario', 500);
  }
};

/**
 * GET /usuarios
 * Obtiene todos los usuarios
 */
const obtenerTodosLosUsuarios = async (req, res) => {
  try {
    // TODO: Paso 1 - Llamar al servicio obtenerTodosLosUsuarios() LISTO
    // TODO: Paso 2 - Retornar los usuarios con sendSuccess() LISTO
    const usuarios = await usuarioService.obtenerTodosLosUsuarios(); // Llamamos al servicio para obtener los usuarios
    return sendSuccess(res, usuarios, 'Usuarios obtenidos exitosamente'); // Retornamos los usuarios con sendSuccess  
    return sendError(res, 'Endpoint no implementado', 501);
  } catch (error) {
    return sendError(res, 'Error al obtener usuarios', 500);
  }
};

/**
 * GET /usuarios/:id
 * Obtiene un usuario específico por ID
 */
const obtenerUsuarioPorId = async (req, res) => {
  try {
    const { id } = req.params;
    // TODO: Paso 1 - Llamar al servicio obtenerUsuarioPorId(id) LISTO
    // TODO: Paso 2 - Si no existe (null), retornar sendError con 404 LISTO
    // TODO: Paso 3 - Si existe, retornar con sendSuccess() LISTO
    const usuario = await usuarioService.obtenerUsuarioPorId(id); // Llamamos al servicio para obtener el usuario por id
    if (usuario) { // Si el usuario no existe retornamos un error con sendError y un mensaje y el error 404 que es el error de no encontrado
      return sendError(res, 'Usuario no encontrado', 404);
    }
    if (usuario){
      return sendSuccess(res, usuario, 'Usuario obtenido exitosamente');//Si el usuario exite retornamos el usuario con sendSuccess 
    }
  } catch (error) {
    return sendError(res, 'Error al obtener usuario', 500);
  }
};

/**
 * PATCH /usuarios/:id
 * Actualiza un usuario existente
 */
const actualizarUsuario = async (req, res) => {
  try {
    // TODO: Paso 1 - Validar los datos con updateUsuarioSchema LISTO
    // TODO: Paso 2 - Obtener el ID de req.params LISTO
    // TODO: Paso 3 - Llamar al servicio actualizarUsuario(id, value) LISTO 
    // TODO: Paso 4 - Si retorna null, enviar error 404 LISTO
    // TODO: Paso 5 - Si todo está bien, responder con sendSuccess() LISTO

    const { error, value } = updateUsuarioSchema.validate(req.body);
    
    if (error) {
      return sendError(res,'Error en validación de datos',400,error.details.map(err => err.message));
    }
    
    const { id } = req.params;

    const usuarioActualizado = await usuarioService.actualizarUsuario(id, value);
    if (!usuarioActualizado) {
      return sendError(
        res,
        'Usuario no encontrado',
        404
      );
    }

    return sendSuccess(res,usuarioActualizado,'Usuario actualizado exitosamente');

  } catch (error) {
    return sendError(res,'Error al actualizar usuario',500);
  }
};

/**
 * DELETE /usuarios/:id
 * Elimina un usuario
 */
const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    // TODO: Paso 1 - Llamar al servicio eliminarUsuario(id) LISTO
    // TODO: Paso 2 - Si retorna false, enviar error 404 LISTO
    // TODO: Paso 3 - Responder con sendSuccess() LISTO
    const eliminado = await usuarioService.eliminarUsuario(id); // Llamamos al servicio para eliminar al usuario por id
    if (!eliminado) { // 
      return sendError(res,'Usuario no encontrado',404);
}
    return sendSuccess(res, null, 'Usuario eliminado exitosamente'); // Si se eliminó correctamente respondemos con sendSuccess y un mensaje de éxito
    return sendError(res, 'Endpoint no implementado', 501);
  } catch (error) {
    return sendError(res, 'Error al eliminar usuario', 500);
  }
};

module.exports = {
  crearUsuario,
  obtenerTodosLosUsuarios,
  obtenerUsuarioPorId,
  actualizarUsuario,
  eliminarUsuario
};
