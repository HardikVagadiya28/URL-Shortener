import fs from 'fs/promises';
import crypto from 'crypto';
import path from 'path';
import { Router } from 'express';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = Router();
const DATA_FILE = path.resolve(__dirname, '../data/links.json');

// Load existing links
const loadLinks = async () => {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await fs.writeFile(DATA_FILE, JSON.stringify({}));
            return {};
        }
        throw error;
    }
};

// Save updated links
const saveLinks = async (links) => {
    await fs.writeFile(DATA_FILE, JSON.stringify(links));
};

// Route: Get all shortened links
router.get('/links', async (req, res) => {
    const links = await loadLinks();
    res.json(links);
});

router.get("/report", (req,res) => {
    res.render("report")
})

// Route: Create shortened URL
router.post('/shorten', async (req, res) => {
    const { url, shortCode } = req.body;
    if (!url) return res.status(400).send('URL is required');

    const links = await loadLinks();
    const finalCode = shortCode || crypto.randomBytes(4).toString('hex');

    if (links[finalCode]) return res.status(400).send('Short code already exists');

    links[finalCode] = url;
    await saveLinks(links);

    res.status(200).json({ success: true, shortCode: finalCode });
});

// Route: Redirect short code
router.get('/:shortCode', async (req, res) => {
    const { shortCode } = req.params;
    const links = await loadLinks();

    if (links[shortCode]) {
        res.redirect(302, links[shortCode]);
    } else {
        res.status(404).send('Shortened URL not found');
    }
});

export default router;




