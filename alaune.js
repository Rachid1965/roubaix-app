/* RoubaixInTheAir – « À la une » : carte qui apparaît puis se retire toute seule (9 s) : 3 fois au plus par appareil, à des jours
   différents, et plus du tout après un appui sur Découvrir, Y aller ou ✕.
   Reste ensuite un rappel discret en haut de l'accueil. Textes en 5 langues.
   Suivi GoatCounter (événements) : une-anmt-vue, -decouvrir, -y-aller, -fermee, -rappel. Essai sans suivi : ?une */
(function(){
const ID='anmt-2026',FIN='2027-01-31',DUREE=9000,MAX=3,q=new URLSearchParams(location.search),essai=q.has('une');
const LIEN='https://archives-nationales-travail.culture.gouv.fr/Decouvrir/Expositions/In-situ/Des-balles-de-coton-aux-boites-d-archives-nouvelle-exposition-permanente?utm_source=roubaixintheair&utm_medium=appli&utm_campaign=a-la-une';
const PLAN='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent("Archives nationales du monde du travail, Rond-point de l'Europe, 59100 Roubaix");
const X={
fr:['À la une à Roubaix','Archives nationales du monde du travail','Des balles de coton aux boîtes d’archives','Nouvelle exposition permanente dans l’ancienne filature Motte-Bossut.','Gratuit','Lun. – ven., 9 h – 18 h','Métro Eurotéléport','Découvrir','Y aller','Fermer'],
en:['In the spotlight in Roubaix','French National Archives of the World of Work','Des balles de coton aux boîtes d’archives','“From cotton bales to archive boxes”: new permanent exhibition in the former Motte-Bossut mill.','Free','Mon – Fri, 9 am – 6 pm','Eurotéléport metro','Find out more','Directions','Close'],
nl:['In de kijker in Roubaix','Nationaal Archief van de Wereld van de Arbeid','Des balles de coton aux boîtes d’archives','‘Van katoenbalen tot archiefdozen’: nieuwe permanente tentoonstelling in de oude spinnerij Motte-Bossut.','Gratis','Ma – vr, 9 – 18 uur','Metro Eurotéléport','Ontdekken','Route','Sluiten'],
de:['Im Rampenlicht in Roubaix','Nationalarchiv der Arbeitswelt','Des balles de coton aux boîtes d’archives','„Von Baumwollballen zu Archivkartons“: neue Dauerausstellung in der ehemaligen Spinnerei Motte-Bossut.','Kostenlos','Mo – Fr, 9 – 18 Uhr','Metro Eurotéléport','Mehr erfahren','Route','Schließen'],
es:['En portada en Roubaix','Archivos Nacionales del Mundo del Trabajo','Des balles de coton aux boîtes d’archives','«De las balas de algodón a las cajas de archivo»: nueva exposición permanente en la antigua hilandería Motte-Bossut.','Gratis','Lun. – vie., 9 – 18 h','Metro Eurotéléport','Descubrir','Cómo llegar','Cerrar']};
const jour=new Date().toISOString().slice(0,10);if(!essai&&jour>FIN)return;
const t=()=>X[(document.documentElement.lang||'fr').slice(0,2)]||X.fr;
const suivi=(n,l)=>{if(essai)return;let k=0;const go=()=>{try{if(window.goatcounter&&window.goatcounter.count)return window.goatcounter.count({path:'une-anmt-'+n,title:'À la une ANMT : '+l,event:true})}catch(e){}if(k++<8)setTimeout(go,700)};go()};
let mem={n:0,j:'',fini:0};try{const m=JSON.parse(localStorage.getItem('rbx_une')||'null');if(m&&m.id===ID)mem=m}catch(e){}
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
.une .b{display:flex;gap:8px}.une .b a{flex:1;text-align:center;text-decoration:none;font:600 14.5px Inter,sans-serif;border-radius:22px;padding:11px 8px;background:var(--gold);color:var(--ink)}.une .b a+a{background:#fff;border:1.5px solid var(--navy);color:var(--navy);padding:9.5px 8px}
.une .x{position:absolute;right:8px;top:8px;width:36px;height:36px;border-radius:50%;border:none;background:rgba(20,36,79,.72);color:#fff;font-size:16px;cursor:pointer}
.une .tps{height:3px;background:var(--gold2);transform-origin:left;animation:uneT ${DUREE}ms linear forwards;animation-play-state:paused}.une.on .tps{animation-play-state:running}.une.stop .tps{animation-play-state:paused}
@keyframes uneT{to{transform:scaleX(0)}}
.unel{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--line);border-left:5px solid var(--gold2);border-radius:14px;margin:12px 0;padding:11px 13px;text-decoration:none;color:var(--ink);font-size:13.5px;line-height:1.38}.unel b{display:block;font:600 15.5px/1.25 Gelasio,Georgia,serif}
@media(prefers-reduced-motion:reduce){.une{transition:opacity .2s;transform:translate(-50%,0)}}`;
document.head.appendChild(css);
let rap;const rappel=()=>{const m=document.querySelector('main');if(!m)return;const a=t();if(!rap){rap=document.createElement('a');rap.className='unel';rap.href=LIEN;rap.target='_blank';rap.rel='noopener';rap.setAttribute('translate','no');rap.addEventListener('click',()=>suivi('rappel','ligne de rappel'));m.prepend(rap)}rap.innerHTML=`<span style="font-size:22px" aria-hidden="true">🏭</span><span><b>${a[2]}</b>${a[1]} · ${a[4]} · ${a[5]}</span>`};
rappel();new MutationObserver(rappel).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
if(!essai&&(mem.fini||mem.n>=MAX||mem.j===jour))return;
const montrer=()=>{const a=t(),d=document.createElement('section');d.className='une';d.setAttribute('role','status');d.setAttribute('translate','no');
d.innerHTML=`${DESSIN}<span class="k">${a[0]}</span><button class="x" type="button" aria-label="${a[9]}">✕</button><div class="tx"><div class="o">${a[1]}</div><h4>${a[2]}</h4><p>${a[3]}</p><div class="f"><span>${a[4]}</span><span>${a[5]}</span><span>${a[6]}</span></div><div class="b"><a href="${LIEN}" target="_blank" rel="noopener">${a[7]}</a><a href="${PLAN}" target="_blank" rel="noopener">${a[8]}</a></div></div><div class="tps"></div>`;
document.body.appendChild(d);const fin=()=>{d.classList.remove('on');setTimeout(()=>d.remove(),600)};
d.querySelector('.x').onclick=()=>{mem.fini=1;garde();suivi('fermee','fermée avec la croix');fin()};
const[bd,by]=d.querySelectorAll('.b a');bd.addEventListener('click',()=>{mem.fini=1;garde();suivi('decouvrir','Découvrir')});by.addEventListener('click',()=>{mem.fini=1;garde();suivi('y-aller','Y aller')});d.querySelector('.tps').addEventListener('animationend',fin);
['pointerenter','touchstart','focusin'].forEach(e=>d.addEventListener(e,()=>d.classList.add('stop'),{passive:true}));['pointerleave','focusout'].forEach(e=>d.addEventListener(e,()=>d.classList.remove('stop')));
requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('on')));
mem.n++;mem.j=jour;garde();suivi('vue','carte affichée')};
/* jamais par-dessus la fenêtre « Mes envies » de la première visite */
const libre=()=>{if(document.querySelector('.ov.on')||document.hidden){setTimeout(libre,700)}else setTimeout(()=>document.querySelector('.ov.on')?libre():montrer(),900)};
setTimeout(libre,900);
})();
