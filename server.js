// Servidor próprio do Conquest Território
// - Broker MQTT sobre WebSocket (sinalização, presença e caixa de entrada de amigos)
// - Serve o jogo (public/index.html) para o cliente usar este servidor automaticamente
const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer, createWebSocketStream } = require('ws');
const aedes = require('aedes')();

const PORT = process.env.PORT || 8080;
const PAGE = [path.join(__dirname, 'index.html'), path.join(__dirname, 'public', 'index.html')].find(p => fs.existsSync(p)) || path.join(__dirname, 'index.html');

// Só aceita tópicos do jogo (ct7game/*, ct7p/*, ct7u/*, ct7chk/*)
aedes.authorizePublish = (client, packet, cb) =>
  /^ct7/.test(packet.topic) ? cb(null) : cb(new Error('topico negado'));
aedes.authorizeSubscribe = (client, sub, cb) =>
  /^ct7/.test(sub.topic) ? cb(null, sub) : cb(new Error('topico negado'));

let stats = { clients: 0, since: Date.now() };
aedes.on('client', () => stats.clients++);
aedes.on('clientDisconnect', () => stats.clients = Math.max(0, stats.clients - 1));

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];
  if (url === '/health') {
    res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
    return res.end(JSON.stringify({ ok: true, clients: stats.clients, upSec: Math.floor((Date.now() - stats.since) / 1000) }));
  }
  if (url === '/' || url === '/index.html') {
    fs.readFile(PAGE, 'utf8', (err, html) => {
      if (err) { res.writeHead(404); return res.end('Coloque o jogo como index.html na mesma pasta do server.js'); }
      html = html.replace('<head>', '<head><script>window.__OWN_SERVER=1</script>');
      // faz o jogo usar ESTE servidor primeiro (no mesmo endereço, caminho /mqtt)
      html = html.replace('function mqttUrls(){', "function mqttUrls(){if(window.__OWN_SERVER)return [(location.protocol==='https:'?'wss://':'ws://')+location.host+'/mqtt'];");
      // remove a aba de amigos: conexão somente por código
      const i0 = html.indexOf('<div class="mc glass" id="friendsCard"');
      const i1 = html.indexOf('<div id="st"', i0);
      if (i0 > -1 && i1 > i0) html = html.slice(0, i0) + html.slice(i1);
      // esconde o botão Convidar amigo (a conexão é só pelo código)
      html = html.replace('</head>', '<style>#binvite{display:none!important}</style></head>');
      // remove o retângulo amarelo e o texto "ÁREA DE MINERAÇÃO" do mapa
      html = html.split("cx.fillStyle='rgba(150,110,60,.28)';cx.fillRect(mx0,my0,mx1-mx0,my1-my0);").join('').split("cx.fillText('\\u26CF\\uFE0F \\u00c1REA DE MINERA\\u00c7\\u00c3O',(mx0+mx1)/2,my0+22);").join('');
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' });
      res.end(html);
    });
    return;
  }
  res.writeHead(404); res.end('nao encontrado');
});

const wss = new WebSocketServer({ server, perMessageDeflate: false });
wss.on('connection', (socket, req) => {
  const stream = createWebSocketStream(socket);
  stream.on('error', () => {});
  aedes.handle(stream, req);
});

server.listen(PORT, () => console.log('Servidor do jogo no ar na porta ' + PORT));
process.on('SIGTERM', () => { try { aedes.close(); server.close(); } catch (e) {} process.exit(0); });
