
const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

const SECRET_KEY = 'clave_secreta_productos';

// POST: Iniciar sesión
router.post('/login', (req, res) => {
    /*
    #swagger.tags = ['Autenticación']
    #swagger.summary = 'Iniciar sesión'
    #swagger.consumes = ['application/json']
    #swagger.produces = ['application/json']
    #swagger.parameters['body'] = {
        in: 'body',
        description: 'Credenciales del usuario',
        required: true,
        schema: {
            correo: 'admin@gmail.com',
            password: '123456'
        }
    }
    */

    const { correo, password } = req.body;

    if (!correo || !password) {
        return res.status(400).json({
            mensaje: 'Debes ingresar correo y contraseña.'
        });
    }

    if (
        correo !== 'admin@gmail.com' ||
        password !== '123456'
    ) {
        return res.status(401).json({
            mensaje: 'Credenciales incorrectas.'
        });
    }

    const token = jwt.sign(
        { correo },
        SECRET_KEY,
        { expiresIn: '1h' }
    );

    res.json({
        mensaje: 'Inicio de sesión exitoso.',
        token
    });
});

module.exports = router;
