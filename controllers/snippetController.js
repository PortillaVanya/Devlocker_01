const Snippet = require('../models/Snippet');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Crear snippet
// @route   POST /api/v1/snippets
// @access  Private
const createSnippet = asyncHandler(async (req, res) => {
  // Asignar el usuario del token al snippet
  req.body.user = req.user.id;

  const snippet = await Snippet.create(req.body);

  res.status(201).json({
    success: true,
    data: snippet
  });
});

// @desc    Listar snippets del usuario actual
// @route   GET /api/v1/snippets
// @access  Private
const getSnippets = asyncHandler(async (req, res) => {
  // Solo devuelve snippets del usuario autenticado
  const snippets = await Snippet.find({ user: req.user.id })
    .sort('-createdAt');

  res.status(200).json({
    success: true,
    count: snippets.length,
    data: snippets
  });
});

// @desc    Obtener un snippet específico
// @route   GET /api/v1/snippets/:id
// @access  Private
const getSnippet = asyncHandler(async (req, res) => {
  const snippet = await Snippet.findById(req.params.id);

  // Verificar si existe
  if (!snippet) {
    return res.status(404).json({
      success: false,
      error: 'Snippet no encontrado'
    });
  }

  // Verificar propiedad (MURO DE PRIVACIDAD)
  if (snippet.user.toString() !== req.user.id) {
    return res.status(404).json({ // 404 para no revelar existencia
      success: false,
      error: 'Snippet no encontrado'
    });
  }

  res.status(200).json({
    success: true,
    data: snippet
  });
});

// @desc    Editar snippet
// @route   PUT /api/v1/snippets/:id
// @access  Private
const updateSnippet = asyncHandler(async (req, res) => {
  let snippet = await Snippet.findById(req.params.id);

  // Verificar si existe
  if (!snippet) {
    return res.status(404).json({
      success: false,
      error: 'Snippet no encontrado'
    });
  }

  // Verificar propiedad (MURO DE PRIVACIDAD)
  if (snippet.user.toString() !== req.user.id) {
    return res.status(404).json({ // 404 para no revelar existencia
      success: false,
      error: 'Snippet no encontrado'
    });
  }

  // Actualizar snippet
  snippet = await Snippet.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true
    }
  );

  res.status(200).json({
    success: true,
    data: snippet
  });
});

// @desc    Borrar snippet
// @route   DELETE /api/v1/snippets/:id
// @access  Private
const deleteSnippet = asyncHandler(async (req, res) => {
  const snippet = await Snippet.findById(req.params.id);

  // Verificar si existe
  if (!snippet) {
    return res.status(404).json({
      success: false,
      error: 'Snippet no encontrado'
    });
  }

  // Verificar propiedad (MURO DE PRIVACIDAD)
  if (snippet.user.toString() !== req.user.id) {
    return res.status(404).json({ // 404 para no revelar existencia
      success: false,
      error: 'Snippet no encontrado'
    });
  }

  await snippet.deleteOne();

  res.status(200).json({
    success: true,
    data: {}
  });
});

module.exports = {
  createSnippet,
  getSnippets,
  getSnippet,
  updateSnippet,
  deleteSnippet
};