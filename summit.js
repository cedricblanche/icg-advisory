(function(){
// Engraved rosette: interlaced guilloche bands around an eight-point star
function band(n,base,amp,k,w,o){var s='';for(var j=0;j<k;j++){var d='';for(var i=0;i<=720;i++){var t=i*Math.PI/360,r=490*(base+amp*Math.cos(n*t+j*2*Math.PI/k));d+=(i?'L':'M')+(r*Math.cos(t)).toFixed(1)+' '+(r*Math.sin(t)).toFixed(1)}s+='<path d="'+d+'Z" stroke="currentColor" stroke-width="'+w+'" opacity="'+o+'"/>'}return s}
function star(r,step,w){var d='';for(var i=0;i<16;i++){var a=i*step*Math.PI/8;d+='M'+(r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1)+'L'+(r*Math.cos(a+step*Math.PI/8)).toFixed(1)+' '+(r*Math.sin(a+step*Math.PI/8)).toFixed(1)}return '<path d="'+d+'" stroke="currentColor" stroke-width="'+w+'"/>'}
var art=band(48,.955,.035,6,.8,.9)+band(16,.79,.115,12,.8,.8)+band(8,.52,.15,14,.8,.8)+star(196,6,.9)+star(196,4,.9)+star(326,5,.6)+band(16,.13,.05,8,.8,.9);
document.querySelectorAll('.rosette').forEach(function(s){s.innerHTML=art});
var m=document.querySelector('.menu'),n=document.getElementById('nav');
m.onclick=function(){m.setAttribute('aria-expanded',n.classList.toggle('open'))};
n.onclick=function(e){if(e.target.tagName==='A'){n.classList.remove('open');m.setAttribute('aria-expanded',false)}};
var f=document.getElementById('enquiryForm');if(!f)return;var s=f.querySelector('.status');
f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button');b.disabled=true;s.textContent=f.dataset.sending;
fetch(f.getAttribute('action'),{method:'POST',body:new FormData(f)}).then(function(r){return r.json()}).then(function(d){if(!d.ok)throw 0;f.reset();s.textContent=f.dataset.sent}).catch(function(){s.textContent=f.dataset.failed}).then(function(){b.disabled=false})});
})();
