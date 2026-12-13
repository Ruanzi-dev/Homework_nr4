require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { pool, initializeDatabase } = require('./config/database');

const authRouter = require('./routes/auth');
const postsRouter = require('./routes/posts');

const app = express();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:8080']
}))

app.use(express.json());

app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});

app.use('/api/posts', postsRouter);
app.use('/auth', authRouter);

async function startServer() {
    try {
        await pool.query('SELECT NOW()');
        console.log('Connected to PostgreSQL');

        await initializeDatabase();

        app.listen(process.env.PORT || 3000, () => {
            console.log('Server running on port 3000');
        });

    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();