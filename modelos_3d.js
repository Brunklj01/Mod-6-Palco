const T=THREE;
const mat=(c,m=.1,r=.7)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r});
const gold=new T.MeshPhysicalMaterial({color:0xd4af37,metalness:1,roughness:.22,clearcoat:.4,clearcoatRoughness:.2}),silver=new T.MeshPhysicalMaterial({color:0xdfe3ea,metalness:1,roughness:.2}),dark=mat(0x3a2418),red=mat(0x7a1020),ivory=mat(0xefe4c8),wood=woodMat(),iron=mat(0x2b2b2e,.9,.45),velvet=mat(0x7a1020,0,1);
const glass=new T.MeshStandardMaterial({color:0xaee0d0,metalness:.1,roughness:.1,transparent:true,opacity:.65});
const goldD=gold.clone();goldD.side=T.DoubleSide;
function mesh(g,m,x,y,z,rx,ry,rz){const o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.rotation.set(rx||0,ry||0,rz||0);return o}
function group(list,x,y,z,s){const g=new T.Group();list.forEach(o=>g.add(o));g.position.set(x||0,y||0,z||0);if(s)g.scale.setScalar(s);return g}
function label(txt,x,y,z){const c=document.createElement('canvas');c.width=320;c.height=64;const q=c.getContext('2d');
q.fillStyle='rgba(13,7,5,.8)';q.fillRect(0,0,320,64);q.strokeStyle='#c9a24b';q.strokeRect(2,2,316,60);q.fillStyle='#e8c66e';q.font='28px Georgia,serif';q.textAlign='center';q.fillText(txt,160,42);
const s=new T.Sprite(new T.SpriteMaterial({map:ctex(c)}));s.scale.set(2,.4,1);s.position.set(x||0,y||0,z||0);return s}
function paint(k){const c=document.createElement('canvas');c.width=300;c.height=400;const x=c.getContext('2d');
const g=x.createRadialGradient(k?150:110,150,10,150,200,300);g.addColorStop(0,k?'#8a6a3a':'#d9a85a');g.addColorStop(.5,'#2a1608');g.addColorStop(1,'#060302');x.fillStyle=g;x.fillRect(0,0,300,400);
x.fillStyle='#0b0503';x.beginPath();x.ellipse(150,340,110,90,0,0,7);x.fill();x.fillStyle=k?'#c8a070':'#e0b886';x.beginPath();x.ellipse(k?150:120,170,45,58,0,0,7);x.fill();
x.fillStyle='#0b0503';x.beginPath();x.ellipse(k?150:120,120,52,30,0,0,7);x.fill();return ctex(c)}
function frame(k){const w=3,h=4,L=[mesh(new T.BoxGeometry(w+.5,.5,.4),gold,0,h/2),mesh(new T.BoxGeometry(w+.5,.5,.4),gold,0,-h/2),mesh(new T.BoxGeometry(.5,h+.5,.4),gold,-w/2),mesh(new T.BoxGeometry(.5,h+.5,.4),gold,w/2)];
[-1,1].forEach(a=>[-1,1].forEach(b=>L.push(mesh(new T.SphereGeometry(.38,16,16),gold,a*w/2,b*h/2,.1))));
L.push(mesh(new T.PlaneGeometry(w-.5,h-.5),new T.MeshBasicMaterial({map:paint(k)}),0,0,.05));
const g=group(L);g.scale.setScalar(.9);g.userData={still:1,art:{hw:1.25*.9,hh:1.75*.9}};return g}
function scales(){const L=[mesh(new T.CylinderGeometry(.07,.07,2.6),gold),mesh(new T.CylinderGeometry(.4,.5,.2),gold,0,-1.3),mesh(new T.BoxGeometry(2.6,.08,.08),gold,0,1.2),mesh(new T.SphereGeometry(.15),gold,0,1.3)];
[-1.2,1.2].forEach(px=>{L.push(mesh(new T.CylinderGeometry(.6,.1,.1,24),silver,px,.1));[-.3,.3].forEach(d=>L.push(mesh(new T.CylinderGeometry(.01,.01,1.1),gold,px+d,.65)))});return group(L)}
function figure(col,hat,x,name){const L=[mesh(new T.ConeGeometry(.6,1.8,24),mat(col,.1,.6),0,.2),mesh(new T.SphereGeometry(.3),mat(0xe0b886,0,.8),0,1.35),hat,label(name,0,-1,.2)];return group(L,x)}
function barrel(x,z){return group([mesh(new T.CylinderGeometry(.45,.45,.9,20),wood),mesh(new T.TorusGeometry(.46,.03,8,24),gold,0,.3,0,Math.PI/2),mesh(new T.TorusGeometry(.46,.03,8,24),gold,0,-.3,0,Math.PI/2)],x,-.5,z)}
function coins(x,n,m){const L=[];for(let i=0;i<n;i++)L.push(mesh(new T.CylinderGeometry(.45,.45,.1,28),m,0,i*.11));return group(L,x,-1.3)}
const B=[
()=>{const L=[mesh(new T.CylinderGeometry(1.1,1,.7,32,1,true),goldD,0,-.4),mesh(new T.SphereGeometry(1,24,12,0,6.283,0,1.5),red,0,-.1)];
for(let i=0;i<5;i++){const a=i*1.2566,x=Math.sin(a)*1.05,z=Math.cos(a)*1.05;L.push(mesh(new T.ConeGeometry(.22,.9,12),gold,x,.55,z),mesh(new T.SphereGeometry(.15),silver,x,1.08,z))}return group(L)},
()=>{const g=group([mesh(new T.CylinderGeometry(1.7,2.3,.9,4),dark,0,-1,0,0,.785),mesh(new T.CylinderGeometry(1.1,1.7,.9,4),red,0,-.1,0,0,.785),mesh(new T.CylinderGeometry(.02,1.1,.9,4),ivory,0,.8,0,0,.785),
label('Clero',0,.8,1.2),label('Nobreza',0,-.1,1.7),label('Povo (3.º Estado)',0,-1,2.1)]);g.userData={still:1};return g},
()=>group([mesh(new T.SphereGeometry(1.5,40,28),mat(0x2b4a6b,.3,.5)),mesh(new T.SphereGeometry(1.53,18,12),new T.MeshBasicMaterial({color:0xc9a24b,wireframe:true})),mesh(new T.TorusGeometry(1.9,.05,8,64),gold,0,0,0,1.3),mesh(new T.CylinderGeometry(.1,.1,.4),gold,0,-1.8),mesh(new T.CylinderGeometry(.6,.7,.15),gold,0,-2)]),
()=>group([group([mesh(new T.CylinderGeometry(.25,.25,1.8,20),ivory,0,0,0,0,0,1.57),mesh(new T.ConeGeometry(.06,1.6,8),ivory,.9,.5,0,0,0,-.5),label('Legislativo',0,-1.3)],-2.6),
group([mesh(new T.CylinderGeometry(.06,.06,2.6),gold),mesh(new T.SphereGeometry(.28),gold,0,1.4),mesh(new T.ConeGeometry(.15,.4,8),red,0,1.8),label('Executivo',0,-1.7)],0),
group([group([scales()],0,0,0,.75),label('Judicial',0,-1.7)],2.6)]),
()=>group([figure(0x7a1020,mesh(new T.ConeGeometry(.3,.5,4),red,0,1.85),-2.4,'Clero'),figure(0x30305a,mesh(new T.CylinderGeometry(.34,.3,.12),dark,0,1.65),0,'Nobreza'),figure(0x6b4423,mesh(new T.CylinderGeometry(.2,.35,.25),wood,0,1.7),2.4,'Terceiro Estado')]),
()=>{const L=[mesh(new T.BoxGeometry(3,.2,1.6),ivory,0,-1.3),mesh(new T.BoxGeometry(3,.2,1.6),ivory,0,.5),mesh(new T.CylinderGeometry(.02,1.7,.8,3),red,0,1.0,0,0,1.57)];
[-1.1,-.4,.4,1.1].forEach(x=>L.push(mesh(new T.CylinderGeometry(.15,.15,1.6),ivory,x,-.4)));
return group([group([scales()],-2,0,0,.9),group(L,1.8),label('Parlamento inglês',1.8,-2)])},
()=>{const L=[barrel(-1.8,0),barrel(-.8,.6),barrel(-1.3,-.9),mesh(new T.SphereGeometry(.35),mat(0xb8334a),0,-.2,1.4)];[[.9,-.8,0],[1.9,-.8,0],[1.4,.15,0]].forEach(p=>L.push(mesh(new T.BoxGeometry(.95,.95,.95),wood,p[0],p[1],p[2])));return group(L)},
()=>group([coins(-1.8,9,gold),coins(-.6,6,silver),coins(.6,12,gold),coins(1.8,7,silver),label('Ouro e prata',0,-2)]),
()=>frame(0),
()=>group([group([mesh(new T.BoxGeometry(.2,3,.05),silver),mesh(new T.BoxGeometry(1,.15,.15),gold,0,-1),mesh(new T.CylinderGeometry(.08,.08,.7),dark,0,-1.5)],-1.8,0,0,1),
group([mesh(new T.CylinderGeometry(.35,.3,2.2),dark,0,0,0,0,0,1.57),mesh(new T.TorusGeometry(.5,.08,8,20),wood,-.5,-.35,.3),mesh(new T.TorusGeometry(.5,.08,8,20),wood,-.5,-.35,-.3)],1.2,-.5),label('1618–1648',0,-2)]),
()=>group([mesh(new T.SphereGeometry(.9,28,20),glass,0,-.5),mesh(new T.CylinderGeometry(.25,.25,1.3),glass,0,.9),mesh(new T.SphereGeometry(.75,20,12,0,6.283,0,1.5),mat(0x3aaf6a,.1,.3),0,-.9,0,3.14),mesh(new T.CylinderGeometry(.12,.12,2.4),gold,1.9,-.5,0,0,.6),mesh(new T.TorusGeometry(.4,.06,8,20),gold,-1.8,-.9)]),
()=>frame(1)];

B.unshift(()=>{const L=[],g=B[3]();g.scale.setScalar(.55);g.position.y=.2;L.push(g);const cr=B[1]();cr.scale.setScalar(.5);cr.position.y=1.7;L.push(cr);
const ring=[scales(),coins(0,7,gold),group([barrel(0,0),barrel(.9,.5)]),frame(0),B[11](),coins(0,5,silver)];
ring.forEach((o,k)=>{const a=k/ring.length*6.283,p=group([o]);p.scale.setScalar(k==3?.45:.5);p.position.set(Math.sin(a)*2.5,-.6,Math.cos(a)*2.5);p.rotation.y=a;L.push(p)});
const r=group(L);r.userData={base:.8};return r});
function backdrop(){const L=[],c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');
for(let i=0;i<8;i++)for(let j=0;j<8;j++){q.fillStyle=(i+j)%2?'#1a0f08':'#8a7a5a';q.fillRect(i*32,j*32,32,32)}
const tx=ctex(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(6,6);
L.push(mesh(new T.PlaneGeometry(50,50),new T.MeshStandardMaterial({map:tx,metalness:.4,roughness:.35}),0,-2.75,-10,-1.5708),mesh(new T.PlaneGeometry(70,30),mat(0x3a0e16,.1,.9),0,4,-24),mesh(new T.TorusGeometry(7,.25,8,48,Math.PI),gold,0,-2,-23.5));
for(let k=0;k<4;k++)[-1,1].forEach(s=>{const z=-1-k*5,x=s*(7+k*.8);L.push(mesh(new T.CylinderGeometry(.4,.5,10,20),ivory,x,2.2,z),mesh(new T.CylinderGeometry(.65,.65,.35,20),gold,x,-2.6,z),mesh(new T.BoxGeometry(1.6,.4,1.6),gold,x,7.3,z))});
for(let x=-12;x<=12;x+=2)L.push(mesh(new T.ConeGeometry(.9,1.4,3),red,x,3.9,-3,0,0,Math.PI));
L.push(mesh(new T.BoxGeometry(30,.5,.4),gold,0,4.55,-3));
const ch=[mesh(new T.TorusGeometry(1.1,.07,8,40),gold,0,0,0,1.5708),mesh(new T.CylinderGeometry(.03,.03,4),gold,0,2)];
for(let i=0;i<8;i++){const a=i*.785;ch.push(mesh(new T.SphereGeometry(.13),new T.MeshBasicMaterial({color:0xffe9a0}),Math.sin(a)*1.1,.1,Math.cos(a)*1.1))}
L.push(group(ch,0,3.6,-9));
const w=new T.PointLight(0xffb347,1.3,40);w.position.set(0,3,-8);L.push(w);return group(L)}

function ctex(c){const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
function woodMat(){const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');q.fillStyle='#6b4423';q.fillRect(0,0,128,128);
for(let i=0;i<46;i++){q.fillStyle='rgba('+(i%2?'30,15,5':'150,100,55')+',.22)';q.fillRect((i*37)%128,0,1+i%3,128)}
return new T.MeshStandardMaterial({map:ctex(c),roughness:.75,side:T.DoubleSide})}
function rod(p,q,r,m){const d=new T.Vector3().subVectors(q,p),o=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),6),m);o.position.copy(p).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
function scales(){const L=[mesh(new T.CylinderGeometry(.06,.09,2.5,20),gold),mesh(new T.CylinderGeometry(.35,.5,.2,32),gold,0,-1.3),mesh(new T.CylinderGeometry(.6,.7,.12,32),gold,0,-1.45),mesh(new T.BoxGeometry(2.6,.07,.09),gold,0,1.2),mesh(new T.SphereGeometry(.13,24,16),gold,0,1.32)];
[-1.2,1.2].forEach(px=>{L.push(mesh(new T.SphereGeometry(.09),gold,px,1.2),mesh(new T.SphereGeometry(.6,32,16,0,6.283,1.5708,1.5708),new T.MeshPhysicalMaterial({color:0xdfe3ea,metalness:1,roughness:.2,side:T.DoubleSide}),px,.1,0,0,0,0).translateY(0));
L[L.length-1].scale.y=.35;for(let k=0;k<3;k++){const a=k*2.094;L.push(rod(new T.Vector3(px,1.2,0),new T.Vector3(px+Math.cos(a)*.58,.12,Math.sin(a)*.58),.012,gold))}});return group(L)}
function figure(col,hat,x,name){const m=mat(col,.1,.8),sk=mat(0xe0b886,0,.8),L=[mesh(new T.CylinderGeometry(.25,.65,1.8,32),m,0,.2),mesh(new T.TorusGeometry(.45,.04,8,24),gold,0,.35,0,1.5708),mesh(new T.SphereGeometry(.28,32,24),sk,0,1.4),mesh(new T.CylinderGeometry(.12,.15,.2),sk,0,1.18)];
[-1,1].forEach(s=>L.push(mesh(new T.CapsuleGeometry(.09,.7,6,12),m,s*.42,.5,.1,.4,0,s*.35),mesh(new T.SphereGeometry(.09),sk,s*.62,.12,.25)));L.push(hat,label(name,0,-1,.2));return group(L,x)}
function barrel(x,z){const p=[];for(let i=0;i<=12;i++){const t=i/12;p.push(new T.Vector2(.38+.16*Math.sin(t*Math.PI),-.5+t))}
const g=[mesh(new T.LatheGeometry(p,32),wood)];[.12,.3,.7,.88].forEach(t=>g.push(mesh(new T.TorusGeometry(.38+.16*Math.sin(t*Math.PI)+.01,.025,8,32),iron,0,-.5+t,0,1.5708)));return group(g,x,-.5,z)}
function crate(x,y,z,s){return group([mesh(new T.BoxGeometry(s,s,s),wood),mesh(new T.BoxGeometry(s*1.03,s*.12,s*1.03),iron),mesh(new T.BoxGeometry(s*1.03,s*.12,s*1.03),iron,0,-s*.38),mesh(new T.BoxGeometry(s*.12,s*1.03,s*1.03),iron,s*.38)],x,y,z)}
function coin(m){return group([mesh(new T.CylinderGeometry(.45,.45,.09,48),m),mesh(new T.TorusGeometry(.44,.03,8,48),m,0,.045,0,1.5708),mesh(new T.TorusGeometry(.44,.03,8,48),m,0,-.045,0,1.5708),mesh(new T.CylinderGeometry(.3,.3,.1,32),m)])}
function coins(x,n,m){const L=[];for(let i=0;i<n;i++){const c=coin(m);c.position.set(Math.sin(i*2.3)*.03,i*.095,Math.cos(i*1.7)*.03);c.rotation.y=i;L.push(c)}return group(L,x,-1.3)}
function globeTex(){const c=document.createElement('canvas');c.width=512;c.height=256;const q=c.getContext('2d');q.fillStyle='#1f4a73';q.fillRect(0,0,512,256);
for(let i=0;i<70;i++){q.fillStyle=i%3?'#6b7f3a':'#a98a52';q.beginPath();q.ellipse((Math.sin(i*12.9)*.5+.5)*512,40+(Math.sin(i*7.1)*.5+.5)*176,14+(i*7%26),8+(i*5%16),i,0,7);q.fill()}
q.fillStyle='#e9e4d4';q.fillRect(0,0,512,14);q.fillRect(0,242,512,14);return ctex(c)}
B[1]=()=>{const L=[],jw=[0xb01030,0x1b3fa0,0x1a8a4a];L.push(mesh(new T.CylinderGeometry(1.1,1,.75,48,1,true),goldD,0,-.4),mesh(new T.TorusGeometry(1.05,.07,12,48),gold,0,-.04,0,1.5708),mesh(new T.TorusGeometry(1,.07,12,48),gold,0,-.76,0,1.5708),mesh(new T.SphereGeometry(1,32,16,0,6.283,0,1.5),velvet,0,-.1));
for(let i=0;i<8;i++){const a=i*.7854,x=Math.sin(a)*1.05,z=Math.cos(a)*1.05;L.push(mesh(new T.SphereGeometry(.12,16,12),new T.MeshPhysicalMaterial({color:jw[i%3],roughness:.05,metalness:.1,clearcoat:1}),x,-.4,z));
if(i%2==0)L.push(mesh(new T.ConeGeometry(.2,.8,16),gold,x,.2,z),mesh(new T.SphereGeometry(.13,16,12),silver,x,.66,z));else L.push(mesh(new T.OctahedronGeometry(.16),gold,x,.12,z))}
[0,1.5708].forEach(r=>L.push(mesh(new T.TorusGeometry(1,.06,12,40,Math.PI),gold,0,.05,0,0,r)));L.push(mesh(new T.SphereGeometry(.22,24,16),gold,0,1.05),mesh(new T.BoxGeometry(.08,.4,.08),gold,0,1.38),mesh(new T.BoxGeometry(.28,.08,.08),gold,0,1.45));return group(L)};
B[3]=()=>{const gl=group([mesh(new T.SphereGeometry(1.5,64,48),new T.MeshStandardMaterial({map:globeTex(),roughness:.5,metalness:.1})),mesh(new T.CylinderGeometry(.03,.03,3.7),gold),mesh(new T.TorusGeometry(1.53,.02,8,64),gold,0,0,0,1.5708)]);gl.rotation.z=.4;
return group([gl,mesh(new T.TorusGeometry(1.75,.06,12,64),gold),mesh(new T.CylinderGeometry(.12,.12,.6),gold,0,-1.95),mesh(new T.CylinderGeometry(.8,.95,.18,48),gold,0,-2.3)])};
B[7]=()=>group([barrel(-1.8,0),barrel(-.8,.7),barrel(-1.3,-.9),crate(.9,-.8,0,.95),crate(1.95,-.8,.1,.95),crate(1.4,.15,0,.95),mesh(new T.SphereGeometry(.4,24,16),mat(0xd8c9a0,0,1),0,-.8,1.4).translateY(0)]);
function wallTex(){const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#4a0f1a';q.fillRect(0,0,256,256);q.strokeStyle=q.fillStyle='#b8923a';q.globalAlpha=.55;q.lineWidth=2;q.beginPath();
[[0,0,256,256],[256,0,0,256],[128,0,0,128],[256,128,128,256],[128,0,256,128],[0,128,128,256]].forEach(l=>{q.moveTo(l[0],l[1]);q.lineTo(l[2],l[3])});q.stroke();
[[128,128],[0,0],[256,0],[0,256],[256,256]].forEach(p=>{q.beginPath();q.ellipse(p[0],p[1],14,26,0,0,7);q.fill()});[[64,64],[192,64],[64,192],[192,192]].forEach(p=>{q.beginPath();q.arc(p[0],p[1],8,0,7);q.fill()});
const t=ctex(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(10,3.3);return t}
function backdrop(){const L=[],c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');
for(let i=0;i<8;i++)for(let j=0;j<8;j++){q.fillStyle=(i+j)%2?'#1a0f08':'#8a7a5a';q.fillRect(i*32,j*32,32,32)}
const tx=ctex(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(6,6);const wt=wallTex();
L.push(mesh(new T.PlaneGeometry(50,50),new T.MeshStandardMaterial({map:tx,metalness:.4,roughness:.3}),0,-2.75,-10,-1.5708),
mesh(new T.PlaneGeometry(60,20),new T.MeshStandardMaterial({map:wt,emissiveMap:wt,emissive:0xffffff,emissiveIntensity:.3,roughness:.8}),0,7.25,-14),
mesh(new T.BoxGeometry(60,2.6,.3),wood,0,-1.45,-13.85),mesh(new T.BoxGeometry(60,.14,.36),gold,0,-.12,-13.82),mesh(new T.BoxGeometry(60,.14,.36),gold,0,-2.7,-13.82));
for(let x=-27;x<=27;x+=6)L.push(mesh(new T.BoxGeometry(5.2,1.8,.08),mat(0x3a2210,.05,.7),x,-1.45,-13.65));
[-5.5,5.5,-13,13].forEach(x=>L.push(group([mesh(new T.BoxGeometry(.3,.5,.12),gold),mesh(new T.SphereGeometry(.13,16,12),new T.MeshBasicMaterial({color:0xfff0b0}),0,.45)],x,1.6,-13.6)));
for(let x=-12;x<=12;x+=2)L.push(mesh(new T.ConeGeometry(.9,1.4,3),red,x,3.9,-3,0,0,Math.PI));
L.push(mesh(new T.BoxGeometry(30,.5,.4),gold,0,4.55,-3));
const ch=[mesh(new T.TorusGeometry(1.1,.07,8,40),gold,0,0,0,1.5708),mesh(new T.CylinderGeometry(.03,.03,4),gold,0,2)];
for(let i=0;i<8;i++){const a=i*.785;ch.push(mesh(new T.SphereGeometry(.13),new T.MeshBasicMaterial({color:0xffe9a0}),Math.sin(a)*1.1,.1,Math.cos(a)*1.1))}
L.push(group(ch,0,3.6,-9));const w=new T.PointLight(0xffb347,1.3,40);w.position.set(0,3,-8);L.push(w);return group(L)}

const V=(x,y,z)=>new T.Vector3(x,y,z),cl=(c,r=.8)=>new T.MeshStandardMaterial({color:c,roughness:r,side:T.DoubleSide}),skin=mat(0xe2b58f,0,.7);
{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');q.fillStyle='#303030';q.fillRect(0,0,128,128);
for(let i=0;i<500;i++){q.fillStyle='rgba(255,255,255,'+(.05+(Math.sin(i*3.7)*.5+.5)*.15)+')';q.fillRect((Math.sin(i*91.3)*.5+.5)*128,(Math.sin(i*47.1)*.5+.5)*128,3,3)}
const n=new T.CanvasTexture(c);n.wrapS=n.wrapT=T.RepeatWrapping;[gold,silver].forEach(m=>{m.roughness=1;m.roughnessMap=n});wood.bumpMap=wood.map;wood.bumpScale=2}
const lathe=(p,m,x,y,z)=>mesh(new T.LatheGeometry(p.map(a=>new T.Vector2(a[0],a[1])),40),m,x,y,z);
function head(y){const h=mesh(new T.SphereGeometry(.3,32,24),skin,0,y,0);h.scale.set(.9,1.1,.95);return[h,mesh(new T.ConeGeometry(.05,.14,12),skin,0,y-.02,.29,1.45),mesh(new T.SphereGeometry(.035),dark,-.1,y+.06,.26),mesh(new T.SphereGeometry(.035),dark,.1,y+.06,.26),mesh(new T.SphereGeometry(.06),skin,-.28,y,0),mesh(new T.SphereGeometry(.06),skin,.28,y,0),mesh(new T.CylinderGeometry(.12,.15,.25,16),skin,0,y-.35,0)]}
function arm(s,e,h,m,mf){const S=(p,r,mm)=>mesh(new T.SphereGeometry(r,16,12),mm,p.x,p.y,p.z);return[rod(s,e,.1,m),rod(e,h,.085,mf||m),S(s,.11,m),S(e,.095,m),S(h,.09,skin)]}
function leg(x,m,k){return[rod(V(x,.05,0),V(x,-.7,0),.12,m),rod(V(x,-.7,0),V(x,-1.2,0),.085,k),mesh(new T.BoxGeometry(.2,.12,.36),dark,x,-1.26,.08)]}
function pope(){const w=cl(0xf4f0e6),rd=cl(0xa01828),L=[lathe([[0,-1.3],[.78,-1.3],[.72,-.6],[.55,.3],[.4,.9],[.3,1.15],[0,1.17]],w),lathe([[.3,1.15],[.5,1],[.62,.75],[.6,.62]],rd),mesh(new T.TorusGeometry(.6,.05,10,40),cl(0xffffff,1),0,.64,0,1.5708),mesh(new T.TorusGeometry(.57,.04,8,40),gold,0,.22,0,1.5708),
mesh(new T.BoxGeometry(.06,.3,.03),gold,0,.75,.46),mesh(new T.BoxGeometry(.2,.05,.03),gold,0,.8,.46),lathe([[.3,1.82],[.33,1.95],[.29,2.1],[.23,2.28],[.12,2.45],[0,2.52]],gold),mesh(new T.TorusGeometry(.33,.025,8,32),silver,0,1.95,0,1.5708),mesh(new T.TorusGeometry(.28,.025,8,32),silver,0,2.13,0,1.5708),mesh(new T.BoxGeometry(.04,.2,.04),gold,0,2.62),mesh(new T.BoxGeometry(.14,.04,.04),gold,0,2.64),...head(1.55),
rod(V(-.7,-1.3,.45),V(-.7,2.1,.45),.03,gold),mesh(new T.BoxGeometry(.3,.05,.05),gold,-.7,1.95,.45),mesh(new T.BoxGeometry(.05,.5,.05),gold,-.7,2.1,.45)];
return L.concat(arm(V(.38,1.05,0),V(.65,.7,.25),V(.6,1.1,.5),w),arm(V(-.38,1.05,0),V(-.65,.65,.2),V(-.7,.4,.45),w))}
function noble(){const nv=cl(0x1f2a5a,.6),wg=cl(0xe8e2d4,1),st=mat(0xefefef,.2,.4),L=[...leg(-.18,cl(0x7a1020),cl(0xf2f2f2)),...leg(.18,cl(0x7a1020),cl(0xf2f2f2)),lathe([[0,0],[.62,0],[.52,.3],[.42,.7],[.34,1.1],[0,1.12]],nv),mesh(new T.TorusGeometry(.6,.03,8,40),gold,0,.03,0,1.5708),mesh(new T.CylinderGeometry(.55,.7,1.5,32,1,true,Math.PI-1.7,3.4),cl(0x7a1020,.9),0,.5,-.08),
mesh(new T.ConeGeometry(.13,.32,12),cl(0xfdfdf5,1),0,1,.3,Math.PI),...head(1.55),mesh(new T.CylinderGeometry(.5,.5,.09,3),dark,0,2.05,0,0,1.57),mesh(new T.SphereGeometry(.1,12,8),cl(0xfdfdf5,1),-.4,2.12,-.1),
rod(V(.45,.25,-.1),V(-.3,-.95,-.55),.025,st),mesh(new T.SphereGeometry(.07),gold,.45,.25,-.1),rod(V(.6,-1.3,.35),V(.6,.55,.35),.03,dark),mesh(new T.SphereGeometry(.07),gold,.6,.58,.35)];
for(let i=0;i<9;i++){const a=i*.7;L.push(mesh(new T.SphereGeometry(.17,12,10),wg,Math.sin(a)*.27,1.62,Math.cos(a)*.27-.05))}L.push(mesh(new T.CylinderGeometry(.1,.07,.6,10),wg,-.3,1.25,-.05),mesh(new T.CylinderGeometry(.1,.07,.6,10),wg,.3,1.25,-.05));
return L.concat(arm(V(.36,1.05,0),V(.55,.7,.2),V(.6,.45,.35),nv),arm(V(-.36,1.05,0),V(-.7,.6,.1),V(-.42,.35,.28),nv))}
function merchant(){const tn=cl(0x7a5a38,.95),br=cl(0x4a3020),L=[...leg(-.17,cl(0x3d3328),cl(0x5a6a50)),...leg(.17,cl(0x3d3328),cl(0x5a6a50)),lathe([[0,-.3],[.52,-.3],[.46,.2],[.38,.7],[.32,1.1],[0,1.12]],tn),mesh(new T.BoxGeometry(.6,.9,.05),cl(0xe9dfc8,1),0,.15,.46),mesh(new T.TorusGeometry(.43,.04,8,32),br,0,.5,0,1.5708),mesh(new T.BoxGeometry(.1,.1,.03),gold,0,.5,.45),
mesh(new T.SphereGeometry(.13,16,12),br,.36,.25,.4),...head(1.55),mesh(new T.CylinderGeometry(.34,.3,.15,24),cl(0x35502e),0,1.9),mesh(new T.CylinderGeometry(.4,.4,.03,24),cl(0x35502e),0,1.83),mesh(new T.SphereGeometry(.2,12,10),cl(0x4a3a2a,1),0,1.32,.18),
mesh(new T.BoxGeometry(.36,.46,.08),cl(0x7a1020),-.45,.55,.5),mesh(new T.BoxGeometry(.3,.4,.05),cl(0xefe4c8,1),-.45,.55,.55),mesh(new T.SphereGeometry(.42,20,14),cl(0xcdb98c,1),.95,-1,.3),mesh(new T.TorusGeometry(.2,.03,8,16),br,.95,-.62,.3,1.5708)];const sk=L[L.length-2];sk.scale.set(1,1.15,.85);
return L.concat(arm(V(.34,1,0),V(.55,.6,.15),V(.55,.4,.45),tn,skin),arm(V(-.34,1,0),V(-.55,.75,.2),V(-.42,.6,.5),tn,skin),[mesh(new T.CylinderGeometry(.09,.09,.03,20),gold,.55,.43,.52,1.5708)])}
B[5]=()=>group([group(pope(),-2.7,0,0,.82),group(noble(),0,0,0,.82),group(merchant(),2.7,0,0,.82),label('Clero',-2.7,-1.95),label('Nobreza',0,-1.95),label('Terceiro Estado',2.7,-1.95)]);
B[6]=()=>group([scales()],0,0,0,1.15);
B[7]=()=>{const t=barrel(0,0);t.position.y=-.02;return group([barrel(-.65,.4),barrel(.65,.4),barrel(0,-.7),t],0,-.3,0,1.2)};
B[8]=()=>group([coins(-1,14,gold),coins(1,14,silver),label('Ouro',-1,-2),label('Prata',1,-2)],0,0,0,1.25);
function wheel(z){const L=[mesh(new T.TorusGeometry(.6,.08,12,40),wood),mesh(new T.TorusGeometry(.62,.025,8,40),iron),mesh(new T.CylinderGeometry(.13,.13,.22,16),iron,0,0,0,1.5708)];for(let k=0;k<8;k++){const a=k*.7854;L.push(rod(V(0,0,0),V(Math.sin(a)*.58,Math.cos(a)*.58,0),.035,wood))}return group(L,.2,-.7,z)}
B[10]=()=>{const bz=new T.MeshPhysicalMaterial({color:0x8a6a2f,metalness:1,roughness:1,clearcoat:.3,roughnessMap:gold.roughnessMap}),pts=[[0,-.4],[.14,-.36],[.2,-.25],[.14,-.14],[.22,-.1],[.46,-.05],[.5,.15],[.5,.35],[.44,.4],[.44,.5],[.42,1.6],[.38,2.4],[.37,2.5],[.46,2.62],[.48,2.78],[.4,2.8],[.3,2.78],[.28,2.7],[.28,2.0],[0,2.0]],
br=lathe(pts,bz,-1.2,0,0);br.rotation.z=-1.5708;br.geometry.computeVertexNormals();const bar=group([br],0,.2,0);bar.rotation.z=.06;
const L=[bar,mesh(new T.CylinderGeometry(.1,.1,1.15,16),bz,-.05,.2,0,1.5708),mesh(new T.BoxGeometry(2.4,.35,.16),wood,.1,-.3,.5),mesh(new T.BoxGeometry(2.4,.35,.16),wood,.1,-.3,-.5),mesh(new T.CylinderGeometry(.08,.08,1.8,16),wood,.2,-.7,0,1.5708),wheel(.85),wheel(-.85),mesh(new T.BoxGeometry(1.9,.22,.34),wood,-1.7,-.95,0,0,0,.22)];
[[1.4,-1.1,.8],[1.8,-1.1,.8],[1.6,-1.1,1.15],[1.6,-.8,.9]].forEach(p=>L.push(mesh(new T.SphereGeometry(.2,24,16),iron,p[0],p[1],p[2])));return group(L,-.2,0,0,.95)};

const LAND=[[[-168,66],[-140,70],[-110,72],[-85,70],[-80,63],[-65,60],[-56,52],[-66,45],[-70,42],[-75,36],[-81,31],[-80,25],[-84,30],[-90,29],[-97,27],[-97,21],[-90,21],[-87,16],[-83,10],[-79,8],[-92,14],[-105,20],[-110,24],[-115,30],[-118,34],[-124,40],[-124,48],[-132,54],[-146,60],[-158,58],[-165,62]],
[[-80,9],[-72,12],[-62,10],[-52,5],[-50,0],[-35,-6],[-39,-14],[-41,-22],[-48,-26],[-58,-35],[-65,-42],[-68,-52],[-73,-52],[-74,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-5]],
[[-9,37],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[8,58],[12,56],[18,60],[22,66],[28,71],[40,68],[60,70],[80,73],[110,77],[140,72],[170,70],[180,66],[160,58],[140,54],[140,46],[130,42],[127,36],[122,40],[121,31],[120,22],[108,20],[106,10],[100,13],[104,1],[98,8],[94,17],[88,22],[80,15],[77,8],[72,20],[67,25],[58,25],[57,20],[52,16],[43,12],[35,28],[32,31],[35,36],[28,37],[26,40],[23,37],[19,41],[13,45],[18,40],[16,38],[10,44],[3,43],[-1,37]],
[[-17,21],[-10,30],[-5,36],[10,37],[11,33],[32,31],[34,28],[43,12],[51,12],[40,-2],[40,-15],[35,-25],[27,-34],[18,-34],[12,-18],[9,-1],[9,4],[-8,4],[-17,14]],
[[113,-22],[122,-18],[130,-12],[137,-12],[142,-11],[146,-19],[153,-27],[150,-37],[141,-38],[131,-31],[115,-34]],[[-55,60],[-42,60],[-20,70],[-20,82],[-60,82],[-72,77]],[[-5,50],[1,51],[0,58],[-6,58]],[[130,31],[141,38],[142,45],[138,37]]];
function globeTex(){const W=1024,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d'),g=q.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2d6a9a');g.addColorStop(.5,'#16436d');g.addColorStop(1,'#2d6a9a');q.fillStyle=g;q.fillRect(0,0,W,H);
q.fillStyle='#5f7f3b';q.strokeStyle='#d9c58a';q.lineWidth=2;LAND.forEach(p=>{q.beginPath();p.forEach((a,k)=>{const x=(a[0]+180)/360*W,y=(90-a[1])/180*H;k?q.lineTo(x,y):q.moveTo(x,y)});q.closePath();q.fill();q.stroke()});
q.globalAlpha=.55;[['#c4a35c',540,188,70,28],['#c4a35c',640,190,34,22],['#c4a35c',796,136,50,20],['#c4a35c',900,320,40,22],['#2f5a2a',341,270,46,30],['#2f5a2a',574,258,40,26],['#2f5a2a',790,96,90,22],['#2f5a2a',250,120,60,20]].forEach(a=>{q.fillStyle=a[0];q.beginPath();q.ellipse(a[1],a[2],a[3],a[4],0,0,7);q.fill()});
q.globalAlpha=.14;q.strokeStyle='#fff';q.lineWidth=1;for(let i=1;i<12;i++){q.beginPath();q.moveTo(i*W/12,0);q.lineTo(i*W/12,H);q.moveTo(0,i*H/6);q.lineTo(W,i*H/6);q.stroke()}
q.globalAlpha=1;q.fillStyle='#eef3f6';q.fillRect(0,H-24,W,24);q.fillRect(0,0,W,10);return ctex(c)}
function mkGlobe(st){const t=globeTex(),gl=group([mesh(new T.SphereGeometry(1.5,96,64),new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:2.5,roughness:.55,metalness:.05})),mesh(new T.SphereGeometry(1.57,48,32),new T.MeshBasicMaterial({color:0x7fc4ff,transparent:true,opacity:.12})),mesh(new T.CylinderGeometry(.03,.03,3.7),gold),mesh(new T.TorusGeometry(1.53,.02,8,64),gold,0,0,0,1.5708)]);gl.rotation.z=.4;
const L=[gl];if(st)L.push(mesh(new T.TorusGeometry(1.75,.06,12,64),gold),mesh(new T.CylinderGeometry(.12,.12,.6),gold,0,-1.95),mesh(new T.CylinderGeometry(.8,.95,.18,48),gold,0,-2.3));return group(L)}
function mkCrown(){const L=[],jw=[0xb01030,0x1b3fa0,0x1a8a4a],pj=c=>new T.MeshPhysicalMaterial({color:c,roughness:.05,metalness:.1,clearcoat:1});
L.push(mesh(new T.CylinderGeometry(1.1,1,.75,48,1,true),goldD,0,-.4),mesh(new T.TorusGeometry(1.05,.07,12,48),gold,0,-.04,0,1.5708),mesh(new T.TorusGeometry(1,.07,12,48),gold,0,-.76,0,1.5708),mesh(new T.SphereGeometry(1,32,16,0,6.283,0,1.5),velvet,0,-.1));
for(let i=0;i<8;i++){const a=i*.7854,x=Math.sin(a)*1.07,z=Math.cos(a)*1.07;L.push(mesh(new T.SphereGeometry(.12,16,12),pj(jw[i%3]),x*1.01,-.4,z*1.01));
if(i%2==0)L.push(mesh(new T.ConeGeometry(.22,.85,16),gold,x,.32,z),mesh(new T.SphereGeometry(.12,16,12),silver,x,.8,z));else L.push(mesh(new T.ConeGeometry(.2,.5,16),gold,x,.15,z),mesh(new T.SphereGeometry(.13,16,12),pj(jw[i%3]),x,.5,z))}
[0,1.5708].forEach(r=>L.push(mesh(new T.TorusGeometry(1.06,.06,12,40,Math.PI),gold,0,-.05,0,0,r)));L.push(mesh(new T.SphereGeometry(.22,24,16),gold,0,1.15),mesh(new T.BoxGeometry(.08,.4,.08),gold,0,1.5),mesh(new T.BoxGeometry(.28,.08,.08),gold,0,1.58));return group(L)}
function mkPyramid(lab){const T3=[[2.3,1.7,-1.45,-.55,mat(0x8b6f4e,.05,.85),'Povo (3.º Estado)'],[1.7,1.1,-.55,.35,mat(0x8a1626,.15,.5),'Nobreza'],[1.1,.02,.35,1.25,mat(0xf1e8d0,.05,.4),'Clero']],L=[mesh(new T.BoxGeometry(3.9,.22,3.9),gold,0,-1.56)];
T3.forEach(t=>{const h=t[3]-t[2];L.push(mesh(new T.CylinderGeometry(t[1],t[0],h,4),t[4],0,t[2]+h/2,0,0,.7854),mesh(new T.BoxGeometry(t[0]*1.414+.1,.07,t[0]*1.414+.1),gold,0,t[2]+.03));
for(let k=0;k<4;k++){const a=.7854+k*1.5708,s=Math.sin(a),c=Math.cos(a);L.push(rod(V(t[0]*s,t[2],t[0]*c),V(t[1]*s,t[3],t[1]*c),.035,gold))}
if(lab)L.push(label(t[5],0,(t[2]+t[3])/2,(t[0]+t[1])/2*.707+.2))});
L.push(mesh(new T.SphereGeometry(.14,16,12),gold,0,1.3));const g=group(L);g.userData={fixed:1};return g}
B[0]=()=>{const p=mkPyramid(false);p.scale.setScalar(.55);p.position.y=-.9;const g=mkGlobe(false);g.scale.setScalar(.42);g.position.y=.45;const c=mkCrown();c.scale.setScalar(.4);c.position.y=1.43;
const rl=[mesh(new T.TorusGeometry(1.05,.025,8,64),gold,0,0,0,1.5708)];for(let i=0;i<10;i++){const a=i*.628,k=coin(gold);k.scale.setScalar(.22);k.position.set(Math.cos(a)*1.05,0,Math.sin(a)*1.05);k.rotation.set(0,-a,1.5708);rl.push(k)}
const r=group(rl,0,.45,0);r.rotation.z=.35;return group([p,g,c,r])};
B[1]=()=>mkCrown();B[2]=()=>mkPyramid(true);B[3]=()=>mkGlobe(true);
function parchTex(){const c=document.createElement('canvas');c.width=256;c.height=340;const q=c.getContext('2d');q.fillStyle='#e9d9a8';q.fillRect(0,0,256,340);q.fillStyle='#6b4a22';q.font='bold 34px Georgia,serif';q.textAlign='center';q.fillText('LEI',128,60);
for(let i=0;i<9;i++)q.fillRect(34,90+i*24,190-(i%3)*26,3);q.fillRect(130,310,80,2);return ctex(c)}
function legis(){const pm=new T.MeshStandardMaterial({map:parchTex(),roughness:.9,side:T.DoubleSide}),L=[mesh(new T.PlaneGeometry(1.5,2),pm),mesh(new T.CylinderGeometry(.09,.09,1.8,16),gold,0,1.02,0,0,0,1.5708),mesh(new T.CylinderGeometry(.09,.09,1.7,16),ivory,0,-1.02,0,0,0,1.5708),mesh(new T.SphereGeometry(.13),gold,-.92,1.02),mesh(new T.SphereGeometry(.13),gold,.92,1.02),
rod(V(-.85,1.02,0),V(0,1.65,0),.015,gold),rod(V(.85,1.02,0),V(0,1.65,0),.015,gold),mesh(new T.SphereGeometry(.07),gold,0,1.68),mesh(new T.CylinderGeometry(.2,.2,.06,24),red,0,-.7,.05,1.5708),mesh(new T.BoxGeometry(.12,.5,.02),red,-.1,-.98,.05),mesh(new T.BoxGeometry(.12,.5,.02),red,.1,-.98,.05),
mesh(new T.CylinderGeometry(.22,.26,.32,24),dark,1.35,-1.2,.3),mesh(new T.TorusGeometry(.24,.03,8,24),gold,1.35,-1.04,.3,1.5708)],f=mesh(new T.ConeGeometry(.09,1.5,16),ivory,1.55,-.35,.3,0,0,-.35);f.scale.z=.25;L.push(f,rod(V(1.35,-1,.3),V(1.8,.3,.3),.018,gold));return group(L)}
function exec(){const L=[mesh(new T.CylinderGeometry(.65,.65,.16,32),velvet,0,-1.2),mesh(new T.CylinderGeometry(.5,.6,.2,32),gold,0,-1.32),mesh(new T.CylinderGeometry(.06,.06,2.9,20),gold,0,.25),mesh(new T.SphereGeometry(.27,32,24),gold,0,1.85),mesh(new T.BoxGeometry(.07,.4,.07),gold,0,2.28),mesh(new T.BoxGeometry(.25,.07,.07),gold,0,2.34),mesh(new T.ConeGeometry(.2,.35,16),gold,0,1.5,0,3.14)];
[-.5,.3,1.1].forEach(y=>L.push(mesh(new T.TorusGeometry(.09,.03,8,20),gold,0,y,0,1.5708)));for(let i=0;i<5;i++){const a=i*1.2566;L.push(mesh(new T.SphereGeometry(.07,12,10),new T.MeshPhysicalMaterial({color:0xb01030,roughness:.05,clearcoat:1}),Math.sin(a)*.27,1.85,Math.cos(a)*.27))}return group(L)}
B[4]=()=>group([group([legis()],-2.9,.15,0,.95),label('Legislativo',-2.9,-1.95),group([exec()],0,-.1,0,.95),label('Executivo',0,-1.95),group([scales()],2.9,0,0,.85),label('Judicial',2.9,-1.95)]);
function hairW(){const h=cl(0xeeeeee,1),L=[];for(let i=0;i<8;i++){const a=1.1+i*.58;L.push(mesh(new T.SphereGeometry(.11,12,10),h,Math.sin(a)*.27,1.5,Math.cos(a)*.27-.02))}return L}
function povo(){const tn=cl(0x7a5a38,.95),br=cl(0x4a3020),st=cl(0xd6bd78,1),hr=cl(0x3a2616,1),L=[...leg(-.17,cl(0x3d3328),cl(0x5a6a50)),...leg(.17,cl(0x3d3328),cl(0x5a6a50)),lathe([[0,-.3],[.52,-.3],[.46,.2],[.38,.7],[.32,1.1],[0,1.12]],tn),mesh(new T.BoxGeometry(.6,.9,.05),cl(0xe9dfc8,1),0,.15,.46),mesh(new T.TorusGeometry(.43,.04,8,32),br,0,.5,0,1.5708),mesh(new T.BoxGeometry(.1,.1,.03),gold,0,.5,.45),...head(1.55),
mesh(new T.CylinderGeometry(.58,.58,.03,32),st,0,1.84),mesh(new T.CylinderGeometry(.27,.34,.24,24),st,0,1.95),mesh(new T.TorusGeometry(.33,.03,8,24),br,0,1.86,0,1.5708),mesh(new T.SphereGeometry(.2,12,10),hr,0,1.34,.17),
rod(V(.6,-1.3,.45),V(.6,2.0,.45),.03,wood),mesh(new T.BoxGeometry(.34,.04,.04),iron,.6,2.0,.45)];[-.15,0,.15].forEach(x=>L.push(rod(V(.6+x,2.0,.45),V(.6+x,2.45,.45),.018,iron)));
for(let i=0;i<7;i++){const a=1.1+i*.65;L.push(mesh(new T.SphereGeometry(.11,12,10),hr,Math.sin(a)*.27,1.58,Math.cos(a)*.27-.02))}
return L.concat(arm(V(.34,1,0),V(.55,.6,.15),V(.58,.4,.47),tn,skin),arm(V(-.34,1,0),V(-.7,.6,.1),V(-.42,.35,.28),tn,skin))}
B[5]=()=>group([group(pope().concat(hairW()),-2.7,0,0,.82),group(noble(),0,0,0,.82),group(povo(),2.7,0,0,.82),label('Clero',-2.7,-1.95),label('Nobreza',0,-1.95),label('Povo (3.º Estado)',2.7,-1.95)]);
B[7]=()=>group([barrel(-.8,.45),barrel(.8,.45),barrel(0,-.7)],0,-.3,0,1.25);
const ironD=new T.MeshStandardMaterial({color:0x3a3a3e,metalness:.9,roughness:.45,side:T.DoubleSide});
function wheelWood(){const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');q.fillStyle='#5a3a1c';q.fillRect(0,0,128,128);for(let i=0;i<60;i++){q.fillStyle='rgba('+(i%2?'25,12,4':'140,95,50')+',.25)';q.fillRect(0,(i*23)%128,128,1+i%3)}
const t=ctex(c);return new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:3,roughness:.8,side:T.DoubleSide})}
function wheel(z){const wd=wheelWood(),L=[mesh(new T.TorusGeometry(.56,.1,16,48),wd),mesh(new T.CylinderGeometry(.665,.665,.2,48,1,true),ironD,0,0,0,1.5708),mesh(new T.CylinderGeometry(.2,.24,.42,20),wd,0,0,0,1.5708),mesh(new T.CylinderGeometry(.12,.12,.5,16),ironD,0,0,0,1.5708)];
for(let k=0;k<12;k++){const a=k*.5236;L.push(rod(V(0,0,0),V(Math.sin(a)*.56,Math.cos(a)*.56,0),.05,wd))}
for(let k=0;k<20;k++){const a=k*.314;[-.1,.1].forEach(d=>L.push(mesh(new T.SphereGeometry(.022,8,6),iron,Math.sin(a)*.665,Math.cos(a)*.665,d)))}
for(let k=0;k<6;k++){const a=k*1.047;L.push(mesh(new T.SphereGeometry(.03,8,6),iron,Math.sin(a)*.2,Math.cos(a)*.2,.22*Math.sign(z)))}return group(L,.2,-.7,z)}
B[11]=()=>{const gm=new T.MeshPhysicalMaterial({color:0xcfeee6,transparent:true,opacity:.3,roughness:.05,metalness:0,clearcoat:1,side:T.DoubleSide}),lq=new T.MeshPhysicalMaterial({color:0x3aaf6a,transparent:true,opacity:.8,roughness:.2,side:T.DoubleSide}),L=[
lathe([[0,-.9],[.75,-.9],[.7,-.8],[.45,.2],[.2,.7],[.18,.95],[.24,1],[.25,1.1],[.19,1.1]],gm,-.7,0,0),lathe([[0,-.85],[.7,-.85],[.64,-.75],[.44,0],[0,0]],lq,-.7,0,0),mesh(new T.CylinderGeometry(.9,.95,.14,40),gold,-.7,-1.0),mesh(new T.TorusGeometry(.5,.04,8,32),gold,-.7,.55,0,1.5708),
mesh(new T.TorusGeometry(.85,.08,16,48),gold,1.05,.25,.8,.15),mesh(new T.CircleGeometry(.8,48),new T.MeshPhysicalMaterial({color:0xdff3ff,transparent:true,opacity:.25,roughness:0,clearcoat:1,side:T.DoubleSide}),1.05,.25,.8,.15),rod(V(1.75,-.4,.8),V(2.3,-1.3,.8),.1,wood),mesh(new T.CylinderGeometry(.11,.11,.5,16),gold,1.62,-.18,.8,0,0,.5)];
[[-.9,-.4,.2],[-.6,-.1,-.1],[-.75,.2,.1],[-.5,-.5,.3]].forEach(b=>L.push(mesh(new T.SphereGeometry(.07,12,10),new T.MeshPhysicalMaterial({color:0xd8ffe8,transparent:true,opacity:.6,roughness:.05}),b[0]+.1,b[1],b[2])));return group(L)};
function mkPyramid(lab){const R0=2.4,Y0=-1.5,H=3,Rf=y=>R0*(1-(y-Y0)/H),B3=[[-1.5,-.5,mat(0x9a7b52,.05,.8),'Povo (3.º Estado)'],[-.5,.5,mat(0x8a1626,.2,.45),'Nobreza'],[.5,1.5,mat(0xf3ecd9,.05,.3),'Clero']],L=[mesh(new T.BoxGeometry(R0*1.414+.3,.2,R0*1.414+.3),gold,0,Y0-.1)];
B3.forEach(b=>{const rb=Rf(b[0]),rt=Rf(b[1]);L.push(mesh(new T.CylinderGeometry(rt,rb,b[1]-b[0],4),b[2],0,(b[0]+b[1])/2,0,0,.7854));
if(b[0]>Y0)L.push(mesh(new T.CylinderGeometry(rb+.02,rb+.02,.07,4),gold,0,b[0],0,0,.7854));
if(lab)L.push(label(b[3],0,(b[0]+b[1])/2,(rb+rt)/2*.707+.3))});
for(let k=0;k<4;k++){const a=.7854+k*1.5708;L.push(rod(V(R0*Math.sin(a),Y0,R0*Math.cos(a)),V(0,Y0+H,0),.04,gold))}
L.push(mesh(new T.SphereGeometry(.16,24,16),gold,0,Y0+H+.05));const g=group(L);g.userData={fixed:1,rot:.55};return g}
B[2]=()=>mkPyramid(true);
B[0]=()=>{const L=[],red2=mat(0x7a1020,.1,.6),wt=wallTex();wt.repeat.set(3,2);
L.push(mesh(new T.BoxGeometry(4.8,.25,3.2),wood,0,-1.55,0),mesh(new T.BoxGeometry(5.2,.12,3.6),gold,0,-1.72,0),mesh(new T.BoxGeometry(4.8,3.6,.1),new T.MeshStandardMaterial({map:wt,roughness:.8}),0,.25,-1.55));
[-1,1].forEach(s=>{L.push(mesh(new T.CylinderGeometry(.14,.16,3.7,24),gold,s*2.45,.15,1.5),mesh(new T.BoxGeometry(.1,3.6,3.1),red2,s*2.4,.25,0));
for(let k=0;k<6;k++)L.push(mesh(new T.CylinderGeometry(.17,.17,3.1,16),red2,s*(1.55+k*.14),.2,1.35));L.push(mesh(new T.TorusGeometry(.2,.03,8,16),gold,s*1.9,-.3,1.35,0,1.5708))});
const ar=mesh(new T.TorusGeometry(2.45,.1,12,48,Math.PI),gold,0,1.45,1.5);ar.scale.y=.4;L.push(ar,mesh(new T.BoxGeometry(5,.45,.25),red2,0,2.2,1.5),mesh(new T.BoxGeometry(5,.1,.3),gold,0,1.95,1.5));
for(let i=0;i<14;i++)L.push(mesh(new T.SphereGeometry(.06,10,8),new T.MeshBasicMaterial({color:0xffe9a0}),-2.2+i*.34,-1.35,1.45));
const add=(o,x,y,z,s)=>{o.position.set(x,y,z);o.scale.setScalar(s);L.push(o)};
add(mkCrown(),0,-.55,-.5,.4);L.push(mesh(new T.CylinderGeometry(.45,.5,.25,32),velvet,0,-1.32,-.5));
add(mkGlobe(false),-1.5,-.8,-.3,.3);add(scales(),1.5,-.95,-.3,.3);add(coins(0,10,gold),-.7,-1.0,.75,.33);add(coins(0,10,silver),-.2,-1.0,.75,.33);
add(B[10](),1.4,-1.1,.7,.2);add(B[11](),-1.65,-1.1,.8,.22);const f=frame(0);add(f,0,.75,-1.45,.3);
const g=group(L);g.userData={base:.95,still:1};return g};

function facTex(br){const c=document.createElement('canvas');c.width=128;c.height=160;const q=c.getContext('2d');q.fillStyle=br?'#b5503a':'#e6dbc2';q.fillRect(0,0,128,160);
if(br){q.fillStyle='rgba(60,20,10,.2)';for(let y=0;y<160;y+=8)q.fillRect(0,y,128,1)}
q.fillStyle='rgba(120,100,70,.4)';q.fillRect(0,0,128,5);q.fillRect(0,80,128,6);q.fillStyle=br?'#e6dbc2':'#c9bb98';q.fillRect(28,12,72,66);q.fillRect(26,92,76,64);q.beginPath();q.arc(64,92,38,Math.PI,0);q.fill();
q.fillStyle='#232a38';q.fillRect(34,18,60,56);q.fillRect(34,96,60,60);q.beginPath();q.arc(64,96,30,Math.PI,0);q.fill();q.strokeStyle='#d4af37';q.lineWidth=2;q.beginPath();q.moveTo(64,18);q.lineTo(64,74);q.moveTo(34,46);q.lineTo(94,46);q.moveTo(64,66);q.lineTo(64,156);q.moveTo(34,124);q.lineTo(94,124);q.stroke();return ctex(c)}
function wall(w,h,d,br){const bt=facTex(br),mk=l=>{const t=bt.clone();t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(1,Math.round(l/.45)),Math.max(1,Math.round(h/1.4)));t.needsUpdate=true;return new T.MeshStandardMaterial({map:t,roughness:.85})},tp=mat(0x555a66,.1,.9);return new T.Mesh(new T.BoxGeometry(w,h,d),[mk(d),mk(d),tp,tp,mk(w),mk(w)])}
const slate=mat(0x3b4558,.25,.55);
function roof(w,d,h,x,y,z){const g=new T.CylinderGeometry(.5,.7071,1,4);g.rotateY(.7854);const r=mesh(g,slate,x,y+h/2,z);r.scale.set(w+.14,h,d+.14);return r}
function tree(x,z,y0){return group([mesh(new T.CylinderGeometry(.05,.06,.25,8),wood,0,.12),mesh(new T.ConeGeometry(.28,.8,16),mat(0x2f5a2a,0,.9),0,.6)],x,y0,z)}
function mkVersailles(){const y=-1.15,L=[],st=mat(0xe6dbc2,.05,.8),put=(m,x,yy,z)=>{m.position.set(x,yy,z);L.push(m);return m};
L.push(mesh(new T.BoxGeometry(11.6,.2,8.6),gold,0,y-.1,.6),mesh(new T.PlaneGeometry(11.2,8.2),mat(0xcbbf9f,0,.95),0,y+.002,.6,-1.5708));
put(wall(7.6,1.7,1.7),0,y+.85,-2.3);L.push(roof(7.6,1.7,.7,0,y+1.7,-2.3));
[-1,1].forEach(s=>{put(wall(1.3,1.35,4.3),s*3.65,y+.675,-.2);L.push(roof(1.3,4.3,.55,s*3.65,y+1.35,-.2));put(wall(1.2,1.5,1.5),s*2.35,y+.75,.45);L.push(roof(1.2,1.5,.5,s*2.35,y+1.5,.45));
put(mesh(new T.CylinderGeometry(.03,.03,.5,8),gold),s*3.65,y+1.95,-.2);for(let k=0;k<5;k++)put(mesh(new T.SphereGeometry(.05,8,6),gold),s*3.65,y+1.4,-2+k*.9);
put(mesh(new T.BoxGeometry(.2,.8,.2),st),s*1.3,y+.4,2.3);put(mesh(new T.SphereGeometry(.1,12,10),gold),s*1.3,y+.9,2.3)});
put(wall(2.6,1.55,1.4,true),0,y+.775,-.75);L.push(roof(2.6,1.4,.55,0,y+1.55,-.75));put(mesh(new T.BoxGeometry(2.6,.04,.04),gold),0,y+2.1,-.75);
put(mesh(new T.BoxGeometry(1.1,.05,.3),gold),0,y+.85,.1);for(let k=0;k<8;k++)put(mesh(new T.CylinderGeometry(.012,.012,.18,6),gold),-.5+k*.143,y+.95,.2);
const cc=document.createElement('canvas');cc.width=cc.height=128;const q=cc.getContext('2d');for(let i=0;i<4;i++)for(let j=0;j<4;j++){q.fillStyle=(i+j)%2?'#202020':'#eeeeee';q.fillRect(i*32,j*32,32,32)}
put(mesh(new T.PlaneGeometry(2.4,1.5),new T.MeshStandardMaterial({map:ctex(cc),roughness:.3,metalness:.2}),0,0,0,-1.5708),0,y+.012,.85);
put(wall(1.1,2.2,1.6),4.2,y+1.1,-2.4);L.push(roof(1.1,1.6,1.2,4.2,y+2.2,-2.4));put(mesh(new T.ConeGeometry(.12,.9,8),gold),4.2,y+3.8,-2.4);
for(let x=-3;x<=3.001;x+=.14){if(Math.abs(x)<1.25&&Math.abs(Math.abs(x)-1.25)<.001)continue;put(mesh(new T.CylinderGeometry(.012,.012,.55,6),gold),x,y+.28,2.3);put(mesh(new T.ConeGeometry(.03,.09,6),gold),x,y+.6,2.3)}
put(mesh(new T.BoxGeometry(6,.03,.03),gold),0,y+.25,2.3);put(mesh(new T.BoxGeometry(6,.03,.03),gold),0,y+.5,2.3);
[-1,1].forEach(s=>{put(mesh(new T.PlaneGeometry(4.4,2),mat(0x3c6a35,0,.9),0,0,0,-1.5708),s*3.1,y+.01,3.9);[0,1,2].forEach(k=>put(tree(0,0,y),s*(1.5+k*1.6),0,3.4+k*.01))});
const g=group(L);g.rotation.x=.38;g.position.y=-.2;g.userData={base:.5,still:1};return g}
B[0]=mkVersailles;
