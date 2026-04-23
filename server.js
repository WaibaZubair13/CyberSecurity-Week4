const express = require('express');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

// 1. Security Headers & CSP (Week 4 Task) [cite: 14, 15, 16]
app.use(helmet()); 

// 2. CORS Configuration [cite: 12]
app.use(cors());

// 3. Real-time Monitoring & Alert Simulation (Week 4 Task) [cite: 7, 8, 9]
let failedAttempts = {}; 
app.use((req, res, next) => {
    const userIP = req.ip;
    if (req.path === '/api/secure-data') {
        console.log(`[MONITORING] Request from IP: ${userIP} at ${new Date().toLocaleString()}`);
    }
    next();
});

// 4. Rate Limiting (Prevent Brute-force) [cite: 11]
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100, 
    message: "Too many requests, please try again later."
});
app.use('/api/', limiter);

// 5. API Key Authentication Middleware 
const authenticateKey = (req, res, next) => {
    const apiKey = req.header('x-api-key');
    if (apiKey === 'MY_SECRET_KEY_123') {
        next();
    } else {
        console.log(`[ALERT] Unauthorized access attempt from IP: ${req.ip}`); [cite: 9]
        res.status(403).json({ error: "Invalid API Key!" });
    }
};

// Routes
app.get('/', (req, res) => {
    res.send('<h1>Cyber Security Task: Week 4 - Fully Secured</h1>');
});

// Secured Endpoint with Authentication [cite: 17]
app.get('/api/secure-data', authenticateKey, (req, res) => {
    res.json({ message: "Success! You have accessed secured data with an API Key." });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});