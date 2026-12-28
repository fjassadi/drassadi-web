(function(){var h=document.querySelector('header.nav');if(!h)return;var nav=h.querySelector('.navlinks');var b=h.querySelector('.menu');
if(!b){b=document.createElement('button');b.className='menu';b.setAttribute('aria-label','Abrir menú');b.setAttribute('aria-expanded','false');b.textContent='☰';h.insertBefore(b,nav);}
if(!b.dataset.listo){b.dataset.listo='1';b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',String(o));b.textContent=o?'×':'☰'});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='☰'})});}
var clean=function(p){return p.replace(/\.html$/,'').replace(/\/index$/,'/').replace(/(.)\/$/,'$1')};
var here=clean(location.pathname);nav.querySelectorAll('a').forEach(function(a){var p=(a.getAttribute('href')||'').split('#')[0];if(p&&p!=='/'&&clean(p)===here)a.setAttribute('aria-current','page')});})();
