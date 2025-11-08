const { Server } = require('socket.io');
const Message = require('./models/Message');

let io;
const init = (server) => {
  io = new Server(server, {
    cors: { origin: process.env.FRONTEND_URL || '*', methods: ['GET','POST'] }
  });

  const online = new Map();

  io.on('connection', socket => {
    console.log('socket connected', socket.id);

    socket.on('user:online', (userId) => {
      online.set(userId, socket.id);
      socket.userId = userId;
    });

    socket.on('chat:send', async ({ from, to, content }) => {
      const msg = await Message.create({ from, to, content });
      const toSocket = online.get(to);
      if (toSocket) io.to(toSocket).emit('chat:new', msg);
      socket.emit('chat:new', msg);
    });

    socket.on('webrtc:offer', ({ to, offer, from }) => {
      const id = online.get(to);
      if (id) io.to(id).emit('webrtc:offer', { offer, from });
    });
    socket.on('webrtc:answer', ({ to, answer, from }) => {
      const id = online.get(to);
      if (id) io.to(id).emit('webrtc:answer', { answer, from });
    });
    socket.on('webrtc:ice', ({ to, candidate }) => {
      const id = online.get(to);
      if (id) io.to(id).emit('webrtc:ice', { candidate });
    });

    socket.on('disconnect', () => {
      if (socket.userId) online.delete(socket.userId);
    });
  });
};

module.exports = { init };
