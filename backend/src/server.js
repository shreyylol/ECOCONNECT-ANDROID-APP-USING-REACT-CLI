require('dotenv').config();
const app = require('./app');
const connectDb = require('./config/db');
const {PORT} = require('./config/env');

const start = async () => {
  await connectDb();
  app.listen(PORT, () => {
    console.log(`EcoConnect API listening on port ${PORT}`);
  });
};

start().catch(error => {
  console.error('Failed to start backend', error);
  process.exit(1);
});
