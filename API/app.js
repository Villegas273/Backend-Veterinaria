
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerFile = require('./swagger-output.json');

const authRoutes = require('./routes/auth');
const productosRoutes = require('./routes/productos');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/productos', productosRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile, {
    persistAuthorization: true
}));

const path = require("path");

app.use("/imagenes", express.static(path.join(__dirname, "imagenes")));
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`API funcionando en http://localhost:${PORT}`);
    console.log(`Swagger en http://localhost:${PORT}/api-docs`);
});
