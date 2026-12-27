(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!still&&'IntersectionObserver' in window){
 var sel='.hero-copy,.hero-visual,.hero-base,.section-heading>*,.service-card,.service-detail,.about-photo,.about-copy,.value-grid>*,.feature-grid>*,.gallery-item,.page-intro .container,.contact-grid>*,.contact-image,.visit-note .container>*,.cta-inner>*,.footer-grid>*,.chips>*,.split>*,.timeline>div,.bento>*,.faq details,.c-cards>a,.c-form>*,.flow>article,.gtable>a,.mosaic>figure,.phases>article,.locate>*,.ticklist li,.tiles>a,.rows>a,.panels,.list li,.steps>div,.overlap>*,.values>div,.days>figure,.meetbox>*,.showcase .container,.xs>.container>h2,main .section>.container>.eyebrow,main .section>.container>h2';
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);el.classList.add('in');
  setTimeout(function(){el.classList.remove('rv','rv-r','in')},1100);});},{threshold:.08});
 document.querySelectorAll(sel).forEach(function(el){var i=Array.prototype.indexOf.call(el.parentNode.children,el);el.classList.add('rv');if(i%2)el.classList.add('rv-r');io.observe(el);});
}
var nav=document.querySelector('.mobile-nav');
if(nav){var links=[].slice.call(nav.querySelectorAll('a'));links.forEach(function(a,i){a.addEventListener('click',function(e){
 if(still||e.ctrlKey||e.metaKey||a.classList.contains('active'))return;e.preventDefault();links.forEach(function(x){x.classList.remove('active')});a.classList.add('active');
 nav.style.setProperty('--x',(10+i*20)+'%');setTimeout(function(){location.href=a.getAttribute('href')},380);});});
 addEventListener('pageshow',function(e){if(e.persisted)location.reload()});}
var f=document.getElementById('enquiry');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
 window.open('https://wa.me/919717227430?text='+encodeURIComponent('Name: '+d.get('name')+'\nMachine model: '+(d.get('model')||'-')+'\nService: '+d.get('service')+'\nProblem: '+d.get('msg')),'_blank');});
var items=[].slice.call(document.querySelectorAll('.gallery-item'));
if(!items.length)return;
var d=document.createElement('dialog');d.className='photo-dialog';
d.innerHTML='<h2></h2><img alt=""><div class="viewer-controls"><button class="btn" data-a="p">Previous</button><button class="btn" data-a="c">Close</button><button class="btn" data-a="n">Next</button></div>';
document.body.appendChild(d);var n=0;
function show(i){n=(i+items.length)%items.length;var im=items[n].querySelector('img');d.querySelector('img').src=im.src;d.querySelector('img').alt=im.alt;d.querySelector('h2').textContent=im.alt;}
items.forEach(function(b,i){b.addEventListener('click',function(){show(i);d.showModal();});});
d.addEventListener('click',function(e){var a=e.target.getAttribute('data-a');if(a==='p')show(n-1);else if(a==='n')show(n+1);else if(a==='c'||e.target===d)d.close();});
d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1);});
})();
