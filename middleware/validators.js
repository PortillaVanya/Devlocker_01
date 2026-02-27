const { body, validationResult } = require('express-validator');

// Middleware para verificar resultados de validación
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

// Validadores para usuario
const userValidators = {
  register: [
    body('username')
      .trim()
      .isLength({ min: 3 }).withMessage('El nombre de usuario debe tener al menos 3 caracteres')
      .matches(/^[a-zA-Z0-9_]+$/).withMessage('El nombre de usuario solo puede contener letras, números y guiones bajos'),
    body('email')
      .isEmail().withMessage('Email inválido')
      .normalizeEmail(),
    body('password')
      .isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
    validate
  ],
  
  login: [
    body('email').isEmail().withMessage('Email inválido').normalizeEmail(),
    body('password').notEmpty().withMessage('La contraseña es obligatoria'),
    validate
  ]
};

// Validadores para snippet
const snippetValidators = {
  create: [
    body('title')
      .trim()
      .isLength({ min: 3 }).withMessage('El título debe tener al menos 3 caracteres'),
    body('language')
      .isIn(['javascript', 'python', 'java', 'html', 'css', 'php', 'ruby', 'go', 'rust', 'csharp'])
      .withMessage('Lenguaje no soportado'),
    body('code')
      .notEmpty().withMessage('El código es obligatorio'),
    body('tags')
      .optional()
      .isArray().withMessage('Tags debe ser un array')
      .custom((tags) => tags.every(tag => typeof tag === 'string'))
      .withMessage('Cada tag debe ser un string'),
    validate
  ],
  
  update: [
    body('title')
      .optional()
      .trim()
      .isLength({ min: 3 }).withMessage('El título debe tener al menos 3 caracteres'),
    body('language')
      .optional()
      .isIn(['javascript', 'python', 'java', 'html', 'css', 'php', 'ruby', 'go', 'rust', 'csharp'])
      .withMessage('Lenguaje no soportado'),
    body('code')
      .optional()
      .notEmpty().withMessage('El código no puede estar vacío'),
    body('tags')
      .optional()
      .isArray().withMessage('Tags debe ser un array'),
    validate
  ]
};

module.exports = { userValidators, snippetValidators };
