const express = require('express');
const router = express.Router();
const {
  createSnippet,
  getSnippets,
  getSnippet,
  updateSnippet,
  deleteSnippet
} = require('../controllers/snippetController');
const { protect } = require('../middleware/auth');
const { snippetValidators } = require('../middleware/validators');

// Todas las rutas de snippets son protegidas
router.use(protect);

router.route('/')
  .post(snippetValidators.create, createSnippet)
  .get(getSnippets);

router.route('/:id')
  .get(getSnippet)
  .put(snippetValidators.update, updateSnippet)
  .delete(deleteSnippet);

module.exports = router;