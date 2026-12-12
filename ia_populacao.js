/* Conquest - IA melhorada + população (script único, injetado antes de </body>) */
(function(){try{
// =============== IA ===============
const hasProd=k=>G.blds.some(b=>b.team==1&&b.hp>0&&!(b.bt>0)&&B[b.type].u&&B[b.type].u.includes(k));
const oDest=window.destFor;
window.destFor=function(u){
 if(u.team===1&&typeof mode!=='undefined'&&mode==='solo'&&u.raid!=null){
  const z=ZONES.find(q=>q.id===u.raid),d=U[u.type];
  if(z&&!(z.ow===1&&z.pg>=100)&&u.hp>d.hp*.4&&!(G.st[1]===3)){
   return routeTo(u,{x:z.x+((u.id%5)-2)*18,y:z.y+((u.id%3)-1)*18})}
  u.raid=null}
 return oDest(u)};
window.aiAct=function(){
 if(typeof mode==='undefined'||mode!=='solo'||!G)return;
 const H=DIFF>1,c=k=>G.blds.filter(b=>b.team==1&&b.type==k&&b.hp>0).length,R=G.r[1],E=ECO[1]=eco(1);
 aiT=H?1.5:2.0;
 // [A] pedidos de troca
 if(!G.offer&&G.t>90&&Math.random()<.06){const R1=G.r[1];const need=R1.f<120?'f':R1.c<80?'c':null;const sur=['o','p','f','c'].filter(k=>k!=need&&R1[k]>200);if(need&&G.m[0]>0){const g={};if(sur.length)g[sur[0]]=Math.floor(R1[sur[0]]*.3);else g.m=Math.min(G.m[1]|0,150);const w={};w[need]=Math.max(20,Math.round(valO(g)/BP[need]*.9));if(valO(g)>20)applyCmd(1,{c:'offer',g,w,note:'Preciso de '+RN[need]})}}
 // [B] venda do excedente
 if(hasMk(1)){const keep={o:0,p:50,f:110,c:120};for(const k of RK)if(R[k]>keep[k]+40&&price(1,k)>=BP[k]*.85)applyCmd(1,{c:'sell',k,n:R[k]-keep[k]})}
 // [C] mineradores
 if(E.mn<(H?8:6)&&E.idle>0&&G.m[1]>=60)applyCmd(1,{c:'t',k:'minerador'});
 // [D] melhorias das zonas conquistadas
 {const oz=ZONES.filter(z=>z.ow==1&&z.pg>=100);for(const z of oz){const air=G.units.some(u=>u.team==0&&U[u.type].k=='a');const op=[];if(z.gd<zMaxG(z))op.push('gd');if(z.lv<3)op.push('lv');if(isK(z)&&!z.mu)op.push('mu');if(isK(z)&&!z.aa&&air)op.push('aa');if(!op.length)continue;const k=op[Math.random()*op.length|0];if(G.m[1]>zCost(z,k)+(H?250:450)&&Math.random()<.4){applyCmd(1,{c:'zu',id:z.id,k});break}}}
 // inimigo
 const foe=G.units.filter(u=>u.team==0&&u.hp>0);
 const air=foe.filter(u=>U[u.type].k=='a').length,mech=foe.filter(u=>U[u.type].mech).length,inf=foe.filter(u=>U[u.type].inf).length;
 // [E] construção (1 por ciclo, sem travar o treino)
 let built=false;
 if(E.idle<1&&c('casa')<14&&G.m[1]>=B.casa.c)built=aiBuild('casa');
 else if(E.ratio<.95&&G.m[1]>=B.gerador.c)built=aiBuild('gerador');
 if(!built){
  const need=[['mercado',1],['quartel',1],['fazenda',1],['poco',1],['mineradora',1],['garagem',1],['torre',H?3:2],['fazenda',2],['quartel',2]];
  if(air>1)need.push(['torreaa',H?3:2]);if(mech>2)need.push(['torreant',H?3:2]);
  need.push(['vigia',1],[ 'hangar',1],['ninho',H?2:1],['poco',2],['barricada',H?5:3],['combustivel',1],['torre',H?7:4],['garagem',H?3:2],['fazenda',3],['ninho',H?4:2],['wall',H?10:5],['poste',H?7:4],['quartel',3],['torre',H?14:7],['mineradora',2]);
  if(H&&G.t>300)need.splice(8,0,['fabrica',1]);
  for(const [k,n] of need)if(c(k)<n){const cost=bc(1,k);if(G.m[1]>=cost+(c('quartel')?60:0)){if(aiBuild(k)){built=true;break}}else break}}
 // [F] treino em lote
 const ks0=['soldado','soldado','soldado','metralhador','batedor','medico','engenheiro','granadeiro','oficial'];
 let ks=ks0.slice();
 if(mech>2)ks=ks.concat(['bazuca','bazuca','tanque','obus']);
 if(air>1)ks=ks.concat(['atirador','metralhador','antiaereo']);
 if(inf>8)ks=ks.concat(['metralhador','lancachamas','lancafoguetes']);
 if(G.t>(H?100:160))ks=ks.concat(['tanquel','tanque','blindado','jipe','granadeiro','bazuca']);
 if(G.t>(H?200:300))ks=ks.concat(['tanquec','tanque','tanqueg','tanqueg','forcas','helicoptero','obus','lancachamasv']);
 if(docOf(1)=='blind')ks=ks.concat(['tanquep','tanque','blindado','jipe']);
 if(docOf(1)=='blitz')ks=ks.concat(['soldado','jipe','batedor','soldado']);
 ks=ks.filter(k=>U[k]&&hasProd(k));
 const nTrain=H?3:2,armyN=G.units.filter(u=>u.team==1&&u.hp>0&&!U[u.type].miner).length,cap=H?Math.min(60,10+Math.floor(G.t/25)):Math.min(40,8+Math.floor(G.t/40));
 for(let i=0;i<nTrain&&ks.length&&armyN+i<cap;i++){const k=ks[Math.random()*ks.length|0];if(G.m[1]>=uc(1,k)+30)applyCmd(1,{c:'t',k})}
 // [G] pesquisa e melhoria
 const rs=H?['w','a','eco','hp','w','a']:['w','a'];
 if(G.m[1]>(H?450:750)&&Math.random()<(H?.5:.3))applyCmd(1,{c:'u',k:rs[Math.random()*rs.length|0]});
 const f=G.blds.filter(b=>b.team==1&&b.lv<3&&!B[b.type].bar&&b.hp>0);if(G.m[1]>(H?450:600)&&f.length&&Math.random()<.3)applyCmd(1,{c:'f',id:f[Math.random()*f.length|0].id});
 // [H] exército e ondas de ataque
 const mine=G.units.filter(u=>u.team==1&&u.hp>0&&!U[u.type].miner),army=mine.length,armV=mine.reduce((s,u)=>s+(U[u.type].c||0),0);
 const foeVal=foe.reduce((a,u)=>a+(U[u.type].miner?0:(U[u.type].c||0)),0);
 const hq=G.blds.find(b=>b.team==1&&b.type=='hq');if(hq&&!G.rally){const hc=cen(hq);G.rally={x:hc.x-90,y:hc.y+40}}
 const threat=(G.alert&&G.alert[1]&&G.t-G.alert[1].t<14)?1:0;
 const W=G.aiW||(G.aiW={ph:'build',t0:0,n0:0,waves:0});
 const want=Math.min(H?14:12,(H?5:6)+Math.floor(G.t/(H?110:150))),minV=H?700:1000;
 if(W.ph=='build'){G.st[1]=2;if(G.t>=(H?200:270)&&army>=want&&armV>=minV&&!(foeVal>armV*(H?2.8:2.0))&&!threat){W.ph='gather';W.t0=G.t}}
 else if(W.ph=='gather'){G.st[1]=3;if(threat&&army<want){W.ph='build'}else if(G.t-W.t0>(H?7:10)){W.ph='attack';W.t0=G.t;W.n0=army;W.waves++}}
 else{G.st[1]=1;if(army<Math.max(3,W.n0*.35)||G.t-W.t0>170||armV<minV*.4){W.ph='build';W.t0=G.t}}
 // [I] esquadrões para dominar zonas
 if(W.ph=='build'&&army>=3&&G.t>40){
  const free=mine.filter(u=>!u.gar&&u.raid==null&&U[u.type].k=='g'&&!U[u.type].heal&&!U[u.type].off&&(U[u.type].inf||u.type=='jipe'));
  const hc=hq?cen(hq):{x:WW*.75,y:WH/2};
  const zs=ZONES.filter(z=>!(z.ow===1&&z.pg>=100)).sort((a,b)=>Math.hypot(a.x-hc.x,a.y-hc.y)-Math.hypot(b.x-hc.x,b.y-hc.y));
  const per=H?3:2,maxZ=Math.min(H?4:3,(H?2:1)+Math.floor(G.t/(H?100:160)));
  for(const z of zs.slice(0,maxZ)){const cnt=mine.filter(u=>u.raid===z.id).length;for(let i=cnt;i<per&&free.length;i++)free.shift().raid=z.id}}
 const gar=mine.filter(u=>u.gar).length;
 if(gar<4&&army>=8){const u=G.units.find(u=>u.team==1&&U[u.type].inf&&!U[u.type].miner&&!u.gar&&u.raid==null);if(u)u.gar=1}
 // [J] médicos e engenheiros
 const hurt=mine.filter(u=>u.hp<U[u.type].hp*.5).length;
 if(hurt>=3&&G.m[1]>300&&hasProd('medico')&&Math.random()<.4)applyCmd(1,{c:'t',k:'medico'});
 const dmg=G.blds.filter(b=>b.team==1&&b.hp<b.mh*.6);
 if(dmg.length&&G.m[1]>250&&hasProd('engenheiro')&&Math.random()<.3)applyCmd(1,{c:'t',k:'engenheiro'});
 // [K] ofertas de troca ao jogador
 aiTr-=2.0;if(aiTr<=0&&!G.offer){aiTr=70+Math.random()*60;const ks2=RK.filter(k=>R[k]>120);const w2=['f','p','c','o'].filter(k=>R[k]<60);
  if(ks2.length){const gk=ks2[Math.random()*ks2.length|0],gn=Math.floor(Math.min(R[gk]-60,60+Math.random()*80));let wk='m',wn=Math.round(val(gk,gn)*(1.05+Math.random()*.25));if(w2.length&&Math.random()<.5){wk=w2[0];wn=Math.round(val(gk,gn)/BP[wk]*1.1)}if(wk!=gk&&gn>0)applyCmd(1,{c:'offer',gk,gn,wk,wn})}}
};
// =============== POPULAÇÃO ===============
const SK=['#f6d3b0','#e8b88a','#d19a6a','#b27a4c','#8a5a38','#fbe0c4'];
const hash=str=>{let h=0;for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))|0;return Math.abs(h)};
window.person=function(x,y,a,c,h,ph,tool,hat){
 let hair=h,kind='a';if(typeof h==='string'&&h.indexOf('|')>0){const p=h.split('|');hair=p[0];kind=p[1]}
 const hs=hash(String(c)+String(hair)+kind),skin=SK[hs%SK.length],sc=kind==='k'?.7:kind==='o'?.95:1;
 cx.save();cx.translate(x,y);cx.rotate(a);if(sc!==1)cx.scale(sc,sc);
 cx.fillStyle='rgba(0,0,0,.3)';ell(cx,1.6,1.6,3.9,3.3);cx.fill();
 const s=Math.sin(ph)*(kind==='o'?1.4:2.4);
 cx.fillStyle=kind==='m'?'#5a4a58':'#2e3140';rr(cx,s-1.8,-2.9,3.6,2,.9);cx.fill();rr(cx,-s-1.8,.9,3.6,2,.9);cx.fill();
 cx.fillStyle='#15151a';rr(cx,s+.5,-2.9,1.7,2,.8);cx.fill();rr(cx,-s+.5,.9,1.7,2,.8);cx.fill();cx.fillStyle='rgba(255,255,255,.25)';cx.fillRect(s+1,-2.7,.6,.5);cx.fillRect(-s+1,1.1,.6,.5);
 if(tool==3){cx.fillStyle='#8a6a2a';circ(cx,-3.4,0,2.6);cx.fill();cx.fillStyle='#c9a24a';circ(cx,-3.6,-.4,2.1);cx.fill();cx.fillStyle='#ffd76a';cx.font='bold 3px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('$',-3.6,-.3)}
 if(hs%4===0&&kind!=='k'&&tool!==3){cx.fillStyle='#5a3a22';rr(cx,-4.6,-1.6,2.6,3.4,.9);cx.fill();cx.fillStyle='rgba(255,255,255,.2)';cx.fillRect(-4.3,-1.4,.6,3)}
 if(kind==='k'){cx.fillStyle=['#e5493a','#3a8ae5','#ffd84a','#4ac56a'][hs%4];rr(cx,-4.3,-1.5,2.6,3,.9);cx.fill()}
 const rx=kind==='m'?2.8:2.5;
 const gr=cx.createLinearGradient(0,-3.6,0,3.6);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,.4)');
 cx.fillStyle=c;ell(cx,0,0,rx,3.8);cx.fill();cx.fillStyle=gr;ell(cx,0,0,rx,3.8);cx.globalAlpha=.4;cx.fill();cx.globalAlpha=1;
 if(kind==='m'){cx.fillStyle='rgba(255,255,255,.18)';ell(cx,-1.2,0,1.4,3.2);cx.fill()}
 cx.fillStyle='rgba(40,28,16,.7)';cx.fillRect(-.4,-3.3,.8,6.6);
 if(hs%3===1){cx.strokeStyle='rgba(30,22,14,.6)';cx.lineWidth=.6;cx.beginPath();cx.moveTo(-2,-3);cx.lineTo(1.6,2.8);cx.stroke()}
 cx.fillStyle='rgba(255,255,255,.15)';ell(cx,-.6,-1.4,1,1.5);cx.fill();
 const sw=tool?Math.sin(ph*1.3)*.9:Math.sin(ph)*1.6;
 cx.lineCap='round';
 if(tool==1||tool==2){cx.strokeStyle='#7a5530';cx.lineWidth=1.1;cx.beginPath();cx.moveTo(1,-2.6);const ex=1+Math.cos(sw-.6)*7,ey=-2.6+Math.sin(sw-.6)*7;cx.lineTo(ex,ey);cx.stroke();cx.fillStyle=tool==1?'#9aa':'#c84';cx.fillRect(ex-1.1,ey-1.1,2.4,2.4);cx.fillStyle=skin;circ(cx,1.4,-2.8,.9);cx.fill();circ(cx,1.4,2.8,.9);cx.fill()}
 else if(tool==3){cx.fillStyle=skin;circ(cx,-1.5,-3,.9);cx.fill();circ(cx,sw*.6+.6,3,.9);cx.fill()}
 else{cx.strokeStyle=c;cx.lineWidth=1.5;cx.beginPath();cx.moveTo(0,-3.3);cx.lineTo(sw*.7+.3,-3.1);cx.moveTo(0,3.3);cx.lineTo(-sw*.7+.3,3.1);cx.stroke();cx.fillStyle=skin;circ(cx,sw*.7+.5,-3.1,.9);cx.fill();circ(cx,-sw*.7+.5,3.1,.9);cx.fill()
  if(kind==='o'){cx.strokeStyle='#6a4a2a';cx.lineWidth=.9;cx.beginPath();cx.moveTo(-sw*.7+.5,3.1);cx.lineTo(-sw*.7+4.5,3.4);cx.stroke()}}
 cx.fillStyle=skin;circ(cx,.4,0,1.95);cx.fill();cx.fillStyle='rgba(120,70,40,.25)';cx.beginPath();cx.arc(.4,0,1.95,-.9,.9);cx.fill();
 cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(-.2,-2.4,.4,.5);cx.fillRect(-.2,1.9,.4,.5);
 if(hat){cx.fillStyle=hat;circ(cx,.2,0,2.3);cx.fill();cx.fillStyle='rgba(255,255,255,.4)';cx.fillRect(-.2,-1.9,.8,3.8);cx.fillStyle=hat;cx.fillRect(1.6,-1.7,1.3,3.4);cx.fillStyle='rgba(0,0,0,.2)';cx.fillRect(1.6,1.3,1.3,.4)}
 else{const hc=kind==='o'?'#d0d0d0':hair;cx.fillStyle=hc;cx.beginPath();cx.arc(.1,0,2,Math.PI*.5,Math.PI*1.5);cx.fill();if(kind==='m'){circ(cx,-1.8,0,1.4);cx.fill();cx.fillStyle='rgba(255,255,255,.2)';circ(cx,-2,-.4,.6);cx.fill()}else if(hs%5===0){cx.fillStyle='rgba(255,255,255,.18)';cx.fillRect(-.6,-1.5,.7,3)}}
 cx.restore()};
window.mkCivs=function(){CIVS=[];const r=RND(.91);const kinds=['a','a','m','a','m','o','k','a','m','a','k','o','a','m','a','k'];
 for(const t of [0,1])for(let i=0;i<16;i++){const kd=kinds[i];CIVS.push({t,s:r(),v:(.006+r()*.008)*(kd==='o'?.55:kd==='k'?1.25:1)*(r()<.5?1:-1),c:['#c0392b','#2e86c1','#f1c40f','#27ae60','#8e44ad','#e67e22','#ecf0f1','#34495e','#e0709a','#16a085'][r()*10|0],h:['#3a2a1a','#1a1a1a','#8a6a3a','#d8c090','#6a2a1a'][r()*5|0]+'|'+kd,o:(r()-.5)*8,ph:r()*9})}};
// cães e passeios extras pela cidade
let DOGS=null;
const oCity=window.drawCity;
window.drawCity=function(t){oCity(t);try{
 if((typeof LOWQ!=='undefined'&&LOWQ)||!CIVP)return;
 if(!DOGS){const r=RND(.77);DOGS=[];for(const tm of [0,1])for(let i=0;i<3;i++)DOGS.push({t:tm,s:r(),v:(.008+r()*.006)*(r()<.5?1:-1),ph:r()*9,c:['#8a5a2a','#2a2a2a','#d8c8a0'][i%3]})}
 const T0=G.t;for(const d of DOGS){const P=CIVP[d.t];if(!P||!P.length)continue;const pop=ECO[d.t]&&ECO[d.t].cap||0;if(pop<10)continue;
  const q=loopPt(P,d.s+T0*d.v),w=Math.sin(T0*3+d.ph)*3.5;const x=q[0]+Math.sin(q[2])*(6+w),y=q[1]-Math.cos(q[2])*(6+w);if(!inV(x,y,16))continue;
  const a=q[2]+(d.v<0?Math.PI:0),leg=Math.sin(T0*16+d.ph)*1.2,tail=Math.sin(T0*14+d.ph)*.7;
  cx.save();cx.translate(x,y);cx.rotate(a);cx.fillStyle='rgba(0,0,0,.28)';ell(cx,.8,1.2,3.4,1.9);cx.fill();
  cx.fillStyle='#1a1a1a';cx.fillRect(1+leg,-1.8,1.6,.8);cx.fillRect(1-leg,1,1.6,.8);cx.fillRect(-2-leg,-1.8,1.6,.8);cx.fillRect(-2+leg,1,1.6,.8);
  cx.fillStyle=d.c;ell(cx,0,0,3,1.6);cx.fill();cx.fillStyle='rgba(255,255,255,.2)';ell(cx,-.4,-.4,1.8,.6);cx.fill();circ(cx,3,0,1.25);cx.fill();cx.fillStyle='#111';circ(cx,4,0,.3);cx.fill();
  cx.strokeStyle=d.c;cx.lineWidth=.8;cx.beginPath();cx.moveTo(-2.6,0);cx.lineTo(-4.4,tail);cx.stroke();cx.restore()}
 }catch(e){}};
// =============== PAINEL DE POPULAÇÃO ===============
function popPanel(){
 let o=document.getElementById('poppan');if(o){o.remove();return}
 if(typeof G==='undefined'||!G||typeof ECO==='undefined')return;
 const E=ECO[my],jobs=G.blds.filter(b=>b.team==my&&B[b.type].job&&b.hp>0&&!(b.bt>0)),casas=G.blds.filter(b=>b.team==my&&b.type=='casa'&&b.hp>0).length;
 const emp=jobs.reduce((s,b)=>s+(b.st||0),0),vagas=jobs.reduce((s,b)=>s+Math.max(0,B[b.type].job-(b.st||0)),0);
 const bar=(v,m,col)=>'<div style="height:7px;background:#ffffff1a;border-radius:4px;overflow:hidden;margin:2px 0 6px"><div style="height:100%;width:'+Math.min(100,m?v/m*100:0)+'%;background:'+col+'"></div></div>';
 const by={};for(const b of jobs){const n=B[b.type].n;(by[n]=by[n]||[0,0]);by[n][0]+=b.st||0;by[n][1]+=B[b.type].job}
 const rows=Object.entries(by).map(([n,v])=>'<tr><td>'+n+'</td><td style="text-align:right">'+v[0]+'/'+v[1]+'</td></tr>').join('')||'<tr><td colspan=2>Nenhum prédio com vagas</td></tr>';
 const tip=E.idle>0&&vagas>0?'Há moradores livres e vagas: o jogo coloca os moradores nas vagas sozinho.':E.idle>=3?'Moradores sobrando: construa fazendas, poços, mercados ou mineradoras para dar emprego.':vagas>0?'Faltam moradores: construa mais casas 🏡.':'Tudo equilibrado.';
 o=document.createElement('div');o.id='poppan';o.style.cssText='position:fixed;inset:0;z-index:100001;background:#000a;display:flex;align-items:center;justify-content:center';
 o.innerHTML='<div style="background:#10202e;border:2px solid #7fd1ff;border-radius:14px;padding:12px 14px;color:#fff;font:600 13px sans-serif;width:min(92vw,360px);max-height:88vh;overflow:auto"><div style="font-size:17px;font-weight:900;margin-bottom:6px">👥 População</div>'
 +'<div>Moradores: <b>'+(E.cap|0)+'</b> · Casas: <b>'+casas+'</b></div>'+bar(E.used,E.cap,'#7fd1ff')
 +'<div>Empregados: <b>'+emp+'</b> · Mineradores: <b>'+(E.mn|0)+'</b> · Livres: <b>'+(E.idle|0)+'</b> · Vagas abertas: <b>'+vagas+'</b></div>'+bar(emp+E.mn,E.cap,'#4cd964')
 +'<table style="width:100%;margin:6px 0;border-collapse:collapse;font-size:12px">'+rows+'</table>'
 +'<div style="background:#ffffff10;border-radius:8px;padding:7px;font-size:12px">💡 '+tip+'</div>'
 +'<button id="poppx" style="margin-top:8px;padding:8px 14px;border-radius:8px;border:0;background:#445;color:#fff;font-weight:800">Fechar</button></div>';
 document.body.appendChild(o);o.onclick=e=>{if(e.target===o)o.remove()};document.getElementById('poppx').onclick=()=>o.remove()}
const bindPop=()=>{const e=document.getElementById('rpop');if(e&&!e._pp){e._pp=1;e.style.cursor='pointer';e.addEventListener('click',popPanel)}};
setInterval(bindPop,1500);
window.popPanel=popPanel;
}catch(e){console.error('ia_pop',e)}})();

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
