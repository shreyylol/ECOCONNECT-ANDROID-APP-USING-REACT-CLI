const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const META_WHATSAPP_TOKEN = process.env.META_WHATSAPP_TOKEN;
const META_PHONE_NUMBER_ID = process.env.META_PHONE_NUMBER_ID;
const META_GRAPH_API_VERSION = process.env.META_GRAPH_API_VERSION || 'v22.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function sendFile(filePath, response) {
  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(error.code === 'ENOENT' ? 404 : 500, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end(error.code === 'ENOENT' ? 'Not found' : 'Server error');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    response.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    response.end(content);
  });
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';

    request.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error('Request body too large'));
        request.destroy();
      }
    });

    request.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(new Error('Invalid JSON body'));
      }
    });

    request.on('error', reject);
  });
}

async function sendWhatsAppMessage(to, body) {
  if (!META_WHATSAPP_TOKEN || !META_PHONE_NUMBER_ID) {
    return {
      ok: false,
      status: 501,
      error: 'WhatsApp delivery is not configured on the server yet.'
    };
  }

  const graphResponse = await fetch(
    `https://graph.facebook.com/${META_GRAPH_API_VERSION}/${META_PHONE_NUMBER_ID}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${META_WHATSAPP_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to,
        type: 'text',
        text: {
          body
        }
      })
    }
  );

  const data = await graphResponse.json();
  if (!graphResponse.ok) {
    return {
      ok: false,
      status: graphResponse.status,
      error: data.error?.message || 'WhatsApp Cloud API rejected the message.',
      details: data
    };
  }

  return {
    ok: true,
    messageId: data.messages?.[0]?.id || null,
    contact: data.contacts?.[0]?.wa_id || null
  };
}

const server = http.createServer((request, response) => {
  if (request.method === 'POST' && request.url === '/api/send-whatsapp') {
    readJsonBody(request)
      .then(async (payload) => {
        const to = String(payload.to || '').trim();
        const message = String(payload.message || '').trim();

        if (!to || !message) {
          sendJson(response, 400, { ok: false, error: 'Both "to" and "message" are required.' });
          return;
        }

        const result = await sendWhatsAppMessage(to, message);
        sendJson(response, result.status || 200, result);
      })
      .catch((error) => {
        sendJson(response, 400, { ok: false, error: error.message });
      });
    return;
  }

  const safePath = path.normalize(decodeURIComponent(request.url.split('?')[0])).replace(/^(\\|\/)+/, '');
  const requestedPath = safePath === '' ? 'index.html' : safePath;
  const filePath = path.join(ROOT, requestedPath);

  if (!filePath.startsWith(ROOT)) {
    response.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Forbidden');
    return;
  }

  fs.stat(filePath, (error, stats) => {
    if (!error && stats.isFile()) {
      sendFile(filePath, response);
      return;
    }

    sendFile(path.join(ROOT, 'index.html'), response);
  });
});

server.listen(PORT, () => {
  console.log(`EcoConnect is running at http://localhost:${PORT}`);
});
