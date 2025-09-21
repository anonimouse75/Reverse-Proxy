// server.js
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
app.use('/', createProxyMiddleware({ target: 'http://shieldeye.freeservers.com', changeOrigin: true }));
app.listen(3000);
