const mongoose = require('mongoose');
let mongodInstance = null;

const connectDB = async () => {
  // Intento único de conexión a instancia externa
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('MongoDB conectado exitosamente');
      return true;
    }
  } catch (error) {
    console.error('Error conectando a MongoDB:', error.message);
  }

  // Fallback: usar MongoDB en memoria para desarrollo/pruebas
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongodInstance = await MongoMemoryServer.create({
      instance: { dbName: 'devlocker' }
    });
    const uri = mongodInstance.getUri();
    await mongoose.connect(uri);
    console.log('MongoDB en memoria iniciado para desarrollo/pruebas');
    return true;
  } catch (memErr) {
    console.error('No se pudo iniciar MongoDB en memoria:', memErr.message);
    return false;
  }
};

module.exports = connectDB;
