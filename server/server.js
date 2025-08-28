const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const socketHandler = require('./sockets')

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = socketIo(server, {
    cors: {
        origin: "http://localhost:4200",
        methods: ["GET", "POST"],
        credentials: true
    }
});

socketHandler(io);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => { 
    console.log(`Server is running on port ${PORT}`);
});

console.log('Chat server starting...');
