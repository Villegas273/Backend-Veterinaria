

const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'API de Productos',
        description: 'API REST protegida con JWT',
        version: '1.0.0'
    },
    host: 'localhost:3000',
    basePath: '/',
    schemes: ['http'],
    securityDefinitions: {
        bearerAuth: {
            type: 'apiKey',
            name: 'Authorization',
            in: 'header',
            description: 'Escribe Bearer seguido de tu token JWT'
        }
    }
};

const outputFile = './swagger-output.json';

const endpointsFiles = [
    './app.js'
];

swaggerAutogen(outputFile, endpointsFiles, doc);
