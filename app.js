import express from 'express';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import shortenerRoutes from './routes/shortener.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.set("view engine", "ejs");

// Root route to serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.use(shortenerRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server running at: http://localhost:${PORT}`);
});



