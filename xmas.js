/* Christmas banner, Dec 2026. To remove in January: delete this file's contents (or the file and its <script> tags). */
(function(){
  if (document.getElementById('xmas-bar')) return;
  var H = 38;
  var bar = document.createElement('div');
  bar.id = 'xmas-bar';
  bar.setAttribute('role', 'note');
  bar.innerHTML = '<span>Merry Christmas to all from</span><img src="/logo-plus.png" alt="PLUS" width="70" height="10"><span class="xw">Wheels</span>';
  var css = document.createElement('style');
  css.textContent = '#xmas-bar{position:relative;z-index:10001;height:' + H + 'px;display:flex;align-items:center;justify-content:center;gap:8px;background:#111214;color:#fff;border-bottom:2px solid #FF5510;font:600 14px/1 Barlow,"Helvetica Neue",Arial,sans-serif;letter-spacing:.3px;padding:0 12px;box-sizing:border-box;white-space:nowrap;overflow:hidden}' +
    '#xmas-bar img{height:13px;width:auto;display:block;transform:translateY(-1px)}' +
    '#xmas-bar .xw{color:#fff;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;font-family:"Barlow Condensed","Arial Narrow",sans-serif;font-size:16px}' +
    '@media(max-width:420px){#xmas-bar{font-size:12.5px;gap:6px}#xmas-bar img{height:11px}#xmas-bar .xw{font-size:14px}}';
  document.head.appendChild(css);
  document.body.insertBefore(bar, document.body.firstChild);
  var hd = document.querySelector('header');
  if (hd && getComputedStyle(hd).position === 'fixed') {
    var place = function(){ hd.style.top = Math.max(0, H - window.scrollY) + 'px'; };
    place();
    window.addEventListener('scroll', place, {passive: true});
  }
})();
