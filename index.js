const express = require('express');
const app = express();
const PORT = 3000;


app.use(express.json()); 


let productos = [
    { id: 1, nombre: "Laptop", precio: 1200 },
    { id: 2, nombre: "Mouse Inalámbrico", precio: 25 },
    { id: 3, nombre: "Monitor Curvo", precio: 350 }
];
let nextId = 4;


app.get('/', (req, res) => {
    res.send('API CRUD de Productos está funcionando.');
});


app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});


app.get('/api/productos', (req, res) => {
    // Código de Estado 200 OK (Éxito)
    res.status(200).json(productos);
});


app.get('/api/productos/:id', (req, res) => {

    const idProducto = parseInt(req.params.id); 

    const producto = productos.find(p => p.id === idProducto);

    if (!producto) {

        return res.status(404).json({ error: 'Producto no encontrado.' });
    }


    res.status(200).json(producto);
});

