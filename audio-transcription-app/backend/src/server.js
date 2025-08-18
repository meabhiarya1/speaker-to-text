const express = require('express');
const bodyParser = require('body-parser');
const WebSocket = require('ws');
const http = require('http');
const TranscriptionService = require('./transcriptionService');

const app = express();
const port = process.env.PORT || 4000;

app.use(bodyParser.json());

// Enable CORS for frontend
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    next();
});

// Create HTTP server
const server = http.createServer(app);

// Create WebSocket server
const wss = new WebSocket.Server({ server });

const transcriptionService = new TranscriptionService();

// WebSocket connection handling
wss.on('connection', (ws) => {
    console.log('Client connected');

    // Send current status to new client
    ws.send(JSON.stringify({
        type: 'status',
        data: transcriptionService.getStatus()
    }));

    ws.on('close', () => {
        console.log('Client disconnected');
    });
});

// Listen for transcription events and broadcast to all clients
transcriptionService.on('transcription', (data) => {
    const message = JSON.stringify({
        type: 'transcription',
        data: data
    });

    // Broadcast to all connected clients
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    });
});

transcriptionService.on('error', (error) => {
    const message = JSON.stringify({
        type: 'error',
        data: { message: error.message }
    });

    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    });
});

// REST API endpoints
app.post('/api/start', async (req, res) => {
    try {
        await transcriptionService.startTranscription(req.body.inputSource);
        res.status(200).send({ 
            message: 'Transcription started',
            inputSource: req.body.inputSource || 'mic'
        });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
});

app.post('/api/stop', async (req, res) => {
    try {
        await transcriptionService.stopTranscription();
        res.status(200).send({ message: 'Transcription stopped' });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
});

app.post('/api/switch-input', async (req, res) => {
    try {
        await transcriptionService.switchInputSource(req.body.inputSource);
        res.status(200).send({ 
            message: 'Input source switched',
            inputSource: req.body.inputSource
        });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
});

app.get('/api/status', (req, res) => {
    res.status(200).send(transcriptionService.getStatus());
});

server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
    console.log(`WebSocket server is running on ws://localhost:${port}`);
});