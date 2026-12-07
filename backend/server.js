require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { pool, initializeDatabase } = require('./config/database');
const postsRouter = require('./routes/posts');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/posts', postsRouter);

async function startServer() {
    try {
        // Kontrollime andmebaasiühendust
        await pool.query('SELECT NOW()');

        console.log('Connected to PostgreSQL');

        // Loome puuduvad tabelid
        await initializeDatabase();

        // Käivitame serveri
        app.listen(process.env.PORT || 3000, () => {
            console.log('Server running on port 3000');
        });

    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();
