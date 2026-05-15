const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const industryRoutes = require('./routes/industryRoutes');
const requestRoutes = require('./routes/requestRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const mlRoutes = require('./routes/mlRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const {errorHandler, notFoundHandler} = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.get('/api/health', (_req, res) => {
  res.json({status: 'ok', service: 'EcoConnect API'});
});

app.use('/api/auth', authRoutes);
app.use('/api/industries', industryRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/ml', mlRoutes);
app.use('/api/categories', categoryRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
