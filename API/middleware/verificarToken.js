
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'clave_secreta_productos';

const verificarToken = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            mensaje: 'No autorizado. Necesitas un token.'
        });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            mensaje: 'Debes ingresar un token Bearer.'
        });
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);

        req.usuario = decoded;

        next();

    } catch (error) {
        return res.status(403).json({
            mensaje: 'Token inválido o expirado.'
        });
    }
};

module.exports = verificarToken;
