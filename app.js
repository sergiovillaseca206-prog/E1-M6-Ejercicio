//Crear el Servidor:
const http = require('http');

//Callbak para manejar las peticiones
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });    //Configurar la Respuesta
    res.end('Hola Mundo!');
});

//Poner el Servidor en Escucha
const PORT = 3000;
server.listen(PORT, () => {
    console.log('Servidor escuchando en http://localhost:3000');
});

