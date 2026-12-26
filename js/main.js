(function(){
var $=function(s,g){return Array.prototype.slice.call((g||document).querySelectorAll(s))},Q=function(s,g){return(g||document).querySelector(s)},tinh=matchMedia('(prefers-reduced-motion: reduce)').matches||!document.body.animate,H=document.documentElement,IO='IntersectionObserver'in window;
// ===== dong ho that, dung hoat hinh ngoai man hinh =====
var kim=[Q('.kg'),Q('.kp'),Q('.ks')];function xemgio(){var n=new Date(),g=n.getSeconds(),p=n.getMinutes()+g/60,h=n.getHours()%12+p/60;[h*30,p*6,g*6].forEach(function(d,i){kim[i].setAttribute('transform','rotate('+d.toFixed(1)+')')})}xemgio();if(!tinh)setInterval(function(){if(Q('.hero').nhin!==false&&!document.hidden)xemgio()},1000);
if(IO){var im=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('ngung',!e.isIntersecting);e.target.nhin=e.isIntersecting})},{rootMargin:'60px'});$('.hero,.khaylon,.khungchup,footer').forEach(function(s){im.observe(s)})}
// ===== mat meo theo chuot =====
var mx=innerWidth/2,my=0,cho2=0,mat=$('.ng').map(function(e){return[e,e.closest('.hero,.khungchup')]});
function nhin(){cho2=0;mat.filter(function(m){return m[1].nhin!==false}).map(function(m){var r=m[0].parentNode.getBoundingClientRect(),x=mx-r.left-r.width/2,y=my-r.top-r.height/2,d=Math.hypot(x,y)||1,k=Math.min(1,d/110);return[m[0],x/d*k*5,y/d*k*4]}).forEach(function(m){m[0].style.transform='translate('+m[1].toFixed(1)+'px,'+m[2].toFixed(1)+'px)'})}
// ===== anh phoi day: con lac, gio nhe va luong gio tu con tro =====
var hero=Q('.hero'),treo=$('.anhtreo').map(function(e,i){return{e:e,a:0,v:0,p:i*1.7}}),luc=0,chay=0,ox=null;
function gio2(t){var dt=Math.min(.033,(t-luc)/1000||.016);luc=t;treo.forEach(function(m){m.v+=(-34*m.a-1.5*m.v+Math.sin(t/1300+m.p)*1.1)*dt;m.a+=m.v*dt;m.e.style.transform='rotate('+m.a.toFixed(4)+'rad)'});chay=hero.nhin===false?0:requestAnimationFrame(gio2)}
function batgio(){if(!tinh&&!chay&&hero.nhin!==false){luc=performance.now();chay=requestAnimationFrame(gio2)}}
if(!tinh){batgio();addEventListener('scroll',batgio,{passive:true});
  addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;if(!cho2)cho2=requestAnimationFrame(nhin);if(ox!==null&&hero.nhin!==false){var d=e.clientX-ox;if(d)treo.forEach(function(m){var r=m.e.offsetParent.getBoundingClientRect(),x=r.left+m.e.offsetLeft,y=r.top+m.e.offsetTop+90,k=Math.hypot(e.clientX-x,e.clientY-y);if(k<150)m.v=Math.max(-3,Math.min(3,m.v-d*.028*(1-k/150)))})}ox=e.clientX},{passive:true})}
// ===== keo day den =====
var ct=Q('.congtac'),keo=null;
function den(){var s=document.body.classList.toggle('sang');ct.setAttribute('aria-pressed',s);ct.setAttribute('aria-label',s?'Kéo dây tắt đèn':'Kéo dây bật đèn');if(!tinh){ct.firstChild.animate([{transform:'none'},{transform:'translateY(16px)',offset:.3},{transform:'translateY(-4px)',offset:.7},{transform:'none'}],{duration:420,easing:'ease-out'});treo.forEach(function(m,i){m.v+=(i%2?1:-1)*.5})}}
ct.addEventListener('click',den);
// ===== chu ten lay net nhu ong kinh =====
var h1=Q('h1'),ten=h1.textContent;h1.setAttribute('aria-label',ten);h1.innerHTML=ten.split(' ').map(function(w){return'<span class="w" aria-hidden="true">'+w.split('').map(function(c){return'<span class="c">'+c+'</span>'}).join('')+'</span>'}).join(' ');
if(!tinh){$('.c',h1).forEach(function(c,i){c.animate([{filter:'blur(16px)',opacity:0,transform:'scale(1.35)'},{filter:'blur(5px)',opacity:1,transform:'scale(.95)',offset:.6},{filter:'blur(0)',opacity:1,transform:'none'}],{duration:1100,delay:250+i*60,fill:'backwards',easing:'ease-out'})});
  $('.tua>p').forEach(function(e,i){e.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:600,delay:1100+i*160,fill:'backwards',easing:'ease-out'})});
  $('.anhtreo .giay').forEach(function(g,i){g.animate([{transform:'translateY(-260px)'},{transform:'translateY(8px)',offset:.75},{transform:'none'}],{duration:650,delay:i*110,fill:'backwards',easing:'ease-out'});setTimeout(function(){treo[i].v+=(i%2?1:-1)*1.3},500+i*110)});
  var bui=Q('.bui'),BU=[];for(var i=0;i<(innerWidth<700?8:16);i++){var b=document.createElement('i'),s=3+Math.random()*4,x=innerWidth*(.2+Math.random()*.6),y=hero.clientHeight*(.3+Math.random()*.6);b.style.width=b.style.height=s+'px';bui.appendChild(b);BU.push(b.animate([{transform:'translate('+x+'px,'+y+'px)',opacity:0},{opacity:.8,offset:.4},{transform:'translate('+(x+(Math.random()-.5)*220)+'px,'+(y-120-Math.random()*160)+'px)',opacity:0}],{duration:7000+Math.random()*7000,delay:-Math.random()*14000,iterations:Infinity}))}
  if(IO)new IntersectionObserver(function(e){BU.forEach(function(a){e[0].isIntersecting?a.play():a.pause()});if(e[0].isIntersecting){hero.nhin=true;batgio()}else hero.nhin=false}).observe(hero)}
// ===== rua anh chan dung =====
function rua(){if(tinh)return;var o={duration:4200,fill:'backwards',easing:'linear'};Q('.p1').animate([{opacity:1},{opacity:1,offset:.12},{opacity:.55,offset:.5},{opacity:0}],o);Q('.p2').animate([{opacity:1},{opacity:1,offset:.45},{opacity:0}],o);Q('.anhrua img').animate([{filter:'contrast(.2) brightness(1.5) sepia(1)'},{filter:'contrast(.7) brightness(1.1) sepia(1)',offset:.55},{filter:'contrast(1) brightness(1) sepia(0)'}],o)}
Q('#rua').addEventListener('click',rua);
if(IO&&!tinh){var ir=new IntersectionObserver(function(e){if(e[0].isIntersecting){ir.disconnect();rua()}},{threshold:.35});ir.observe(Q('.nuoc'))}
// ===== hien khi cuon, anh hien dan nhu trong khay thuoc =====
if(!tinh&&IO){var ds=$('.to>header,.bon>section,figure,.nguon,.the,.gtc>*,.cuon,.cuoi>div,.bc,.chupc,.mayngam,.sosanh'),hien=function(e,tre){if(!e.classList.contains('an'))return;e.classList.remove('an');var th=e.matches('.the');if(e.matches('figure')){e.classList.add('hien');Q('.mo',e).style.setProperty('animation-delay',tre+'ms')}e.animate(th?[{opacity:0,transform:'rotate(14deg) translateY(-40px)'},{opacity:1,transform:'rotate(-5deg)',offset:.55},{transform:'rotate(2deg)',offset:.8},{transform:'none'}]:[{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:th?1100:560,delay:tre||0,fill:'backwards',easing:'cubic-bezier(.2,.7,.3,1)'})},
  io=new IntersectionObserver(function(es){var k=0;es.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);hien(x.target,k++*80)}})},{rootMargin:'0px 0px -6% 0px'});ds.forEach(function(e){if(e.getBoundingClientRect().top>innerHeight*.9){e.classList.add('an');io.observe(e)}});
  var het=0;addEventListener('scroll',function(){clearTimeout(het);het=setTimeout(function(){$('.an').forEach(function(e){if(e.getBoundingClientRect().top<innerHeight*.92){io.unobserve(e);hien(e,0)}})},140)},{passive:true});addEventListener('beforeprint',function(){$('.an').forEach(function(e){e.classList.remove('an')})})}
// ===== khau do khep mo khi chuyen phan =====
var kh=Q('.khau'),la=$('i',kh),ban=0;
$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(ev){var h=a.getAttribute('href'),d=h==='#'?document.body:Q(h);if(tinh||ban||a.classList.contains('bo')||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;ev.preventDefault();ban=1;kh.style.visibility='visible';var R=Math.hypot(innerWidth,innerHeight)/2+30,q=function(r,g){return function(i){return'rotate('+(i*45+g)+'deg) translateY('+r+'px)'}},mo=q(R,0),dg=q(0,60),mo2=q(R,120),tg='cubic-bezier(.6,0,.4,1)',cuoi;
  la.forEach(function(l,i){cuoi=l.animate([{transform:mo(i)},{transform:dg(i)}],{duration:330,easing:tg,fill:'forwards'})});
  cuoi.onfinish=function(){H.style.scrollBehavior='auto';if(h==='#')scrollTo(0,0);else d.scrollIntoView();H.style.scrollBehavior='';history.pushState(null,'',h==='#'?location.pathname:h);if(h!=='#'){d.setAttribute('tabindex','-1');d.focus({preventScroll:true});d.style.outline='none'}cuon();var z;la.forEach(function(l,i){z=l.animate([{transform:dg(i)},{transform:mo2(i)}],{duration:430,easing:tg,fill:'forwards'})});z.onfinish=function(){kh.style.visibility='hidden';ban=0}}})});
// ===== thanh dieu huong, cuon phim =====
var nav=$('.thanh nav>a'),so=$('.so a'),tien=Q('.tien'),phim=Q('.cuonphim>div'),cho=0;
function cuon(){cho=0;var y=innerHeight*.35,T=nav.concat(so).map(function(a){return Q(a.getAttribute('href')).getBoundingClientRect().top}),j=-1,i=-1,r=phim.parentNode.getBoundingClientRect();if(T[1]<=y)j=1;else{for(var k=0;k<6;k++)if(T[k+2]<=y)i=k;if(i<0&&T[0]<=y)j=0}
  tien.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,H.scrollHeight-innerHeight))+')';if(!tinh&&r.bottom>0&&r.top<innerHeight)phim.style.transform='translate3d('+(-420+(r.top/innerHeight)*380).toFixed(1)+'px,0,0)';
  nav.forEach(function(a,k){a.classList.toggle('dang',k===j)});so.forEach(function(a,k){a.classList.toggle('dang',k===i);if(k===i)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
addEventListener('scroll',function(){if(!cho)cho=requestAnimationFrame(cuon)},{passive:true});addEventListener('resize',cuon);cuon();
// ===== so sanh anh sang =====
var ss=Q('.ss');Q('input',ss).addEventListener('input',function(){ss.style.setProperty('--v',this.value+'%')});
// ===== chup thu =====
var F=['1.4','2','2.8','4','5.6','8','11','16'],BL=[9,6.5,4.6,3.2,2.1,1.2,.6,0],kd=Q('#kd'),kc=Q('.khungchup'),roi=Q('.roi');
function khau(){Q('#kdso').textContent='f/'+F[kd.value];kd.setAttribute('aria-valuetext','f/'+F[kd.value]);kc.style.setProperty('--b',BL[kd.value]+'px')}kd.addEventListener('input',khau);khau();
Q('#bam').addEventListener('click',function(){var c=kc.cloneNode(true),t=document.createElement('div'),g=(Math.random()-.5)*16;c.style.setProperty('--b',BL[kd.value]*.3+'px');$('.ngam,.chop',c).forEach(function(e){e.remove()});c.classList.add('ngung');t.className='tam';t.appendChild(c);t.appendChild(document.createTextNode('f/'+F[kd.value]));t.style.transform='rotate('+g+'deg)';roi.appendChild(t);while(roi.children.length>4)roi.firstChild.remove();
  if(!tinh){Q('.chop',kc).animate([{opacity:1},{opacity:0}],{duration:420});t.animate([{transform:'translate(-40px,-260px) rotate(-30deg) scale(.6)',opacity:0},{transform:'translate(0,10px) rotate('+(g+5)+'deg)',opacity:1,offset:.75},{transform:'rotate('+g+'deg)'}],{duration:620,easing:'ease-out'});c.animate([{filter:'brightness(.15) sepia(1)'},{filter:'none'}],{duration:1900})}});
// ===== xem bao cao, phong to anh =====
var d=Q('#xem'),k=Q('.khung',d);
function mo(n,ds,mot){Q('#xem-ten').textContent=n;k.textContent='';k.classList.toggle('mot',mot);ds.forEach(function(s,i){var im=new Image();im.alt=mot?n:n+', trang '+(i+1);if(!mot){im.width=1100;im.height=1556;im.loading=i>1?'lazy':'eager'}im.src=s;k.appendChild(im)});H.style.overflow='hidden';d.showModal();k.scrollTop=0;if(!tinh)d.animate([{opacity:0,transform:'translateY(40px) scale(.96)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.8,.3,1)'})}
$('[data-bao]').forEach(function(b){b.addEventListener('click',function(){var ds=[];for(var p=1;p<=+b.dataset.trang;p++)ds.push('assets/trang/b'+b.dataset.bao+'-'+p+'.webp');mo('Báo cáo Bài '+b.dataset.bao,ds,false)})});
$('[data-anh]').forEach(function(b){b.addEventListener('click',function(){mo(Q('img',b).alt,[b.dataset.anh],true)})});
Q('#dong').addEventListener('click',function(){d.close()});d.addEventListener('click',function(e){if(e.target===d)d.close()});d.addEventListener('close',function(){H.style.overflow='';k.textContent=''});
})();
