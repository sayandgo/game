{
const L=["en", "pt", "es-mx", "es-ar", "id"],T={"en": "Say&Go posters: let every child speak English", "pt": "Pôsteres Say&Go: toda criança falando inglês", "es-mx": "Pósteres Say&Go: que todos los niños hablen inglés", "es-ar": "Pósters Say&Go: que todos los chicos hablen inglés", "id": "Poster Say&Go: ajak semua anak berbicara bahasa Inggris"},NAV={"en": "Download poster", "pt": "Baixar pôster", "es-mx": "Descargar póster", "es-ar": "Descargar póster", "id": "Unduh poster"},CTA={"en": "Download", "pt": "Baixar", "es-mx": "Descargar", "es-ar": "Descargar", "id": "Unduh"},WAB={"en": "Write on WhatsApp", "pt": "Escrever no WhatsApp", "id": "Tulis lewat WhatsApp", "es-mx": "Escríbenos por WhatsApp", "es-ar": "Escribinos por WhatsApp"},WAU={"en": "https://wa.me/15053136274?text=Hi%21%20We%E2%80%99d%20like%20a%20free%20Say%26Go%20poster%20for%20our%20place.%0APlace%20%28clinic%2C%20school%2C%20camp%2C%20club...%29%3A%0ACity%20and%20country%3A%0ALanguage%20for%20the%20poster%3A%0AMy%20name%20and%20role%3A%0A", "pt": "https://wa.me/15053136274?text=Ol%C3%A1%21%20Queremos%20um%20p%C3%B4ster%20gr%C3%A1tis%20do%20Say%26Go%20para%20o%20nosso%20espa%C3%A7o.%0AEspa%C3%A7o%20%28cl%C3%ADnica%2C%20escola%2C%20col%C3%B4nia%2C%20clube...%29%3A%0ACidade%20e%20pa%C3%ADs%3A%0AIdioma%20do%20p%C3%B4ster%3A%0AMeu%20nome%20e%20cargo%3A%0A", "es-mx": "https://wa.me/15053136274?text=Hola%2C%20queremos%20un%20p%C3%B3ster%20gratis%20de%20Say%26Go%20para%20nuestro%20espacio.%0AEspacio%20%28cl%C3%ADnica%2C%20escuela%2C%20campamento%2C%20club...%29%3A%0ACiudad%20y%20pa%C3%ADs%3A%0AIdioma%20del%20p%C3%B3ster%3A%0AMi%20nombre%20y%20cargo%3A%0A", "es-ar": "https://wa.me/15053136274?text=Hola%2C%20queremos%20un%20p%C3%B3ster%20gratis%20de%20Say%26Go%20para%20nuestro%20espacio.%0AEspacio%20%28cl%C3%ADnica%2C%20escuela%2C%20campamento%2C%20club...%29%3A%0ACiudad%20y%20pa%C3%ADs%3A%0AIdioma%20del%20p%C3%B3ster%3A%0AMi%20nombre%20y%20cargo%3A%0A", "id": "https://wa.me/15053136274?text=Halo%21%20Kami%20ingin%20poster%20Say%26Go%20gratis%20untuk%20tempat%20kami.%0ATempat%20%28klinik%2C%20sekolah%2C%20kamp%2C%20klub...%29%3A%0AKota%20dan%20negara%3A%0ABahasa%20poster%3A%0ANama%20dan%20jabatan%20saya%3A%0A"},CTA2={"en": "Try the game first", "pt": "Experimente o jogo antes", "es-mx": "Prueba el juego primero", "es-ar": "Probá el juego primero", "id": "Coba gamenya dulu"},TOP={"en": "Back to top", "pt": "Voltar ao topo", "id": "Ke atas", "es-mx": "Volver arriba", "es-ar": "Volver arriba"};let cur='en';
const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
const upd=()=>{const d=document.querySelector('.lang[data-l="'+cur+'"]');if(!d)return;const h=d.querySelector('.hero');
 const past=(h&&h.getBoundingClientRect().bottom<0)||innerWidth<=640;const hide=vis(d.querySelector('.end'));document.body.classList.toggle('atend',vis(d.querySelector('.end')));
 document.body.classList.toggle('mb',past&&!hide)};
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
const bar=document.querySelector('.prog'),tt=document.getElementById('totop');let tk=false;
const sp=()=>{tk=false;const m=document.documentElement.scrollHeight-innerHeight,p=m>0?Math.min(1,scrollY/m):0;if(bar){bar.style.setProperty('--p',p.toFixed(4));bar.style.setProperty('--po',p>.01?1:0)}if(tt)tt.classList.toggle('show',scrollY>innerHeight*1.2)};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(sp)}},{passive:true});sp();
if(tt)tt.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));

const al=h=>h==='es'?'es-mx':h;
const pick=()=>{const h=al(location.hash.slice(1));if(L.includes(h))return h;try{const s=localStorage.getItem('sg-lang');if(L.includes(s))return s}catch(e){}
 for(const x of navigator.languages||[navigator.language||'en']){const s=String(x).toLowerCase(),b=s.slice(0,2)==='es'?(s==='es-ar'?'es-ar':'es-mx'):s.slice(0,2);if(L.includes(b))return b}return 'en'};
const MK=["dl", "spot", "how", "faq"];const sn=document.getElementById('secnav');let mlast=-1;
const menu=l=>{sn.querySelectorAll('a').forEach(a=>{a.href='#m-'+a.dataset.k+'-'+l;a.textContent=a.getAttribute('data-'+l)});mlast=-1};
let mt=false;const mact=()=>{mt=false;const H=Math.max(sn.parentNode.offsetHeight+30,innerHeight*.3);let on=-1;MK.forEach((k,i)=>{const e=document.getElementById('m-'+k+'-'+cur);if(e&&e.getBoundingClientRect().top<=H)on=i});const en=document.getElementById('m-end-'+cur);if(en&&en.getBoundingClientRect().top<=H+80)on=-1;
sn.querySelectorAll('a').forEach((a,i)=>{const w=i===on;a.classList.toggle('on',w);if(w)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
if(on!==mlast){mlast=on;const a=sn.querySelectorAll('a')[on],c=sn.firstChild;if(a&&c&&c.scrollWidth>c.clientWidth)c.scrollTo({left:a.offsetLeft-c.clientWidth/2+a.clientWidth/2,behavior:'smooth'})}};
addEventListener('scroll',()=>{if(!mt){mt=true;requestAnimationFrame(mact)}},{passive:true});
const show=(l,save)=>{document.querySelectorAll('.lang').forEach(d=>d.style.display=d.dataset.l===l?'block':'none');
 document.documentElement.lang={'pt':'pt-BR','es-mx':'es-MX','es-ar':'es-AR'}[l]||l;document.title=T[l];
 document.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set===l));
 const n=document.getElementById('navc');n.textContent=NAV[l];n.href='#m-dl-'+l;
 const m=document.getElementById('mbara');m.textContent=CTA[l];m.href='#m-dl-'+l;const pf=document.getElementById('mplay');if(pf){pf.href='https://sayandgo.app/?ref=clinics-'+l;pf.setAttribute('aria-label',CTA2[l])}cur=l;menu(l);upd();
 if(tt){tt.setAttribute('aria-label',TOP[l]);tt.title=TOP[l]}const wf=document.getElementById('wfab');if(wf){wf.href=WAU[l];wf.setAttribute('aria-label',WAB[l]);document.getElementById('wfabl').textContent=WAB[l];const mw=document.getElementById('mwa');if(mw){mw.href=WAU[l];mw.setAttribute('aria-label',WAB[l])}}
 if(save){try{localStorage.setItem('sg-lang',l)}catch(e){}}};
document.querySelectorAll('[data-set]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.set,true)));
addEventListener('hashchange',()=>{const h=al(location.hash.slice(1));if(L.includes(h))show(h,true)});

const lb=document.getElementById('lb'),lbi=document.getElementById('lbi'),lbx=document.getElementById('lbx');let lbf=null;const CLS={en:'Close',pt:'Fechar',es:'Cerrar',id:'Tutup'};
const lbcv=document.getElementById('lbcv');
const lbo=b=>{const i=b.querySelector('img'),pc=b.querySelector('.pvc');lbf=b;if(pc&&!pc.hidden){lbcv.width=pc.width;lbcv.height=pc.height;lbcv.getContext('2d').drawImage(pc,0,0);lbcv.hidden=false;lbi.hidden=true}else{lbcv.hidden=true;lbi.hidden=false;lbi.src=i.currentSrc||i.src}lbi.alt=i.alt;lb.setAttribute('aria-label',i.alt);lbx.setAttribute('aria-label',CLS[cur]||'Close');lb.hidden=false;document.body.classList.add('lbon');lbx.focus()};
const lbc=()=>{if(lb.hidden)return;lb.hidden=true;document.body.classList.remove('lbon');if(lbf){lbf.focus();lbf=null}};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.zoom');if(b){e.preventDefault();lbo(b);return}if(!lb.hidden&&(e.target===lb||e.target===lbi||e.target===lbcv||e.target.closest('#lbx')))lbc()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')lbc();else if(e.key==='Tab'&&!lb.hidden){e.preventDefault();lbx.focus()}});

const PC=String.fromCharCode(37),pbase={};
const pimg=(t,l)=>{const k=t+l;if(!pbase[k])pbase[k]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='base-'+t+'-'+l+'.jpg'});return pbase[k]};
const pfit=(c,x,mw)=>{while(x.length>1&&c.measureText(x).width>mw)x=x.slice(0,-1);return x};
const pwrap=(c,s,mw)=>{const ls=[];let cur='';for(const w of s.split(' ')){const n=cur?cur+' '+w:w;if(!cur||c.measureText(n).width<=mw)cur=n;else{ls.push(cur);cur=w}}if(cur)ls.push(cur);return ls};
const pbal=(c,s,mw)=>{const w=s.split(' ');if(w.length<2)return null;let best=null,bw=1e9;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),m=Math.max(c.measureText(a).width,c.measureText(b).width);if(m<bw){bw=m;best=[a,b]}}return bw<=mw?best:null};
const pdraw=async(t,l,name,cv,ct)=>{const im=await pimg(t,l),W=im.naturalWidth,H=im.naturalHeight;cv.width=W;cv.height=H;const c=cv.getContext('2d');c.drawImage(im,0,0);
 try{await document.fonts.load('600 40px Fredoka',name+ct)}catch(e){}
 const mw=W*.38,rx=W*.9332,BL=[H*.9363,H*.9555,H*.9746];let nl=0;const top=(ct||name.indexOf('\n')>0)?W*.0225:W*.02519,mid=W*.0225,min=W*.0165,cf=W*.0185,F=s=>'600 '+s+'px Fredoka, sans-serif';
 c.textAlign='right';c.textBaseline='alphabetic';c.beginPath();c.rect(W*.545,H*.8976,W*.455,H*.1024);c.clip();
 if(name){c.fillStyle='#ff7a1a';const raw=name.split('\n').slice(0,2);let ls=raw,fs=top;
  const fits=(arr,s)=>{c.font=F(s);return arr.every(x=>c.measureText(x).width<=mw)};
  if(raw.length===1){if(fits(raw,W*.0205)){for(fs=top;fs>=W*.0205&&!fits(raw,fs);fs-=W*.0012);}else{fs=mid;c.font=F(fs);ls=pwrap(c,raw[0],mw);if(ls.length===2){const bl=pbal(c,raw[0],mw);if(bl)ls=bl}}}
  else{for(fs=top;fs>=min&&!fits(raw,fs);fs-=W*.0012);}
  c.font=F(fs);if(ls.length>2){ls=ls.slice(0,2);ls[1]=ls[1]+'…'}
  ls=ls.map(x=>x.endsWith('…')?pfit(c,x.slice(0,-1),mw-fs)+'…':pfit(c,x,mw));
  ls.forEach((x,i)=>c.fillText(x,rx,BL[i]));nl=ls.length}
 if(ct){c.fillStyle='#1b2140';c.font='600 '+cf+'px Fredoka, sans-serif';c.fillText(pfit(c,ct,mw),rx,BL[nl])}};
const pdfb=(jpg,w,h)=>{const e=new TextEncoder(),parts=[],offs=[];let len=0;const add=b=>{parts.push(b);len+=b.length},s=x=>add(e.encode(x));
 s(PC+'PDF-1.4\n');const obj=(n,b)=>{offs[n]=len;s(n+' 0 obj\n'+b+'\nendobj\n')};
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
 const cs='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';obj(4,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
 offs[5]=len;s('5 0 obj\n<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n');add(jpg);s('\nendstream\nendobj\n');
 const xo=len;let x='xref\n0 6\n0000000000 65535 f \n';for(let i=1;i<6;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
 s(x+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xo+'\n'+PC+PC+'EOF');
 const o=new Uint8Array(len);let p=0;for(const b of parts){o.set(b,p);p+=b.length}return new Blob([o],{type:'application/pdf'})};
const pslug=n=>n.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,30)||'custom';
const pname=()=>{const i=document.getElementById('pn-'+cur);return i?i.value.split('\n').map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean).slice(0,2).join('\n'):''};
const pcont=()=>{const i=document.getElementById('pc-'+cur);return i?i.value.replace(/\s+/g,' ').trim():''};
let ptm=0,pseq=0;
const prefresh=()=>{const d=document.querySelector('.lang[data-l="'+cur+'"]');if(!d)return;const name=pname(),ct=pcont(),sq=++pseq,any=name||ct;
 d.querySelectorAll('.dlc').forEach(async c=>{const cv=c.querySelector('.pvc'),im=c.querySelector('.zoom img'),b=c.querySelector('.b1');
  b.textContent=any?b.dataset.b:b.dataset.a;b.dataset.named=any?'1':'0';
  if(!any){cv.hidden=true;im.hidden=false;return}
  try{await pdraw(c.dataset.t,cur,name,cv,ct)}catch(e){return}
  if(sq===pseq){cv.hidden=false;im.hidden=true}})};
document.addEventListener('input',e=>{if(!e.target.classList||!e.target.classList.contains('pni'))return;
 document.querySelectorAll(e.target.classList.contains('pnc')?'.pnc':'.pni:not(.pnc)').forEach(x=>{if(x!==e.target)x.value=e.target.value});clearTimeout(ptm);ptm=setTimeout(prefresh,160)});
document.querySelectorAll('[data-set]').forEach(b=>b.addEventListener('click',()=>setTimeout(prefresh,0)));
addEventListener('hashchange',()=>setTimeout(prefresh,0));
document.addEventListener('click',async e=>{const a=e.target.closest&&e.target.closest('.dlc .b1');if(!a)return;const name=pname(),ct=pcont();if(!name&&!ct)return;e.preventDefault();
 const t=a.closest('.dlc').dataset.t,cv=document.createElement('canvas');try{await pdraw(t,cur,name,cv,ct)}catch(x){location.href=a.getAttribute('href');return}
 cv.toBlob(async bl=>{const pdf=pdfb(new Uint8Array(await bl.arrayBuffer()),cv.width,cv.height),u=URL.createObjectURL(pdf),d=document.createElement('a');
  d.href=u;d.download='say-and-go-poster-'+(t==='club'?'club':t==='cafe'?'cafe':'waiting-room')+'-'+pslug((name||ct).replace('\n',' '))+'-'+cur+'.pdf';document.body.appendChild(d);d.click();d.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)},'image/jpeg',.92)});
show(pick(),false);
}
(function(){if(location.hostname!=='sayandgo.app')return;
 var U='https://sayandgo.goatcounter.com/count';
 function hit(q){var u=U+'?'+q+'&rnd='+Math.random().toString(36).slice(2);
  try{if(window.fetch){fetch(u,{mode:'no-cors',keepalive:true,credentials:'omit'}).catch(function(){});return;}}catch(e){}
  var i=new Image();i.src=u;}
 hit('p='+encodeURIComponent(location.pathname));
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var h=a.getAttribute('href')||'';
  if(/\.pdf$/.test(h)){var m=h.match(/poster-(waiting-room|club|cafe)-([\w-]+)\.pdf/);if(m)hit('p='+encodeURIComponent('poster-download-'+(a.dataset.named==='1'?'named-':'')+m[1]+'-'+m[2])+'&e=true');}
  else if(h.indexOf('https://sayandgo.app/?ref=posters-')===0)hit('p='+encodeURIComponent('play-from-posters-'+(function(l){l=(l||'en').toLowerCase();return l.indexOf('es-')===0?l:l.slice(0,2)})(document.documentElement.lang))+'&e=true');
  else if(h.indexOf('https://wa.me/')===0||h.indexOf('https://chat.whatsapp.com/')===0)hit('p='+encodeURIComponent('wa-from-posters')+'&e=true');
  else if(h.indexOf('mailto:')===0)hit('p='+encodeURIComponent('mail-from-posters')+'&e=true');},true);
})();
