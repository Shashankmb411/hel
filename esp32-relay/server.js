const WebSocket = require('ws');
const PORT = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port: PORT });

console.log(`Relay Server running on port ${PORT}`);

wss.on('connection', (ws) => {
  ws.on('message', (data, isBinary) => {
    // Broadcast camera frames to all connected dashboard receivers
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(data, { binary: isBinary });
      }
    });
  });
});