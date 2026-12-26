/* RoubaixInTheAir – « À la une » : carte qui apparaît puis se retire toute seule (15 s, pause si on la touche).
   Elle revient 2 fois (3 affichages au plus par appareil, 45 s au moins entre deux). Un appui sur l'annonce en haut de l'accueil
   la rouvre à volonté (30 s). ✕, Découvrir ou Y aller = plus de retour automatique ;
   l'annonce « À LA UNE » reste toujours jusqu'à FIN.
   POUR CHANGER DE SUJET : modifier ID, SUJET, FIN, LIEN, PLAN, ICONE, les textes X et le DESSIN, puis augmenter ?v= dans index.html et le numéro de sw.js.
   Un nouvel ID remet la carte à zéro pour tout le monde ; SUJET sert de nom dans les statistiques (une-SUJET-…).
   Suivi GoatCounter (événements) : une-anmt-vue, -decouvrir, -y-aller, -fermee, -rappel. Essai sans suivi ni mémoire : ?une */
(function(){
const ID='anmt-2026',SUJET='anmt',ICONE='🏭',FIN='2027-01-31',DUREE=15000,MAX=3,PAUSE=45000,q=new URLSearchParams(location.search),essai=q.has('une');
const LIEN='https://archives-nationales-travail.culture.gouv.fr/Decouvrir/Expositions/In-situ/Des-balles-de-coton-aux-boites-d-archives-nouvelle-exposition-permanente?utm_source=roubaixintheair&utm_medium=appli&utm_campaign=a-la-une';
const PLAN='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent("Archives nationales du monde du travail, Rond-point de l'Europe, 59100 Roubaix")+'&travelmode=transit';
const X={
fr:['À la une à Roubaix','Archives nationales du monde du travail','Des balles de coton aux boîtes d’archives','Nouvelle exposition permanente dans l’ancienne filature Motte-Bossut.','Gratuit','Lun. – ven., 9 h – 18 h','Métro Eurotéléport','Découvrir','📍 Y aller en transports','Fermer','Voir l’annonce et l’itinéraire','À LA UNE'],
en:['In the spotlight in Roubaix','French National Archives of the World of Work','Des balles de coton aux boîtes d’archives','“From cotton bales to archive boxes”: new permanent exhibition in the former Motte-Bossut mill.','Free','Mon – Fri, 9 am – 6 pm','Eurotéléport metro','Find out more','📍 By public transport','Close','See details and directions','IN THE SPOTLIGHT'],
nl:['In de kijker in Roubaix','Nationaal Archief van de Wereld van de Arbeid','Des balles de coton aux boîtes d’archives','‘Van katoenbalen tot archiefdozen’: nieuwe permanente tentoonstelling in de oude spinnerij Motte-Bossut.','Gratis','Ma – vr, 9 – 18 uur','Metro Eurotéléport','Ontdekken','📍 Met openbaar vervoer','Sluiten','Meer info en route','IN DE KIJKER'],
de:['Im Rampenlicht in Roubaix','Nationalarchiv der Arbeitswelt','Des balles de coton aux boîtes d’archives','„Von Baumwollballen zu Archivkartons“: neue Dauerausstellung in der ehemaligen Spinnerei Motte-Bossut.','Kostenlos','Mo – Fr, 9 – 18 Uhr','Metro Eurotéléport','Mehr erfahren','📍 Mit Bus und Bahn','Schließen','Infos und Route ansehen','IM RAMPENLICHT'],
es:['En portada en Roubaix','Archivos Nacionales del Mundo del Trabajo','Des balles de coton aux boîtes d’archives','«De las balas de algodón a las cajas de archivo»: nueva exposición permanente en la antigua hilandería Motte-Bossut.','Gratis','Lun. – vie., 9 – 18 h','Metro Eurotéléport','Descubrir','📍 En transporte público','Cerrar','Ver información y ruta','EN PORTADA']};
const jour=new Date().toISOString().slice(0,10);if(!essai&&jour>FIN)return;
const t=()=>X[(document.documentElement.lang||'fr').slice(0,2)]||X.fr;
const suivi=(n,l)=>{if(essai)return;let k=0;const go=()=>{try{if(window.goatcounter&&window.goatcounter.count)return window.goatcounter.count({path:'une-'+SUJET+'-'+n,title:'À la une '+SUJET+' : '+l,event:true})}catch(e){}if(k++<8)setTimeout(go,700)};go()};
let mem={n:0,fini:0};try{const m=JSON.parse(localStorage.getItem('rbx_une')||'null');if(!essai&&m&&m.id===ID)mem=m}catch(e){}
const garde=()=>{if(essai)return;mem.id=ID;try{localStorage.setItem('rbx_une',JSON.stringify(mem))}catch(e){}};
/* dessin original : une usine-château au crépuscule */
const w=(x,y,n,m,dx,dy)=>{let s='';for(let i=0;i<n;i++)for(let j=0;j<m;j++)s+=`<rect x="${x+i*dx}" y="${y+j*dy}" width="4" height="8" rx="2"/>`;return s};
const cr=(x,y,l)=>{let s='';for(let i=0;i<l;i+=8)s+=`<rect x="${x+i}" y="${y-5}" width="5" height="6"/>`;return s};
const gab=(x,b)=>`<path d="M${x} ${b}V78h7v-9h7v-9h7v-9h10v9h7v9h7v9h7V${b}Z"/>`;
const DESSIN=`<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="unC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14244f"/><stop offset=".62" stop-color="#2a52a8"/><stop offset="1" stop-color="#e9b84a"/></linearGradient></defs><rect width="400" height="150" fill="url(#unC)"/><g fill="#fff" opacity=".75"><circle cx="38" cy="26" r="1"/><circle cx="92" cy="14" r="1.2"/><circle cx="150" cy="34" r=".9"/><circle cx="352" cy="20" r="1.2"/><circle cx="318" cy="42" r=".9"/><circle cx="250" cy="16" r="1"/></g><g fill="#8f2a2f"><path d="M305 150l3-128h12l3 128Z"/><rect x="305" y="18" width="18" height="6"/><rect x="96" y="84" width="196" height="66"/>${cr(98,84,192)}<g fill="#a3343a">${gab(150,150)}${gab(222,150)}</g><rect x="66" y="52" width="32" height="98"/>${cr(64,50,34)}<rect x="63" y="50" width="38" height="6"/><rect x="118" y="62" width="26" height="88"/>${cr(116,60,28)}<rect x="115" y="60" width="32" height="5"/></g><path d="M74 150v-24a8 8 0 0116 0v24Z" fill="#14244f"/><g fill="#ffe3a0">${w(76,66,2,4,9,14)}${w(125,74,2,4,9,14)}${w(170,84,3,4,9,15)}${w(242,84,3,4,9,15)}${w(206,96,2,3,8,15)}</g><rect y="146" width="400" height="4" fill="#14244f"/></svg>`;
const css=document.createElement('style');css.textContent=`
.une{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));width:min(420px,calc(100vw - 24px));transform:translate(-50%,130%);opacity:0;transition:transform .55s cubic-bezier(.2,.9,.3,1),opacity .4s;z-index:40;background:#fff;color:var(--ink);border-radius:20px;overflow:hidden;box-shadow:0 14px 44px rgba(12,24,60,.42)}
.une.on{transform:translate(-50%,0);opacity:1}
.une svg{display:block;width:100%;height:128px}.une .tx{padding:13px 16px 15px}
.une .k{position:absolute;left:12px;top:12px;background:var(--gold);color:var(--ink);font:600 12px Inter,sans-serif;padding:5px 11px;border-radius:14px}
.une .o{font:600 13px Inter,sans-serif;color:var(--gold2)}.une h4{font:600 21px/1.22 Gelasio,Georgia,serif;margin:3px 0 6px}
.une p{font-size:14px;line-height:1.42;color:#46527a;margin:0}
.une .f{display:flex;flex-wrap:wrap;gap:6px;margin:11px 0 13px}.une .f span{font:500 12.5px Inter,sans-serif;background:var(--cream);border:1px solid var(--line);border-radius:13px;padding:4px 9px}.une .f span:first-child{background:var(--navy);border-color:var(--navy);color:var(--gold)}
.une .b{display:flex;flex-wrap:wrap;gap:8px}.une .b a{flex:1 1 auto;display:flex;align-items:center;justify-content:center;white-space:nowrap;text-align:center;text-decoration:none;font:600 13.5px Inter,sans-serif;border-radius:22px;padding:11px 10px;background:var(--gold);color:var(--ink)}.une .b a+a{background:#fff;border:1.5px solid var(--navy);color:var(--navy);padding:9.5px 10px}
.une .x{position:absolute;right:8px;top:8px;width:36px;height:36px;border-radius:50%;border:none;background:rgba(20,36,79,.72);color:#fff;font-size:16px;cursor:pointer}
.une .tps{height:3px;background:var(--gold2);transform-origin:left;animation:uneT var(--dur,${DUREE}ms) linear forwards;animation-play-state:paused}.une.on .tps{animation-play-state:running}.une.stop .tps{animation-play-state:paused}
@keyframes uneT{to{transform:scaleX(0)}}
.unel{width:100%;text-align:left;font-family:Inter,sans-serif;cursor:pointer;display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--line);border-left:5px solid var(--gold2);border-radius:14px;margin:12px 0;padding:11px 13px;text-decoration:none;color:var(--ink);font-size:13.5px;line-height:1.38}.unel .une0{display:inline-block;background:var(--gold);color:var(--ink);font:700 11px Inter,sans-serif;letter-spacing:1.1px;border-radius:9px;padding:3px 8px;margin-bottom:4px}.unel .go{display:block;font-weight:600;color:var(--gold2);margin-top:3px}.unel b{display:block;font:600 15.5px/1.25 Gelasio,Georgia,serif}
@media(prefers-reduced-motion:reduce){.une{transition:opacity .2s;transform:translate(-50%,0)}}`;
document.head.appendChild(css);
let rap;const rappel=()=>{const m=document.querySelector('main');if(!m)return;const a=t();if(!rap){rap=document.createElement('button');rap.type='button';rap.className='unel';rap.setAttribute('translate','no');rap.addEventListener('click',()=>{suivi('rappel','annonce touchée');montrer(true)});m.prepend(rap)}rap.innerHTML=`<span style="font-size:22px" aria-hidden="true">${ICONE}</span><span><span class="une0">${a[11]}</span><b>${a[2]}</b>${a[1]} · ${a[4]} · ${a[5]}<span class="go">📍 ${a[10]} ›</span></span>`};
const montrer=main=>{clearTimeout(tour);const v=document.querySelector('.une');if(v)v.remove();const a=t(),d=document.createElement('section');d.className='une';if(main)d.style.setProperty('--dur','30000ms');d.setAttribute('role','status');d.setAttribute('translate','no');
d.innerHTML=`${DESSIN}<span class="k">${a[0]}</span><button class="x" type="button" aria-label="${a[9]}">✕</button><div class="tx"><div class="o">${a[1]}</div><h4>${a[2]}</h4><p>${a[3]}</p><div class="f"><span>${a[4]}</span><span>${a[5]}</span><span>${a[6]}</span></div><div class="b"><a href="${LIEN}" target="_blank" rel="noopener">${a[7]}</a><a href="${PLAN}" target="_blank" rel="noopener">${a[8]}</a></div></div><div class="tps"></div>`;
document.body.appendChild(d);const fin=()=>{d.classList.remove('on');setTimeout(()=>d.remove(),600);prevoir(PAUSE)};
d.querySelector('.x').onclick=()=>{mem.fini=1;garde();suivi('fermee','fermée avec la croix');fin()};
const[bd,by]=d.querySelectorAll('.b a');bd.addEventListener('click',()=>{mem.fini=1;garde();suivi('decouvrir','Découvrir')});by.addEventListener('click',()=>{mem.fini=1;garde();suivi('y-aller','Y aller')});d.querySelector('.tps').addEventListener('animationend',fin);
['pointerenter','touchstart','focusin'].forEach(e=>d.addEventListener(e,()=>d.classList.add('stop'),{passive:true}));['pointerleave','focusout'].forEach(e=>d.addEventListener(e,()=>d.classList.remove('stop')));
requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('on')));
if(!main){mem.n++;garde();suivi('vue','carte affichée')}};
let tour;
/* jamais par-dessus la fenêtre « Mes envies », ni quand l'appli est en arrière-plan */
const prevoir=ms=>{clearTimeout(tour);if(mem.fini||mem.n>=MAX)return;tour=setTimeout(()=>{if(document.querySelector('.ov.on,.une')||document.hidden)prevoir(1500);else montrer()},ms)};
rappel();new MutationObserver(rappel).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
prevoir(1800);
})();
