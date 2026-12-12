// Teste: node test-client.js wss://SEU-SERVIDOR   (precisa de: npm i mqtt)
const mqtt = require('mqtt');
const url = process.argv[2] || 'ws://localhost:8080';
const a = mqtt.connect(url), b = mqtt.connect(url);
let got = false;
b.on('connect', () => b.subscribe('ct7u/TESTE/#', () => {
  a.on('connect', () => a.publish('ct7u/TESTE/X/add', 'ola', { retain: true }));
  if (a.connected) a.publish('ct7u/TESTE/X/add', 'ola', { retain: true });
}));
b.on('message', (t, m) => { got = true; console.log('OK recebeu', t, String(m)); a.publish(t, '', { retain: true }); setTimeout(() => process.exit(0), 300); });
setTimeout(() => { console.log(got ? 'OK' : 'FALHOU: nada recebido'); process.exit(got ? 0 : 1); }, 8000);
