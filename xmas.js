/* Christmas banner, Dec 2026. To remove in January: delete this file's contents (or the file and its <script> tags). */
(function(){
  if (document.getElementById('xmas-bar')) return;
  var bar = document.createElement('div');
  bar.id = 'xmas-bar';
  bar.setAttribute('role', 'note');
  bar.innerHTML = '<p>Merry Christmas and safe cycling from <b>PLUS</b> Wheels and the <b>PLUS</b> Wheels team</p>';
  var css = document.createElement('style');
  css.textContent =
    '#xmas-bar{position:relative;z-index:10001;min-height:54px;display:flex;align-items:center;justify-content:center;background:#fff;border-bottom:3px solid #FF5510;overflow:hidden;box-sizing:border-box;padding:8px 16px}' +
    '#xmas-bar::before{content:"";position:absolute;inset:0;background:url(/gsl-hero.jpg) center 50%/cover no-repeat;opacity:.3;pointer-events:none}' +
    '#xmas-bar p{position:relative;margin:0;text-align:center;color:#111214;font:700 15px/1.3 Barlow,"Helvetica Neue",Arial,sans-serif;letter-spacing:.2px;text-shadow:0 0 8px #fff,0 0 2px #fff}' +
    '#xmas-bar b{color:#FF5510;font-family:"Barlow Condensed","Arial Narrow",sans-serif;font-weight:800;font-style:italic;letter-spacing:1px;font-size:1.12em}' +
    '@media(max-width:600px){#xmas-bar{min-height:50px;padding:6px 12px}#xmas-bar p{font-size:13px}}';
  document.head.appendChild(css);
  document.body.insertBefore(bar, document.body.firstChild);
  var pt = parseFloat(getComputedStyle(document.body).paddingTop) || 0;
  if (pt) { bar.style.marginTop = -pt + 'px'; bar.style.marginBottom = pt + 'px'; }
  var hd = document.querySelector('header');
  if (hd && getComputedStyle(hd).position === 'fixed') {
    var place = function(){ hd.style.top = Math.max(0, bar.offsetHeight - window.scrollY) + 'px'; };
    place();
    window.addEventListener('scroll', place, {passive: true});
    window.addEventListener('resize', place);
  }
})();
