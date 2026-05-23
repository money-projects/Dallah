const express = require('express');
const path = require('path');
const app = express();

// cPanel Setup Node.js App automatically injects process.env.PORT or a socket path.
const PORT = process.env.PORT || 3000;

// Serve standard compiled static assets from the Vite output directory
app.use(express.static(path.join(__dirname, 'dist')));

// Fallback all incoming requests to our SPA index.html for smooth route resolution
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Node.js telemetry engine listening on port ${PORT}`);
});
