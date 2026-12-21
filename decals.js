/* Decal colour choice: Black (default) or White. Adds the choice to WhatsApp order messages. */
(function(){
  var css='.decal-pick{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}.decal-pick .dl{font-size:10px;font-weight:900;letter-spacing:2px;text-transform:uppercase;color:#888}.decal-pick button{padding:7px 14px;font-size:10px;font-weight:900;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;border:2px solid #111;background:#fff;color:#111;font-family:inherit}.decal-pick button[aria-pressed="true"]{background:#111;color:#fff}.decal-pick button.w[aria-pressed="true"]{background:#fff;color:#111;border-color:#FF6600}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function isOrder(a){
    if(a.closest('footer'))return false;
    var m=a.href.match(/[?&]text=([^&]*)/);if(!m)return false;
    var t;try{t=decodeURIComponent(m[1]);}catch(e){return false;}
    return /wheel/i.test(t);
  }
  function extras(a){
    var box=a.closest('.product-card'),i=0;
    if(!box){box=a.parentNode;while(box&&box!==document.body&&!box.querySelector('.total-price')&&i<3){box=box.parentNode;i++;}}
    if(!box||box===document.body||!box.querySelector('.total-price'))return '';
    var ups=[];
    Array.prototype.forEach.call(box.querySelectorAll('input[type=checkbox]:checked'),function(c){
      var l=c.id&&box.querySelector('label[for="'+c.id+'"]');if(l)ups.push(l.textContent.trim());
    });
    if(!ups.length)return '';
    return ' Upgrades: '+ups.join(', ')+'. Total: '+box.querySelector('.total-price').textContent.trim()+'.';
  }
  function setLink(a,colour){
    if(!a.dataset.baseHref)a.dataset.baseHref=a.href;
    a.dataset.decal=colour;
    var b=a.dataset.baseHref;
    a.href=b.replace(/([?&]text=)([^&]*)/,function(_,p,t){var d;try{d=decodeURIComponent(t);}catch(e){d='';}return p+t+encodeURIComponent((/[.!?]\s*$/.test(d)?' ':'. ')+'Decals: '+colour+'.'+extras(a));});
  }
  function syncPhoto(c){var b=Array.prototype.filter.call(document.querySelectorAll('.product-image button'),function(x){return x.textContent.trim().toLowerCase()===c.toLowerCase();})[0];if(b)b.click();}
  function picker(links){
    var d=document.createElement('div');d.className='decal-pick';
    d.innerHTML='<span class="dl">Decals</span><button type="button" class="b" aria-pressed="true">Black</button><button type="button" class="w" aria-pressed="false">White</button>';
    var bs=d.querySelectorAll('button');
    function choose(i,fromClick){bs.forEach(function(x,j){x.setAttribute('aria-pressed',i===j?'true':'false');});links.forEach(function(a){setLink(a,i?'White':'Black');});if(fromClick)syncPhoto(i?'White':'Black');}
    bs[0].onclick=function(){choose(0,1)};bs[1].onclick=function(){choose(1,1)};
    choose(0);return d;
  }
  var all=Array.prototype.filter.call(document.querySelectorAll('a[href*="wa.me/"]'),isOrder);
  if(!all.length)return;
  document.addEventListener('change',function(e){if(e.target&&e.target.type==='checkbox')all.forEach(function(a){setLink(a,a.dataset.decal||'Black');});});
  var brief=document.querySelector('.product-content .specs-brief');
  if(brief){
    var item=document.createElement('div');item.className='spec-item';
    item.appendChild(picker(all));brief.appendChild(item);return;
  }
  all.forEach(function(a){a.parentNode.insertBefore(picker([a]),a);});
})();
