const BASE='';
const $=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const B=[
['hasan-usta','Hasan Usta – Örnek Dürüm Evi','Dürüm',10,23,'#34454f'],
['kar-tanesi','Kar Tanesi Örnek Lokantası','Lokanta',8,21,'#24577a'],
['meydan','Meydan Örnek Fast-Food','Fast-food',11,24,'#a46a12'],
['kose','Köşe Örnek Sokak Lezzetleri','Sokak lezzetleri',16,24,'#5b3f73']
].map(([id,ad,kat,a,k,r],i)=>({id,ad,kat,a,k,r,adres:`DEMO Mahallesi, Örnek Sokak No: ${i+1}, Güngören / İstanbul`}));
const R=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
function house(g,x,y,w,h,col){const t=y-h;
R(g,col,x,t,w,h);for(let j=t+3;j<y;j+=4)for(let i=x+(j%8<4?1:4);i<x+w-2;i+=7)R(g,'#00000026',i,j,4,1);
for(let i=0;i<9;i++){const rx=x-3+i*2,rw=w+6-i*4;R(g,'#4a1a1f',rx,t-i-1,rw,1);R(g,'#fff',rx,t-i-2,rw,1)}
R(g,'#4a1a1f',x+w-9,t-13,5,8);R(g,'#fff',x+w-10,t-15,7,2);R(g,'#ffffff55',x+w-8,t-20,3,3);R(g,'#ffffff33',x+w-6,t-25,4,3);
for(let i=0;i<w;i+=4){R(g,i%8?'#fff':'#d62839',x+i,y-18,Math.min(4,w-i),4);R(g,i%8?'#fff':'#d62839',x+i+1,y-14,2,1)}
const win=(a,b,ww,wh)=>{R(g,'#3b1a12',a-1,b-1,ww+2,wh+2);R(g,'#ffd35a',a,b,ww,wh);R(g,'#fff1b8',a,b,ww,2);R(g,'#3b1a12',a+(ww>>1),b,1,wh);R(g,'#fff',a-2,b+wh+1,ww+4,1)};
win(x+4,t+4,7,6);win(x+w-11,t+4,7,6);win(x+4,y-11,w-18,7);
R(g,'#3b1a12',x+w-11,y-12,8,12);R(g,'#6d3324',x+w-10,y-11,6,11);R(g,'#ffd35a',x+w-6,y-6,1,2)}
function tree(g,x,y){R(g,'#4a2a1a',x-1,y-4,3,4);for(let k=0;k<3;k++)for(let i=0;i<7;i++){const ty=y-22+k*5+i;R(g,i<2?'#fff':'#1f5c46',x-i-k,ty,i*2+1+k*2,1)}}
function lamp(g,x,y){R(g,'#ffd35a22',x-6,y-30,13,13);R(g,'#20151c',x,y-22,1,22);R(g,'#20151c',x-2,y-26,5,1);R(g,'#ffd35a',x-1,y-25,3,3)}
function ground(g,w,y,h){R(g,'#fff',0,y,w,h);for(let i=0;i<w;i+=9){R(g,'#fff',i,y-1,5,1);R(g,'#cfdde6',i+3,y+3,4,1);R(g,'#cfdde6',i,y+7,2,1)}}
const COL=['#c0392b','#2c6e8f','#c98a1b','#7a4f8f','#2f7a5a'];
function scene(){const S=innerWidth<600?3:4,W=Math.ceil(innerWidth/S),H=84,[c,g]=canvas(W,H),y=H-10;
if(DAY){R(g,'#8fc7e3',0,0,W,H);for(let x=20;x<W;x+=70){R(g,'#fff',x,14,22,5);R(g,'#fff',x+5,10,11,4)}}else for(let i=0;i<W/4;i++)R(g,i%3?'#ffffff88':'#ffe9a8',(i*47)%W,(i*29)%36,1,1);
for(let j=-6;j<=6;j++){const d=Math.round(Math.sqrt(36-j*j));R(g,DAY?'#ffd35a':'#fff4c9',W-22-d,14+j,d*2,1)}
for(let x=0,i=0;x<W;x+=30,i++){const h=18+(i*13)%20;R(g,'#2a0f2866',x,y-h,26,h);R(g,'#ffffff55',x,y-h,26,2)}
for(let x=6,i=0;x<W;x+=58,i++){house(g,x,y,34,30+(i%3)*5,B[i%4].r);i%2?lamp(g,x+46,y):tree(g,x+47,y)}
ground(g,W,y,10);
SC={c,W,S,y};return`<canvas id="sc" class="px" width="${W}" height="${H}" style="height:${H*S}px;object-fit:cover;object-position:left;cursor:pointer" role="img" aria-label="Karlı sokak. Bir eve dokununca örnek güven karnesi açılır"></canvas>`}
let SC,raf;
let DAY=(h=>h>=7&&h<18)(+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:'Europe/Istanbul'}).format(new Date()));
function gunGece(){DAY=!DAY;$('#sc').outerHTML=scene();anim()}
function anim(){cancelAnimationFrame(raf);const el=$('#sc');if(!el)return;el.closest('.hero').classList.toggle('day',DAY);const g=el.getContext('2d'),{c,W,S,y}=SC,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const draw=t=>{if(!el.isConnected)return;g.clearRect(0,0,W,84);g.drawImage(c,0,0);
for(let x=6,i=0;x<W;x+=58,i++){for(let k=0;k<3;k++){const q=(t/900+k/3+i*.2)%1;R(g,`rgba(255,255,255,${.5-q*.5})`,x+26+Math.round(q*8),y-48-(i%3)*5-Math.round(q*16),3+k%2,3)}if(Math.floor(t/1400+i*3)%5==0)R(g,'#fff1b8',x+4,y-26-(i%3)*5,7,6)}
const v=Math.round((t/45)%(W+80))-40;R(g,'#fff',v,y-4,22,11);R(g,'#d62839',v,y+1,22,2);R(g,'#d62839',v+22,y-1,9,8);R(g,'#bfe3f5',v+25,y,5,3);R(g,'#ffd35a',v+30,y+4,2,2);for(const w of[3,23]){R(g,'#20151c',v+w,y+6,5,4);R(g,'#999',v+w+2,y+7,1,2)}
for(let i=0;i<W/3;i++)R(g,'#fff',Math.round((i*53+Math.sin(t/900+i)*4+W)%W),Math.round((i*31+t/(40+i%5*12))%84),1,1);
if(!still)raf=requestAnimationFrame(draw)};draw(0);
el.onclick=e=>{const x=e.offsetX/S,i=Math.floor((x-3)/58);if(i>=0&&x-3-i*58<=40)location.hash='karne-'+B[i%4].id}}
function shop(col,l){const[c,g]=canvas(96,58);R(g,'#2b1a3f',0,0,96,58);R(g,'#4a1a40',0,26,96,32);
for(let i=0;i<24;i++)R(g,'#fff',(i*37)%96,(i*17)%40,1,1);
tree(g,13,52);house(g,28,52,42,28,col);lamp(g,83,52);ground(g,96,52,6);
return`<img class="px" alt="${l} temsili piksel görseli" src="${c.toDataURL()}">`}
const acik=b=>{const h=+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:'Europe/Istanbul'}).format(new Date());return h>=b.a&&h<b.k};
const demo='<span class="tag">DEMO</span>';
const kart=b=>`<article class="card">${shop(b.r,b.ad)}<h3>${b.ad}</h3><p>${demo} ${b.kat}<br><span class="mute">${b.adres}</span><br><b>${acik(b)?'● Açık':'○ Kapalı'}</b> (${b.a}:00–${b.k}:00)</p><a class="btn" href="#karne-${b.id}">Güven Karnesi</a></article>`;
const adim=`<ol class="steps grid">${[['Esnaf sisteme katılır','Başvuru formuyla işletme bilgileri paylaşılır.'],['Toplu sipariş oluşturulur','Diğer işletmelerle ihtiyaçlar tek listede birleşir.'],['Teklifler alınır','Tedarikçilerin fiyat ve teslim süreleri karşılaştırılır.'],['Ayrı ayrı teslimat','Her işletme kendi ürününü kendi kapısında alır.']].map(([t,p])=>`<li class="card"><br><h3>${t}</h3>${p}</li>`).join('')}</ol>`;
const cards=a=>`<div class="grid">${a.map(([t,p])=>`<div class="card"><h3>${t}</h3>${p}</div>`).join('')}</div>`;
const wrap=h=>`<div class="w">${h}</div>`;

const stats=()=>{const k=Object.keys(U),top=a=>a.reduce((x,y)=>x+y,0),av=k.reduce((t,u)=>t+(U[u][1]-Math.min(...U[u][2]))*top(S.q[u]),0);return`<div class="grid st">${[[B.length,'örnek işletme'],[top(S.q['Ayçiçek yağı'])+' L','ortak yağ siparişi'],[av.toLocaleString('tr-TR')+' TL','tahmini avantaj']].map(([v,t])=>`<div class="card"><b>${v}</b>${t} ${demo}</div>`).join('')}</div>`};
const sss=()=>`<h2>Sık sorulanlar</h2>${[['Güven Karnesi resmî belge mi?','Hayır. Resmî hijyen denetimi veya sertifikası değildir.'],['Siparişim tek adrese mi gelir?','Hayır. Model, her işletmeye ayrı teslimat üzerine kuruludur.'],['Başvurum size ulaşır mı?','Demo sürümde ulaşmaz. Bilgi yalnızca kendi tarayıcınızda kalır.']].map(([q,a])=>`<details class="card"><summary>${q}</summary><p>${a}</p></details>`).join('')}`;
const tam=n=>Math.round(n).toLocaleString('tr-TR')+' TL';
function kom(){const c=+$('#ciro').value||0,a=+$('#r1').value,b=+$('#r2').value,m=r=>c*r/100*1.2;
$('#ks').innerHTML=`<div class="grid st"><div class="card"><b>${tam(m(a))}</b>Göz Hakkı modeli: %${a} + KDV</div><div class="card"><b>${tam(m(b))}</b>Yüksek komisyon: %${b} + KDV</div><div class="card"><b>${tam(m(b)-m(a))}</b>Aylık fark (yılda ${tam((m(b)-m(a))*12)})</div></div>`}
const YER=[[2,1],[5,3],[1,5],[6,6]],yol=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
function tur(sira,h){let t=0,bek=0,yer=[0,0],adim=[];for(const i of sira){const v=t+yol(yer,YER[i]),al=Math.max(v,h[i]);bek+=al-v;t=al;yer=YER[i];adim.push([i,v,al])}return{t,bek,adim}}
const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));
function rota(){const h=B.map((_,i)=>Math.max(0,+$('#h'+i).value||0)),duz=tur([0,1,2,3],h),iyi=perm([0,1,2,3]).map(p=>tur(p,h)).sort((x,y)=>x.t-y.t||x.bek-y.bek)[0];
$('#rs').innerHTML=`<div class="grid st"><div class="card"><b>${iyi.t} dk</b>Akıllı rota (${iyi.bek} dk bekleme)</div><div class="card"><b>${duz.t} dk</b>Liste sırasıyla (${duz.bek} dk bekleme)</div></div><h3>Önerilen sıra</h3><ul class="tl">${iyi.adim.map(([i,v,al])=>`<li><b>${al}. dakika</b> ${B[i].ad} (varış ${v}. dk)</li>`).join('')}</ul>`}
const G=`Abdurrahman Nafiz Gürman:Cadde Büfe
Akıncılar:Dürüm Konaği;Büfe & Fast Food Obur
Gençosman:PiLAVCI DAYIM;Mercan Büfe Cafe & Döner Salonu;Meşhur İstanbul Pilavcısı VE DÖNER
Güneştepe:Güngören Pilavcısı;Hey Saran Cafe Restaurant;Şen Büfe
Güven:Kasaptan Burger Güngören;Kısmet Büfe;Tostçu Ömer;Pilavcı Dünyası;Bu Tantuni;Vitamin Büfe
Haznedar:Kısmet Büfe;Biberoğlu büfe;PİŞİYO !;Flow Glow Waffle Haznedar;meydan bahçe büfe
Mareşal Çakmak:AGA BURGER Güngören;Kardeş Payi;Hey Döner Güngören;Burger Yiyelim;istanbul tost dünyası ihsan;Marka Fast Food & Cafe;Aydeniz Cafe & Fast - Food;Dede büfe
Mareşal Fevzi Çakmak:Reis Döner
Mehmet Nesih Özmen:Döner Bank Merter (Gündüz & Gece Dönercisi);KONAK BÜFE MERTER;Emek Büfe;İnci Büfe
Merkez:Şen büfe;Naava Döner Güngören;Hizmet Kardeşler Lahmacun Fırınlı Kasap;Köyiçi Pilavcısı;Pilavcı Vedat;Kebapçı Çetin Usta - Güngören Şubesi;Bağdat Ocakbaşı Cezayir'in Yeri Güngören Şube;LEZZET LOKANTASI & PİDE;CADDE DÖNER MERKEZ GÜNGÖREN;Vefa Döner
Sanayi:Şen Büfe;Sönmez Büfe;EGE TOSTÇUSU;Barış Tantuni;Dostlar Kahvaltı ve Fast Food;Sancak Büfe Fast Food & Cafe;odlbfe;ATIK BÜFE`.split('\n').flatMap(l=>{const[m,a]=l.split(':');return a.split(';').map(ad=>({m,ad}))});
const MENU={pilav:['Pilav','Tavuklu pilav:110;Nohutlu pilav:90;Etli pilav:170;Ayran:25'],
doner:['Döner','Tavuk döner dürüm:120;Et döner dürüm:220;Pilav üstü döner:200;Ayran:25'],
burger:['Burger','Klasik burger:190;Cheeseburger:215;Patates kızartması:80;Kola:50'],
tost:['Tost','Kaşarlı tost:80;Karışık tost:110;Sucuklu tost:120;Çay:20'],
tantuni:['Tantuni','Tavuk tantuni dürüm:120;Et tantuni dürüm:180;Yoğurtlu tantuni:220;Şalgam:35'],
kebap:['Kebap','Adana dürüm:200;Urfa porsiyon:320;Tavuk şiş:250;Ayran:30'],
pide:['Lahmacun ve pide','Lahmacun:80;Kıymalı pide:190;Kaşarlı pide:180;Ayran:30'],
waffle:['Waffle','Meyveli waffle:180;Çikolatalı waffle:160;Limonata:60'],
lokanta:['Lokanta','Mercimek çorbası:70;Kuru fasulye:120;Pilav:70;Izgara köfte:240'],
bufe:['Büfe ve fast food','Karışık tost:110;Sosisli sandviç:90;Hamburger:150;Taze portakal suyu:80;Ayran:25']};
const tur_=a=>{const t=a.toLocaleLowerCase('tr');return[['pilav','pilav'],['tantuni','tantuni'],['burger','burger'],['waffle','waffle'],['tost','tost'],['lahmacun','pide'],['pide','pide'],['kebap','kebap'],['ocakbaşı','kebap'],['döner','doner'],['dürüm','doner'],['restaurant','lokanta'],['lokanta','lokanta']].find(x=>t.includes(x[0]))?.[1]||'bufe'};
G.forEach(r=>r.t=tur_(r.ad));
const urun=(i,j)=>{const[n,f]=MENU[G[i].t][1].split(';')[j].split(':');return[n,+f]};
let C=load('sepet',{}),K=load('kasif',{d:[],hak:false});
const kasifKart=()=>`<div class="card"><h3>Mahalle Kaşifi</h3><p>5 farklı dükkândan alışveriş yapın, sonraki siparişinizde ücretsiz kurye (25 TL bizden) ya da yan dükkândan küçük bir tatlı ikramı kazanın. <span class="tag">DEMO</span></p><progress max="5" value="${K.hak?5:K.d.length}" aria-label="Kaşif ilerlemesi"></progress><p><b>${K.hak?'Ödülünüz hazır. Sıradaki siparişte sepetten seçin.':`${K.d.length} / 5 dükkân`}</b></p></div>`;
const sayi=()=>Object.values(C).reduce((a,b)=>a+b,0);
function say(){$('#fab').textContent=`Sepet (${sayi()})`;$('#fab').hidden=!sayi()||location.hash==='#sepet'}
function ekle(k,n){C[k]=(C[k]||0)+n;if(C[k]<1)delete C[k];save('sepet',C);say()}
const uyari='<div class="note">Bu listedeki işletmeler Göz Hakkı üyesi değildir ve listede yer almaları ortaklık anlamına gelmez. <b>Menü ve fiyatlar örnektir</b>, işletmenin gerçek menüsü değildir. Sipariş iletilmez, ödeme alınmaz.</div>';
const rk=i=>`<article class="card">${shop(['#c0392b','#2c6e8f','#c98a1b','#7a4f8f','#2f7a5a'][i%5],esc(G[i].ad))}<h3>${esc(G[i].ad)}</h3><p>${G[i].m} Mahallesi<br>${MENU[G[i].t][0]}</p><a class="btn" href="#r-${i}">Menüyü gör</a></article>`;
const menuS=i=>{const r=G[i];return wrap(`<h2>${esc(r.ad)}</h2><p>${r.m} Mahallesi, Güngören</p>${uyari}<p class="mute">Güven Karnesi henüz oluşturulmadı.</p><div class="grid">${MENU[r.t][1].split(';').map((_,j)=>{const[n,f]=urun(i,j);return`<div class="card"><h3>${n}</h3><p>${f} TL <span class="tag">Örnek fiyat</span></p><button data-k="${i}|${j}">Sepete ekle</button></div>`}).join('')}</div><p class="row"><a class="btn" href="#sepet">Sepete git</a><a class="btn alt" href="#isletmeler">Tüm işletmeler</a></p>`)};
function sepet(){const g={};let top=0;for(const k in C){const[i,j]=k.split('|');(g[i]??=[]).push([k,...urun(+i,+j),C[k]])}
const h=Object.entries(g).map(([i,l])=>{let ara=0;const sat=l.map(([k,n,f,a])=>{ara+=f*a;return`<div class="row sl"><span>${n}<br><b>${tam(f*a)}</b></span><button class="alt" data-s="${k}" data-n="-1" aria-label="${n} azalt">−</button><b>${a}</b><button class="alt" data-s="${k}" data-n="1" aria-label="${n} artır">+</button></div>`}).join('');top+=ara;return`<div class="card"><h3>${esc(G[i].ad)}</h3>${sat}<p>Ara toplam: <b>${tam(ara)}</b></p></div>`}).join('');
app.innerHTML=wrap(`<h2>Sepetim</h2>${uyari}${kasifKart()}${h?`<div class="grid">${h}</div><div class="card"><p>Ürünler: ${tam(top)}<br>Demo kurye ücreti: <b id="kur">${K.hak?0:25} TL</b></p>${K.hak?`<label>Ödülünüz<select id="odul"><option value="kurye">Ücretsiz kurye</option><option value="tatli">Yan dükkândan tatlı ikramı (0 TL)</option></select></label>`:''}<h2 id="gt">Toplam: ${tam(top+(K.hak?0:25))}</h2></div><p>${Object.keys(g).length} farklı işletme, örnek fiyatlarla.</p><div class="row"><button id="bitir">Demo siparişi tamamla</button><a class="btn alt" href="#isletmeler">Alışverişe devam et</a></div>`:'<p>Sepetiniz boş.</p><a class="btn" href="#isletmeler">İşletmelere göz at</a>'}`);
app.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{ekle(x.dataset.s,+x.dataset.n);sepet()});
const o=$('#odul');if(o)o.onchange=()=>{const k=o.value==='kurye'?0:25;$('#kur').textContent=k+' TL';$('#gt').textContent='Toplam: '+tam(top+k)};
const b=$('#bitir');if(b)b.onclick=()=>{if(K.hak)K={d:[],hak:false};K.d=[...new Set([...K.d,...Object.keys(C).map(k=>k.split('|')[0])])];K.hak=K.d.length>=5;save('kasif',K);C={};save('sepet',C);say();app.innerHTML=wrap(`<h2>Demo sipariş tamamlandı</h2><p>Hiçbir işletmeye sipariş iletilmedi ve ödeme alınmadı.</p>${kasifKart()}<a class="btn" href="#isletmeler">İşletmelere dön</a>`)}}
const P={
komisyon:()=>wrap(`<h2>Komisyon kıyaslaması</h2><div class="note">Oranlar proje varsayımıdır, belirli bir platformun doğrulanmış tarifesi değildir. KDV iki tarafta da %20 kabul edildi.</div><div class="card"><label>Aylık paket satış cirosu (TL)<input id="ciro" type="number" min="0" value="100000"></label><label>Göz Hakkı oranı<select id="r1">${[12,13,14,15].map(x=>`<option value="${x}">%${x}</option>`).join('')}</select></label><label>Yüksek komisyon oranı<select id="r2">${[32,33,34].map(x=>`<option value="${x}">%${x}</option>`).join('')}</select></label></div><div id="ks"></div>`),
rota:()=>wrap(`<h2>Akıllı rota simülatörü</h2><div class="note">Konumlar ve yol süreleri DEMO’dur, gerçek harita veya trafik kullanılmaz. Kurye başlangıç noktasından çıkıp dört siparişi toplar.</div><div class="card">${B.map((b,i)=>`<label>${b.ad}: hazırlanma (dk)<input id="h${i}" type="number" min="0" max="90" value="${[25,8,15,5][i]}"></label>`).join('')}</div><div id="rs"></div>`),
ana:()=>`<section class="hero"><div class="w"><h1>Mahalle Esnafı Birlikte Daha Güçlü!</h1><p>Güngören'in yerel işletmelerini dayanışma, ekonomik avantaj ve şeffaflıkla geleceğe taşıyoruz.</p><div class="row"><a class="btn" href="#isletmeler">İşletmeleri Keşfet</a><a class="btn alt" href="#iletisim">Sisteme Katıl</a><a class="btn alt" href="#karne-hasan-usta">Güven Karnesini İncele</a><button class="alt" id="gg">Gündüz / Gece</button></div></div>${scene()}</section>`+wrap(`<p class="mute">Manzaradaki bir eve dokunun, örnek güven karnesi açılsın.</p>${stats()}${kasifKart()}<h2>Neden bu ağ?</h2><p>Güngören'deki fast-food, dürümcü, lokanta ve sokak lezzeti işletmeleri tek başına pazarlık etmek zorunda kalmasın, müşterileri de neyin nereden geldiğini görebilsin.</p><h2>Avantajlar</h2>${cards([['Daha düşük maliyet','Toplu alımla yağ ve gıda malzemesinde daha iyi fiyat hedeflenir.'],['Müşteri güveni','QR Güven Karnesi tedarik ve yağ kayıtlarını görünür kılar.'],['Dijital görünürlük','Mahalle işletmeleri adres ve çalışma durumuyla listelenir.']])}<h2>Sistem nasıl işler?</h2>${adim}<a class="btn" href="#dayanisma">Toplu siparişe göz at</a>${sss()}`),
sepet:()=>'',
isletmeler:()=>wrap(`<h2>Güngören büfe ve fast food listesi</h2>${uyari}<label>İşletme ara<input id="ara" type="search" placeholder="Örneğin: tost"></label><label>Mahalle<select id="mah"><option value="">Tümü</option>${[...new Set(G.map(r=>r.m))].map(m=>`<option>${m}</option>`).join('')}</select></label><p id="kac" role="status"></p><div class="grid" id="list"></div><h2>Örnek Güven Karnesi dükkânları</h2><div class="note">Bu dört dükkân gerçek değildir, DEMO verisidir.</div><div class="grid">${B.map(kart).join('')}</div>`),
nasil:()=>wrap(`<h2>Nasıl çalışır?</h2>${adim}<div class="row"><a class="btn" href="#iletisim">Sisteme Katıl</a><a class="btn alt" href="#dayanisma">Toplu Siparişi Dene</a></div>`),
hakkinda:()=>wrap(`<h2>Proje hakkında</h2><p>Bu proje, Güngören'deki küçük işletmelerin ekonomik gücünü artırmayı, yerel dayanışmayı geliştirmeyi ve müşteri güvenini desteklemeyi hedefler.</p>${cards([['Ekonomik güç','Ortak alım ile küçük işletmelerin pazarlık gücü artar.'],['Yerel dayanışma','Komşu esnaf aynı siparişte buluşur.'],['Müşteri güveni','Kayıtlar açıkça paylaşılır. Bu, resmî denetimin yerine geçmez.']])}<p><a class="btn" href="#iletisim">Başvuru bırak</a></p>`),
iletisim:()=>wrap(`<h2>Projeye katılın</h2><div class="note">Demo sürümde veri tabanı yoktur. Başvurunuz hiçbir yere gönderilmez, yalnızca bu cihazın tarayıcısında saklanır. Gerçek kişisel bilgi girmeyin.</div><form class="card" id="f">${[['isletme','İşletme adı'],['yetkili','Yetkili adı'],['tel','Telefon'],['adres','İşletme adresi']].map(([n,t])=>`<label>${t}<input name="${n}" ${n=='tel'?'type="tel" pattern="[0-9 +()]{10,}" title="En az 10 haneli telefon"':''} required></label>`).join('')}<label>İşletme türü<select name="tur" required><option value="">Seçin</option><option>Dürümcü</option><option>Fast-food</option><option>Lokanta</option><option>Sokak lezzetleri</option><option>Diğer</option></select></label><label>Mesaj<textarea name="mesaj" rows="4"></textarea></label><button>Demo başvurusunu kaydet</button><p id="ok" role="status"></p></form>`),
dayanisma:()=>wrap(`<h2>Esnaf dayanışma sistemi</h2><div class="note">Fiyatlar, tedarikçiler ve siparişler DEMO verisidir. Gerçek sipariş verilmez.</div><form class="card" id="o"><label>Ürün<select id="urun">${Object.keys(U).map(u=>`<option>${u}</option>`).join('')}</select></label><label>İşletme<select id="isl">${B.map(b=>`<option>${b.ad}</option>`).join('')}</select></label><label>Miktar<input id="mik" type="number" min="1" max="1000" value="20" required></label><button>Siparişe ekle</button></form><div id="os"></div>`)
};
// birim, tekil alış fiyatı, tedarikçi teklifleri (TL)
const U={'Ayçiçek yağı':['litre',95,[86,83,88]],'Un':['kg',32,[29,28,27]],'Domates salçası':['kg',90,[82,84,79]]};
const T=[['DEMO Tedarik A','2 gün'],['DEMO Tedarik B','3 gün'],['DEMO Tedarik C','5 gün']];
const D=['Sipariş toplanıyor','Teklif alındı','Hazırlanıyor','Ayrı ayrı teslim edildi'];
let S=load('siparis',{q:{'Ayçiçek yağı':[60,40,30,0],'Un':[50,100,25,0],'Domates salçası':[10,30,8,5]},d:{}});
function os(){const u=$('#urun').value,[br,tek,f]=U[u],q=S.q[u],top=q.reduce((a,b)=>a+b,0),min=Math.min(...f),d=S.d[u]||0,tl=n=>n.toLocaleString('tr-TR')+' TL';
$('#os').innerHTML=`<h3>İşletmelerin miktarları ${demo}</h3><div class="scroll"><table><tr><th>İşletme</th><th>Miktar (${br})</th></tr>${B.map((b,i)=>`<tr><td>${b.ad}</td><td>${q[i]}</td></tr>`).join('')}<tr><th>Toplam</th><th>${top}</th></tr></table></div><p>Sipariş hedefi: <b>${top} / ${H[u]} ${br}</b></p><progress max="${H[u]}" value="${top}" aria-label="Sipariş hedefi"></progress><h3>Teklif karşılaştırma</h3><div class="scroll"><table><tr><th>Tedarikçi</th><th>Birim fiyat</th><th>Toplam</th><th>Teslim</th></tr>${T.map(([n,s],i)=>`<tr><td>${n}${f[i]==min?' <span class="tag">En düşük</span>':''}</td><td>${tl(f[i])}</td><td>${tl(f[i]*top)}</td><td>${s}</td></tr>`).join('')}</table></div><div class="note"><b>Tahmini avantaj: ${tl((tek-min)*top)}</b><br>Tekil alış varsayımı ${tl(tek)} / ${br}. Nakliye ve vergi farkları hesaba katılmadı.</div><div class="card"><label>Sizin aylık kullanımınız (${br})<input id="ay" type="number" min="0" inputmode="numeric"></label><p id="son" role="status">Miktarı yazın, tahmini avantajınızı görün.</p></div><h3>Sipariş durumu</h3><div class="track">${D.map((x,i)=>`<span class="${i<=d?'on':''}">${x}</span>`).join('')}</div><button class="alt" id="ilr">${d<3?'Sonraki aşamayı göster (demo)':'Baştan başlat'}</button>`;
$('#ilr').onclick=()=>{S.d[u]=(d+1)%4;save('siparis',S);os()};
$('#ay').oninput=e=>{const a=Math.max(0,+e.target.value)*(tek-min);$('#son').textContent=`Tahmini demo avantajı: ayda ${tl(a)}, yılda ${tl(a*12)}.`}}
const H={'Ayçiçek yağı':200,'Un':250,'Domates salçası':80};
function belge(t,tarih,ad){$('#dc').innerHTML=`<h3>${t}</h3><p class="note"><b>DEMO BELGE. Geçerliliği yoktur.</b></p><p>İşletme: ${ad}<br>Tarih: ${tarih}<br>Belge no: DEMO-000<br>Gerçek belge yüklenmemiştir.</p>`;dlg.showModal()}
function karne(b){const link=(BASE||location.href.split('#')[0])+'#karne-'+b.id;
const R=[['Yağ tedarik faturası','05.12.2026'],['Tedarikçi teslim fişi','05.12.2026'],['Yağ değişim kaydı','22.12.2026'],['Yağ değişim kaydı','18.12.2026'],['Atık yağ teslim tutanağı','23.12.2026']];
app.innerHTML=wrap(`<h2>QR Güven Karnesi</h2><h3>${b.ad} ${demo}</h3><div class="note"><b>Bu sayfa resmî hijyen denetimi veya sertifikası değildir.</b> Tüm kayıtlar DEMO amaçlı uydurulmuş örneklerdir.</div><div class="grid">${[['Yağ tedarikçisi','DEMO Tedarik A'],['Yağın alındığı tarih','05.12.2026'],['Son yağ değişimi','22.12.2026'],['Kullanılmış yağın teslim yeri','DEMO Atık Yağ Toplama Noktası'],['Son kayıt güncellemesi','23.12.2026']].map(([k,v])=>`<div class="card"><span class="mute">${k}</span><h3>${v}</h3>${demo}</div>`).join('')}</div>${[['Tedarik belgeleri',[0,1]],['Yağ değişim ve teslim kayıtları',[2,3,4]]].map(([h,ix])=>`<h2>${h}</h2><div class="scroll"><table><tr><th>Kayıt</th><th>Tarih</th><th>Belge</th></tr>${ix.map(i=>`<tr><td>${R[i][0]} ${demo}</td><td>${R[i][1]}</td><td><button class="alt" data-i="${i}">Görüntüle</button></td></tr>`).join('')}</table></div>`).join('')}<h2>Zaman çizelgesi</h2><ul class="tl">${[['05.12.2026','Yağ teslim alındı'],['18.12.2026','Yağ değiştirildi'],['22.12.2026','Yağ değiştirildi'],['23.12.2026','Atık yağ teslim edildi']].map(([t,x])=>`<li><b>${t}</b> ${x} ${demo}</li>`).join('')}</ul><h2>Bu işletmenin QR kodu</h2><div id="qr"></div><p>Bağlantı: <span style="word-break:break-all">${esc(link)}</span></p><div class="row"><button id="cp">Bağlantıyı kopyala</button><a class="btn alt" href="#isletmeler">İşletmelere dön</a></div>`);
if(window.QRCode)new QRCode($('#qr'),{text:link,width:160,height:160});else $('#qr').textContent='QR kod yüklenemedi.';
app.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>belge(...R[x.dataset.i],b.ad));
$('#cp').onclick=e=>{const t=e.target,no=()=>t.textContent='Kopyalanamadı, bağlantıyı elle seçin';navigator.clipboard?navigator.clipboard.writeText(link).then(()=>t.textContent='Kopyalandı',no):no()}}
const M=[['ana','Ana Sayfa'],['isletmeler','İşletmeler'],['karne-hasan-usta','Güven Karnesi'],['dayanisma','Dayanışma'],['nasil','Nasıl Çalışır?'],['hakkinda','Hakkında'],['komisyon','Komisyon'],['rota','Akıllı Rota'],['iletisim','İletişim'],['sepet','Sepet']];
function go(){let h=location.hash.slice(1),b=B.find(x=>'karne-'+x.id===h);const n=h.match(/^r-(\d+)$/),r=n&&G[n[1]];if(!b&&!r&&!P[h])h='ana';
$('#nav').innerHTML=M.map(([k,t])=>`<a href="#${k}" ${k===h?'aria-current="page"':''}>${t}</a>`).join('');$('#nav').className='';$('#mb').setAttribute('aria-expanded',false);dlg.close();
document.title=(b?b.ad+' Güven Karnesi':r?r.ad+' Menü':M.find(m=>m[0]===h)[1])+' | Göz Hakkı';
if(b)karne(b);else app.innerHTML=r?menuS(+n[1]):P[h]();
if(h==='isletmeler'){const f=()=>{const q=$('#ara').value.toLocaleLowerCase('tr'),m=$('#mah').value,l=G.map((r,i)=>i).filter(i=>(!m||G[i].m===m)&&(G[i].ad+' '+MENU[G[i].t][0]).toLocaleLowerCase('tr').includes(q));$('#kac').textContent=l.length+' işletme';$('#list').innerHTML=l.map(rk).join('')||'<p>Eşleşen işletme yok.</p>'};$('#ara').oninput=$('#mah').onchange=f;f()}
if(h==='sepet')sepet();
if(r){app.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{ekle(x.dataset.k,1);x.textContent=`Eklendi (${C[x.dataset.k]})`})}
say();
anim();
if(h==='komisyon'){kom();['ciro','r1','r2'].forEach(k=>$('#'+k).oninput=kom)}
if(h==='rota'){rota();B.forEach((_,i)=>$('#h'+i).oninput=rota)}
if(h==='dayanisma'){os();$('#urun').onchange=os;$('#o').onsubmit=e=>{e.preventDefault();S.q[$('#urun').value][$('#isl').selectedIndex]+=Math.round(+$('#mik').value);save('siparis',S);os()}}
if(h==='iletisim')$('#f').onsubmit=e=>{e.preventDefault();save('basvuru',Object.fromEntries(new FormData(e.target)));e.target.reset();$('#ok').textContent='Demo başvurusu alındı. Hiçbir yere gönderilmedi.'};
scrollTo(0,0)}
$('#mb').onclick=()=>$('#mb').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
addEventListener('hashchange',go);go();
let en=innerWidth;addEventListener('resize',()=>{const i=$('#sc');if(innerWidth!==en){en=innerWidth;if(i){i.outerHTML=scene();anim()}}});
for(let i=0;i<18;i++){const s=document.createElement('i');s.className='snow';s.style.cssText=`left:${Math.random()*96}%;animation-duration:${10+Math.random()*12}s;animation-delay:-${Math.random()*20}s`;document.body.append(s)}

$('#kapat').onclick=()=>dlg.close();
document.addEventListener('click',e=>{if(e.target.id==='gg')gunGece()});
