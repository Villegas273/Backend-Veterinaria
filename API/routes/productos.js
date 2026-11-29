
const express = require('express');
const verificarToken = require('../middleware/verificarToken');

const router = express.Router();

let productos = [
    {
        id: 1,
        nombre: "Alimento para perros",
        descripcion: "Comida para perros",
        precio: 15990,
        stock: 20,
        imagen: "http://localhost:3000/imagenes/alimento-perros.png"
    },
    {
        id: 2,
        nombre: "Alimento para gatos",
        descripcion: "Comida para gatos",
        precio: 12990,
        stock: 20,
        imagen: "http://localhost:3000/imagenes/alimento-gatos.png"
    },
    {
        id: 3,
        nombre: "Antiparasitario",
        descripcion: "Antiparasitario para perro",
        precio: 8990,
        stock: 20,
        imagen: "http://localhost:3000/imagenes/antiparasito.png"
    }
];

// GET: Listar productos
router.get('/', (req, res) => {
    /*
    #swagger.tags = ['Productos']
    #swagger.summary = 'Listar productos'
    #swagger.security = [{ "bearerAuth": [] }]
    */

    res.status(200).json(productos);
});

// GET: Buscar producto por ID
router.get('/:id', verificarToken, (req, res) => {
    /*
    #swagger.tags = ['Productos']
    #swagger.summary = 'Buscar producto por ID'
    #swagger.security = [{ "bearerAuth": [] }]
    */

    const producto = productos.find(
        p => p.id === Number(req.params.id)
    );

    if (!producto) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado.'
        });
    }

    res.json(producto);
});

// POST: Crear producto
router.post("/", verificarToken, (req, res) => {
    const { nombre, descripcion, precio, stock, imagen } = req.body;

    const nuevoProducto = {
        id: Date.now(),
        nombre,
        descripcion,
        precio,
        stock,
        imagen
    };

    productos.push(nuevoProducto);

    res.status(201).json({
        mensaje: "Producto agregado correctamente",
        producto: nuevoProducto
    });
});

// PUT: Actualizar producto
router.put("/:id", verificarToken, (req, res) => {
    const id = Number(req.params.id);

    const indice = productos.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    productos[indice] = {
        ...productos[indice],
        ...req.body,
        id
    };

    res.json({
        mensaje: "Producto actualizado correctamente",
        producto: productos[indice]
    });
});

// DELETE: Eliminar producto
router.delete('/:id', verificarToken, (req, res) => {
    /*
    #swagger.tags = ['Productos']
    #swagger.summary = 'Eliminar producto'
    #swagger.security = [{ "bearerAuth": [] }]
    */

    const indice = productos.findIndex(
        p => p.id === Number(req.params.id)
    );

    if (indice === -1) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado.'
        });
    }

    productos.splice(indice, 1);

    res.json({
        mensaje: 'Producto eliminado correctamente.'
    });
});

module.exports = router;
