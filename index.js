//con esto se inicia el servidor de express xd
const express = require('express');
const app = express();
const PORT = 3000;
//

app.use(express.json()); 

// un "diccionario" para los productos que ya vienen y un contador para el siguiente si se añade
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

//este es el read wazaa

app.get('/api/productos/:id', (req, res) => {

    const idProducto = parseInt(req.params.id); 

    const producto = productos.find(p => p.id === idProducto);

    if (!producto) {

        return res.status(404).json({ error: 'Producto no encontrado.' });
    }


    res.status(200).json(producto);
});

//aquí va el read wazaaa

//1. con esto se obtienen TODOS los productos
app.get('/api/productos', (req, res) => {
    // Código de Estado 200 OK (Éxito)
    res.status(200).json(productos);
});

// 2. OBTENER un producto por su ID
app.get('/api/productos/:id', (req, res) => {
    // req.params.id contiene el valor de :id en la URL. 
    // Lo convertimos a número para comparar.
    const idProducto = parseInt(req.params.id); 

    const producto = productos.find(p => p.id === idProducto);

    if (!producto) {
        // Código de Estado 404 Not Found (Recurso no existe)
        return res.status(404).json({ error: 'Producto no encontrado.' });
    }

    // Código de Estado 200 OK
    res.status(200).json(producto);
});

//AQUÍ VA EL CREATE

//CREAR un nuevo producto
app.post('/api/productos', (req, res) => {
    // req.body contiene los datos enviados por el cliente (el JSON)
    const nuevoProducto = req.body; 

    // **Validación de Datos (IMPORTANTE según el PDF)**
    if (!nuevoProducto.nombre || !nuevoProducto.precio) {
        // Código de Estado 400 Bad Request (Petición mal formada)
        return res.status(400).json({ error: 'Faltan campos: "nombre" y "precio" son requeridos.' });
    }
    
    // Asignar ID y limpiar datos (solo tomamos nombre y precio)
    const productoParaGuardar = {
        id: nextId++,
        nombre: nuevoProducto.nombre,
        precio: parseFloat(nuevoProducto.precio)
    };

    // Guardar en la 'Base de Datos'
    productos.push(productoParaGuardar);

    // Código de Estado 201 Created (Éxito en la creación)
    // Devolvemos el recurso creado
    res.status(201).json(productoParaGuardar);
});

//AQUÍ VA EL UPDATE 

// 4. ACTUALIZAR un producto existente
app.put('/api/productos/:id', (req, res) => {
    const idProducto = parseInt(req.params.id); 
    const datosActualizados = req.body;

    const indice = productos.findIndex(p => p.id === idProducto);

    if (indice === -1) {
        // Código de Estado 404 Not Found
        return res.status(404).json({ error: 'Producto no encontrado para actualizar.' });
    }

    // **Validación de Datos (IMPORTANTE)**
    if (!datosActualizados.nombre || !datosActualizados.precio) {
        return res.status(400).json({ error: 'Faltan campos: "nombre" y "precio" son requeridos para la actualización.' });
    }

    // Reemplazar el producto en el array
    productos[indice] = {
        id: idProducto, // Mantenemos el mismo ID
        nombre: datosActualizados.nombre,
        precio: parseFloat(datosActualizados.precio)
    };

    // Código de Estado 200 OK (Éxito)
    res.status(200).json(productos[indice]);
});

//AQUÍ VA EL DELETE AKSJFKAF

// 5. ELIMINAR un producto
app.delete('/api/productos/:id', (req, res) => {
    const idProducto = parseInt(req.params.id); 

    const longitudInicial = productos.length;

    // Filtra el array, manteniendo solo los productos cuyo ID no coincida con el ID a eliminar
    productos = productos.filter(p => p.id !== idProducto);

    if (productos.length === longitudInicial) {
        // Si la longitud no cambió, el producto no existía
        return res.status(404).json({ error: 'Producto no encontrado para eliminar.' });
    }

    // Código de Estado 204 No Content (Éxito sin datos para devolver)
    res.status(204).send(); // Usamos send() sin contenido
});
