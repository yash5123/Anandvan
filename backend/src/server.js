const app = require('./app');
const connectDB = require('./config/db');
const villageRoutes = require('./routes/village');

require('dotenv').config();

app.use('/api/village', villageRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`\n🌿 AnandVan API Server`);
      console.log(`   Environment : ${process.env.NODE_ENV || 'development'}`);
      console.log(`   Port        : ${PORT}`);
      console.log(`   MongoDB     : Connected ✓`);
      console.log(`   Ready at    : http://localhost:${PORT}\n`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
