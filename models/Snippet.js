const mongoose = require('mongoose');

const snippetSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'El título es obligatorio'],
    minlength: [3, 'El título debe tener al menos 3 caracteres'],
    trim: true
  },
  language: {
    type: String,
    required: [true, 'El lenguaje es obligatorio'],
    enum: ['javascript', 'python', 'java', 'html', 'css', 'php', 'ruby', 'go', 'rust', 'csharp'],
    default: 'javascript'
  },
  code: {
    type: String,
    required: [true, 'El código es obligatorio']
  },
  tags: [{
    type: String,
    trim: true
  }]
}, {
  timestamps: true
});

// Índice para búsquedas eficientes
snippetSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Snippet', snippetSchema);