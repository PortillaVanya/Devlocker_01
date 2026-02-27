// Middleware global para manejo de errores
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  console.error(err.stack);

  // Error de MongoDB: ID inválido
  if (err.name === 'CastError') {
    const message = 'Recurso no encontrado';
    error = { message, statusCode: 404 };
  }

  // Error de MongoDB: Duplicado
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    const message = `El ${field} ya está registrado`;
    error = { message, statusCode: 400 };
  }

  // Error de validación
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message).join(', ');
    error = { message, statusCode: 400 };
  }

  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || 'Error interno del servidor'
  });
};

module.exports = errorHandler;