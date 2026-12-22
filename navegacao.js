(function(){
const $=id=>document.getElementById(id),err=m=>{$('err').textContent=m;$('err').style.display='block'};
addEventListener('error',e=>err('Erro: '+e.message));
if(!window.THREE){err('Three.js não carregou (three.min.js).');return}
const T=THREE,ROM=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'],wide=()=>innerWidth>800;
let R,S,C,stage,model,dust,t0=0,i=0,drag=0,busy=false,mx=0;
try{R=new T.WebGLRenderer({canvas:$('c'),antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
S=new T.Scene();S.fog=new T.Fog(0x0d0705,12,42);C=new T.PerspectiveCamera(40,1,.1,50);C.position.set(0,.5,9);
S.add(new T.AmbientLight(0xffe2b0,.3));{const pm=new T.PMREMGenerator(R),es=new T.Scene();es.add(new T.Mesh(new T.BoxGeometry(24,24,24),new T.MeshBasicMaterial({color:0x2a1a10,side:T.BackSide})));
[[0,10,0,0xffe0a8],[-9,3,6,0xffc070],[9,2,-5,0xb8334a],[0,0,10,0xffd9a0]].forEach(p=>{const m=new T.Mesh(new T.BoxGeometry(7,.5,7),new T.MeshBasicMaterial({color:p[3]}));m.material.color.multiplyScalar(5);m.position.set(p[0],p[1],p[2]);es.add(m)});S.environment=pm.fromScene(es).texture}
[[0xffd488,1.8,-3,5,6],[0xb8334a,.8,5,-2,4]].forEach(a=>{const l=new T.PointLight(a[0],a[1],40);l.position.set(a[2],a[3],a[4]);S.add(l)});
const sp=new T.SpotLight(0xffe0a0,1.2,30,.5,.6);sp.position.set(2,8,5);sp.castShadow=true;sp.shadow.mapSize.set(1024,1024);sp.shadow.bias=-.0004;sp.target.position.set(2.3,-1,0);S.add(sp,sp.target);
S.add(backdrop());stage=new T.Group();S.add(stage);
stage.add(group([mesh(new T.CylinderGeometry(1.9,2.2,.25,48),gold,0,-2.5),mesh(new T.TorusGeometry(2,.03,8,64),gold,0,-2.36,0,1.5708)]));stage.children[0].traverse(o=>o.receiveShadow=true);
const n=300,pos=new Float32Array(n*3);for(let k=0;k<n*3;k++)pos[k]=(Math.random()-.5)*(k%3==2?10:22);
const gm=new T.BufferGeometry();gm.setAttribute('position',new T.BufferAttribute(pos,3));
dust=new T.Points(gm,new T.PointsMaterial({color:0xe8c66e,size:.05,transparent:true,opacity:.6}));S.add(dust);
}catch(e){err('WebGL indisponível: os modelos 3D não podem ser mostrados.');R=null}
function place(){if(!R)return;R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();C.updateMatrixWorld();
const a=$('art');if(!model||!model.userData.art||!a.dataset.ok)return;const u=model.userData.art,s=stage.scale.x;
const P=(x,y)=>{const v=new T.Vector3(stage.position.x+x*s,stage.position.y+y*s,.05*s).project(C);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};
const p1=P(-u.hw,u.hh),p2=P(u.hw,-u.hh);Object.assign(a.style,{left:p1[0]+'px',top:p1[1]+'px',width:(p2[0]-p1[0])+'px',height:(p2[1]-p1[1])+'px'})}
function tryGLB(n){const c=MODELS[n];if(!R||!T.GLTFLoader)return;
new T.GLTFLoader().load(c.file,g=>{if(n!=i)return;const o=g.scene,bb=new T.Box3().setFromObject(o),sz=bb.getSize(new T.Vector3()),ct=bb.getCenter(new T.Vector3());o.position.sub(ct);
const m=new T.Group();m.add(o);m.userData={base:3.6/Math.max(sz.x,sz.y,sz.z,.001)*(c.scale||1),rot:c.rot||0};m.position.y=c.y||0;
stage.remove(model);model=m;stage.add(m);m.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});t0=performance.now();$('art').style.display='none';$('badge').textContent='Modelo próprio: '+c.file},undefined,()=>{})}
function apply(n,keep){i=n;drag=0;const d=SLIDES[i],c=MODELS[i];
if(R){if(model)stage.remove(model);model=B[i]();model.userData.base=model.userData.base||(model.userData.art?.9:1);stage.add(model);model.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});
stage.scale.setScalar(wide()?1:.6);stage.position.set(wide()?2.3:0,wide()?0:-1.5,0);t0=keep?-9e9:performance.now();place();tryGLB(i)}
$('txt').innerHTML='<h1>'+d.t+'</h1><h2>'+d.s+'</h2><div class="orn"></div><ul>'+d.b.map((x,k)=>'<li style="animation-delay:'+(keep?0:.3+k*.45)+'s">'+x+'</li>').join('')+'</ul>';
$('roman').textContent=ROM[i];$('bar').style.width=(i+1)/SLIDES.length*100+'%';$('notes').textContent=d.n;$('count').textContent=String(i+1).padStart(2,'0')+' / '+SLIDES.length;$('by').style.display=i==0?'block':'none';$('txt').className=i==0?'cover':'';
$('badge').textContent='Modelo base · para trocar: '+c.file;
[...$('dots').children].forEach((e,k)=>e.className=k==i?'on':'');
const a=$('art');a.style.display='none';delete a.dataset.ok;
if(IMAGES[i]&&model&&model.userData.art){const Ls=[].concat(IMAGES[i]);let k=0;a.onload=()=>{a.dataset.ok=1;place();a.style.display='block'};a.onerror=()=>{k++;if(Ls[k])a.src=Ls[k];else a.style.display='none'};a.src=Ls[0]}
history.replaceState(null,'','#'+(i+1))}
function go(n){n=Math.max(0,Math.min(SLIDES.length-1,n));if(n!=i)apply(n)}
$('dots').innerHTML=SLIDES.map((_,k)=>'<i data-k="'+k+'"></i>').join('');
$('dots').onclick=e=>{if(e.target.dataset.k)go(+e.target.dataset.k)};
$('p').onclick=()=>go(i-1);$('x').onclick=()=>go(i+1);
$('nt').onclick=()=>{const n=$('notes');n.style.display=n.style.display=='block'?'none':'block'};
addEventListener('keydown',e=>{const k=e.key;if($('start').style.display!='none'){$('start').onclick();return}if(k=='ArrowRight'||k==' '||k=='PageDown')go(i+1);if(k=='ArrowLeft'||k=='PageUp')go(i-1);if(k=='Home')go(0);if(k=='End')go(SLIDES.length-1);
if(k=='n'||k=='N')$('nt').onclick();if(k=='f'||k=='F')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()});
let dn=false,lx=0,sx=0;
addEventListener('pointerdown',e=>{sx=e.clientX;if(e.target.id=='c'){dn=true;lx=e.clientX}});addEventListener('pointerup',()=>dn=false);
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;if(dn){drag+=(e.clientX-lx)*.01;lx=e.clientX}});
addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>90&&Math.abs(drag)<.3)go(i+(d<0?1:-1))});
addEventListener('resize',()=>apply(i,true));
(function loop(){requestAnimationFrame(loop);if(!R||!model)return;const t=performance.now(),e=1-Math.pow(1-Math.min(1,(t-t0)/1200),3),u=model.userData;
model.scale.setScalar((u.base||1)*e);
model.rotation.y=u.art?0:(u.fixed?0:(u.still?Math.sin(t/2500)*.15:(t-t0)/4000)+(1-e)*2)+drag+(u.rot||0);
C.position.x+=((u.art?0:mx*.6)-C.position.x)*.05;dust.rotation.y+=.0006;R.render(S,C)})();
apply(0);$('start').onclick=()=>{$('curtain').className='';$('start').style.display='none'};
})();
