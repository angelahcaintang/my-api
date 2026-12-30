const express = require('express');
const app = express();

const add = (a, b) => a + b;

app.get('/health', (req, res) => res.json({ status: 'ok' }));

module.exports = { app, add };