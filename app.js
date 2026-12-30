const express = require('express');
const app = express();

const add = (a, b) => a + b;

app.get('/health', (req, res) => res.json({ status: 'ok v2', commit: process.env.COMMIT || 'local' }));

module.exports = { app, add };
