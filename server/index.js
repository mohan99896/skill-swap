require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
console.log('MONGO_URI:', process.env.MONGO_URI);

const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const skillRoutes = require('./routes/skills');
const messagesRoutes = require('./routes/messages');
const creditsRoutes = require('./routes/credits');
const sockets = require('./sockets');

const app = express();
const server = http.createServer(app);

app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json({limit: '10mb'}));

connectDB(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/skillswap');

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/credits', creditsRoutes);

app.get('/', (req,res) => res.send('SkillSwap server running'));

sockets.init(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on ${PORT}`));

