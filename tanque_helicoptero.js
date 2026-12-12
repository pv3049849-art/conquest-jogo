/* Conquest - Tanque de guerra + só helicópteros (injetar antes de </body>) */
(function(){try{
// ---------- nova unidade: Tanque de guerra ----------
U.tanqueg={n:'Tanque de guerra',c:420,fu:38,hp:800,v:34,r:250,d:48,cd:1.5,t:7,k:'g',air:0,fx:'shell',mech:1,tur:1,mz:46,bs:36,ic:'🎖️',ds:'Tanque principal de batalha: blindagem pesada, canhão longo e muito dano.'};
if(UK.indexOf('tanqueg')<0)UK.push('tanqueg');
if(B.garagem.u.indexOf('tanqueg')<0)B.garagem.u.push('tanqueg');
WHERE.tanqueg=B.garagem.n;
try{if(HEAVY.indexOf('tanqueg')<0)HEAVY.push('tanqueg')}catch(e){}
try{for(const g of CATU)if(g[0]==='Veículos de ataque'&&g[1].indexOf('tanqueg')<0){const i=g[1].indexOf('tanquep');g[1].splice(i<0?g[1].length:i+1,0,'tanqueg')}}catch(e){}
SCL2.tanqueg=1.05;
// ---------- desenho ----------
const oH=window.sHull,oT=window.sTur;
window.sHull=function(k,tm){
 if(k!=='tanqueg')return oH(k,tm);
 return mkS('hulltanqueg'+tm,110,80,g=>{const P=PAL[tm];
  tracks(g,58,-13.6,9.6,1,P);tracks(g,58,13.6,9.6,1,P);
  hullBody(g,-25,-10.4,50,20.8,P,3);
  g.fillStyle=LG(g,14,0,26,0,'rgba(255,255,255,.22)','rgba(0,0,0,.12)');g.beginPath();g.moveTo(14,-10.4);g.lineTo(25,-8);g.lineTo(25,8);g.lineTo(14,10.4);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=.6;g.beginPath();g.moveTo(14,-10.4);g.lineTo(14,10.4);g.stroke();
  g.fillStyle='rgba(0,0,0,.5)';for(let i=0;i<6;i++)g.fillRect(-23,-8+i*3.2,9,1.5);
  g.fillStyle='#2a2c2f';g.fillRect(-26,-6,2,3);g.fillRect(-26,3,2,3);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(-26,-6,2,.7);g.fillRect(-26,3,2,.7);
  for(const sg of [-1,1]){g.fillStyle=LG(g,0,sg*10-1.6,0,sg*10+1.6,'#6a6f55','#3a3d2e');g.fillRect(-6+(sg>0?4:0),sg*10.9-1.5,9,3);g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=.4;g.strokeRect(-6+(sg>0?4:0),sg*10.9-1.5,9,3)}
  g.strokeStyle='rgba(30,30,28,.8)';g.lineWidth=.8;g.beginPath();g.moveTo(-18,-8.8);g.lineTo(10,-8.8);g.moveTo(-18,8.8);g.lineTo(10,8.8);g.stroke();
  g.fillStyle='#ffe9a0';g.fillRect(24.5,-7.4,1.4,2.2);g.fillRect(24.5,5.2,1.4,2.2);g.fillStyle='#555';g.fillRect(25,-1.2,1.6,2.4);
  g.fillStyle=TC[tm];g.fillRect(-12,-10.4,4,20.8);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(-12,-10.4,4,.8)})};
window.sTur=function(k,tm){
 if(k!=='tanqueg')return oT(k,tm);
 return mkS('turtanqueg'+tm,120,60,g=>{const P=PAL[tm];
  g.fillStyle=LG(g,0,-1.8,0,1.8,'#7a7f86','#2a2c2f');g.fillRect(6,-1.7,42,3.4);
  g.fillStyle='#55595f';g.fillRect(24,-2.6,8,5.2);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(24,-2.4,8,.9);
  g.fillStyle='#16171a';g.fillRect(44,-3,6,6);g.fillStyle='#000';for(let i=0;i<3;i++)g.fillRect(45+i*1.7,-2.6,.6,5.2);
  g.fillStyle='rgba(0,0,0,.3)';g.fillRect(14,-1.7,1.6,3.4);
  g.save();sh(g,2.4,1.4,1.8);g.fillStyle=RG(g,-4,-4,1,18,P.l,P.m,P.d);
  g.beginPath();g.moveTo(-16,-9.5);g.lineTo(2,-10.5);g.lineTo(12,-6.5);g.lineTo(13,0);g.lineTo(12,6.5);g.lineTo(2,10.5);g.lineTo(-16,9.5);g.lineTo(-19,0);g.closePath();g.fill();g.restore();
  camo(g,-19,-10.5,32,21,P.c,8);grime(g,-19,-10.5,32,21,140,.28);
  g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=.6;g.beginPath();g.moveTo(2,-10.5);g.lineTo(12,-6.5);g.lineTo(13,0);g.lineTo(12,6.5);g.lineTo(2,10.5);g.stroke();
  for(const y of [-7,-4.4,-1.8,1.8,4.4,7]){g.fillStyle='rgba(30,34,24,.7)';g.fillRect(8.4,y-1,3,2);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(8.4,y-1,3,.5)}
  g.fillStyle='#202226';g.beginPath();g.arc(-4,-4.8,3.1,0,7);g.fill();g.strokeStyle='#6a6f76';g.lineWidth=.7;g.beginPath();g.arc(-4,-4.8,3.1,0,7);g.stroke();g.fillStyle='#111';g.fillRect(-3,-5.2,5.4,.9);g.fillStyle='#1a1b1c';g.beginPath();g.arc(-4,-4.8,1.4,0,7);g.fill();
  g.fillStyle=P.d;g.beginPath();g.arc(-4,5,2.6,0,7);g.fill();g.fillStyle='#222';g.beginPath();g.arc(-4,5,1.5,0,7);g.fill();
  g.fillStyle='#10161c';g.fillRect(5,-6.6,4.4,2.6);g.fillStyle='rgba(120,210,255,.75)';g.fillRect(8.2,-6.2,.9,1.6);
  g.fillStyle='#2f3236';for(const y of [-9.4,9.4]){for(let i=0;i<3;i++){g.beginPath();g.arc(3-i*1.7,y,.7,0,7);g.fill()}}
  g.strokeStyle='#bfc4c8';g.lineWidth=.35;g.beginPath();g.moveTo(-12,6);g.lineTo(-20,12);g.stroke();
  g.fillStyle='#2a2d31';g.fillRect(-19,-8,3.2,16);g.strokeStyle='rgba(180,184,188,.6)';g.lineWidth=.35;for(let y=-7;y<8;y+=2.6){g.beginPath();g.moveTo(-19,y);g.lineTo(-15.8,y);g.stroke()}
  g.fillStyle=TC[tm];g.fillRect(-8,-1,4,2)})};
// ---------- só helicópteros no ar ----------
window.sDrone=function(tm){return sHeli(tm)};
try{B.hangar.ic='🚁';B.hangar.ds='Fabrica e reabastece helicópteros (leve, de metralhadora e bombardeiro).'}catch(e){}
try{U.drone.ds='Helicóptero pequeno e rápido, metralhadora leve.'}catch(e){}
}catch(e){console.error('tanque',e)}})();
