const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const connectDB = require('../config/db');
const errorHandler = require('../middleware/errorHandler');
const notFound = require('../middleware/notFound');
const authRoutes = require('../routes/authRoutes');
const snippetRoutes = require('../routes/snippetRoutes');
const swaggerDocs = require('./swagger');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/snippets', snippetRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'DevLocker API v1', status: 'active' });
});

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
let server;

(async () => {
  await connectDB();
  server = app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
})();

process.on('unhandledRejection', (err) => {
  console.log(`Error: ${err.message}`);
  if (server) {
    server.close(() => process.exit(1));
  } else {
    process.exit(1);
  }
});

module.exports = app;
