const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

const app = express();
app.use(express.json());

// CORS - permet au frontend d'acceder a l'API
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Frontend
app.use('/Frontend', express.static(path.join(__dirname, 'Frontend')));

// Routes API
const articlesRouter = require('./src/routes/articles');
app.use('/api/articles', articlesRouter);

// Swagger
const swaggerDoc = YAML.load(path.join(__dirname, 'swagger.yaml'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur      : http://localhost:${PORT}`);
  console.log(`Frontend     : http://localhost:${PORT}/Frontend/index.html`);
  console.log(`Swagger      : http://localhost:${PORT}/api-docs`);
});
