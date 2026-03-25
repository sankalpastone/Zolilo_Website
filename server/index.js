require('dotenv').config();
const express    = require('express');
const http       = require('http');
const { Server } = require('socket.io');
const cors       = require('cors');
const morgan     = require('morgan');
const connectDB  = require('./config/db');

const app    = express();
const server = http.createServer(app);
const io     = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:3000', methods: ['GET','POST'] }
});

// Make io accessible in controllers
app.set('io', io);

connectDB();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth',          require('./routes/auth'));
app.use('/api/businesses',    require('./routes/businesses'));
app.use('/api/conversations', require('./routes/conversations'));
app.use('/api/admin',         require('./routes/admin'));
app.use('/api/optimizer',     require('./routes/optimizer'));
app.use('/webhook',           require('./routes/webhook'));

app.get('/', (req, res) => res.json({ status: 'ok', platform: 'Zolilo v2' }));

io.on('connection', socket => {
  console.log('🔌 Client connected:', socket.id);
  socket.on('join', businessId => socket.join(businessId));
  socket.on('disconnect', () => console.log('🔌 Client disconnected'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`\n🟣 Zolilo server → http://localhost:${PORT}`);
  console.log(`📡 Webhook  → http://localhost:${PORT}/webhook\n`);
});
