
module.exports = (io) => {

    io.on('connection', (socket) => {
        console.log('New client connected');

        socket.on('message', (message) => {
            console.log(`Message received from ${socket.id}: ${message}`);

            io.emit('message', message);
        });

        socket.on('disconnect', () => {
            console.log(`Client disconnected: ${socket.id}`);
        });

        socket.emit('message', 'Welcome to the chat room!');

        console.log('Socket.io server is ready to handle connections');
    });
}