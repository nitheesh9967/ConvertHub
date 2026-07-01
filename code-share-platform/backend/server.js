const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Snippet = require('./models/Snippet');

dotenv.config();

connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  message: { message: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { message: 'Too many auth attempts, please try again later.' },
});

app.use('/uploads', express.static('uploads'));

app.use('/api/snippets', require('./routes/snippets'));
app.use('/api/execute', require('./routes/execute'));
app.use('/api/files', require('./routes/files'));
app.use('/api/auth', authLimiter, require('./routes/auth'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/convert', require('./routes/convert'));
app.use('/api/pdf', require('./routes/pdftools'));

// Basic error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;

const saveDebounce = {};

io.on('connection', (socket) => {
  socket.on('join-room', (roomId) => {
    socket.join(roomId);
  });

  socket.on('code-change', (data) => {
    const { roomId, code } = data;
    socket.to(roomId).emit('code-change', code);

    // Auto-save debounce (2 seconds)
    if (saveDebounce[roomId]) clearTimeout(saveDebounce[roomId]);
    saveDebounce[roomId] = setTimeout(async () => {
      try {
        await Snippet.findOneAndUpdate({ shortId: roomId }, { content: code });
      } catch (err) {
        console.error('Auto-save error for snippet', roomId, err);
      }
    }, 2000);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
