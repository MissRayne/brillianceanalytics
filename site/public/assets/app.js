/* ============================================================
   Brilliance Analytics — shared config + chrome injector
   ============================================================ */
window.BT = {
  brand: "Brilliance Analytics",
  site: "https://brillianceanalytics.com",
  worker: "https://brillianceanalytics-mail.brillianceonline.workers.dev",
  whatsapp: "",                         // WhatsApp Business number for the Contact page; leave "" to hide it
  phone: "1-888-872-9885", // toll-free line (RingCentral, live Dec 11 2026)
  phoneHref: "tel:+18888729885",
    telegram: "/telegram", // goes to the Telegram bot (see _redirects)

  /* ============================================================
     EDIT HERE to change these statements EVERYWHERE on the site.
     Any element with data-copy="<key>" is filled from this list.
     Change the text once below and it updates on every page.
     ============================================================ */
  copy: {}
};

(function(){
  var p = location.pathname.replace(/\/index\.html$/,'/');
  function on(href){ return (href==='/' ? p==='/' : p.indexOf(href)===0) ? ' aria-current="page"' : ''; }

  var backBtn = (p==='/')
    ? ''
    : '<button class="nav-back" aria-label="Go back" onclick="if(document.referrer&&history.length>1){history.back();}else{location.href=\'/\';}return false;" style="display:inline-flex;align-items:center;gap:4px;min-height:40px;padding:0 12px;margin-right:4px;border:1px solid #cfe0e6;background:#fff;color:#0b6c85;border-radius:999px;font:inherit;font-weight:700;font-size:.9rem;cursor:pointer">&larr; Back</button>';

  var header =
  '<header class="nav">'
  + '<div class="wrap nav-inner">'
  +   backBtn
  +   '<a href="/" class="brand" aria-label="Brilliance Analytics home">'
  +     '<img src="/img/wordmark.png" alt="Brilliance Analytics" class="navlogo">'
  +   '</a>'
  +   '<a href="/order/" class="nav-order nav-center">Order a test</a>'
  +   '<div class="nav-right">'
  +     '<nav class="nav-links" aria-label="Primary">'
  +       '<a href="/verify/"'+on('/verify')+'>Verify a COA</a>'
  +     '</nav>'
  +     '<button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">☰</button>'
  +   '</div>'
  + '</div>'
  + '<div class="nav-drawer" id="navDrawer" hidden>'
  +   '<a href="/account"><b>My account</b> (client login)</a>'
  +   '<a href="/order/">Order a test</a>'
  +   '<a href="/how-it-works/#pricing">Pricing</a>'
  +   '<a href="/verify/">Verify a COA</a>'
  +   '<a href="/coa/EXAMPLE" target="_blank" rel="noopener">See an example certificate</a>'
  +   '<a href="/program/">Partner Program (sellers)</a>'
  +   '<a href="/certificate-opportunity/">Earn with certificates</a>'
  +   '<a href="/how-it-works/">How it works</a>'
  +   '<a href="/standard/">The Brilliance Analytics Standard</a>'
  +   '<a href="/standards/">Qualification standards</a>'
  +   '<a href="/partners/">Manufacturers &amp; labs</a>'
  +   '<a href="/about/">About &amp; methods</a>'
  +   '<a href="/faq/">FAQ</a>'
  +   '<a href="/contact/">Contact us</a>'
  +   '<a href="'+BT.worker+'/admin" style="opacity:.7;font-size:.9em">Back office (owner)</a>'
  + '</div>'
  + '</header>';

  var footer =
  '<footer class="bfoot"><div class="bwrap"><div class="bgrid">'
  + '<div class="bbrand"><div class="bscript">Brilliance</div>'
  +   '<div class="bkyb">The Brilliance Analytics Standard&trade;</div>'
  +   '<p>Qualify. Verify. Trust. &mdash; building a higher standard for independent research-product verification, laboratory accountability, and analytical integrity. The Standard Behind the Science.</p></div>'
  + '<div><h4>Testing</h4>'
  +   '<a href="/how-it-works/">How it works</a>'
  +   '<a href="/order/">Order a test</a><a href="/how-it-works/#pricing">Pricing</a><a href="/program/">Partner Program</a><a href="/certificate-opportunity/">Earn with certificates</a><a href="/verify/">Verify a COA</a><a href="/standard/">The Brilliance Analytics Standard</a><a href="/standards/">Qualification standards</a><a href="/partners/">Manufacturers &amp; labs</a></div>'
  + '<div><h4>Company</h4>'
  +   '<a href="/about/">About &amp; methods</a>'
  +   '<a href="/faq/">FAQ</a></div>'
  + '<div><h4>Your account</h4>'
  +   '<a href="/account">Sign in to your account</a>'
  +   '<a href="/register">Create an account</a>'
  +   '<a href="'+BT.worker+'/admin">Back office (owner)</a></div>'
  + '<div><h4>Support</h4>'
  +   '<a href="/contact/">Contact us</a>'
  +   (BT.phone ? '<a href="'+BT.phoneHref+'">Call '+BT.phone+'</a>' : '')
  +   '<a href="'+BT.telegram+'" target="_blank" rel="noopener">Ask us on Telegram</a>'
  +   '<a href="/terms/">Terms of Service</a>'
  +   '<a href="/privacy/">Privacy Policy</a>'
  +   '<a href="/refunds/">Refund Policy</a>'
  +   '</div>'
  + '</div>'
  + '<p class="bnote">Every test is performed by our qualified laboratories, including labs accredited to ISO/IEC 17025 for peptide testing. '
  +   'Peptide testing services on research-use-only materials. Results describe only the sample submitted and are not medical advice, a safety endorsement, or a claim about any product.</p>'
  + '<div class="bbottom"><span>Brilliance Analytics Agency. All rights reserved.</span>'
  +   '<span>Purity &middot; Identity &middot; Content &nbsp;·&nbsp; <a href="'+BT.worker+'/admin" style="display:inline-block;background:var(--ocean-deep,#0091C7);color:#fff;padding:7px 16px;border-radius:8px;text-decoration:none;font-weight:700;font-size:13px">Owner Console</a></span></div>'
  + '</div></footer>';

  window.__BA_CHROME = { header: header, footer: footer };
   // read by the build to put the same menu and footer into each page's HTML (search crawlers)
  var mount = document.getElementById('site-header');
  if(mount) mount.outerHTML = header; else document.body.insertAdjacentHTML('afterbegin', header);
  var fmount = document.getElementById('site-footer');
  if(fmount) fmount.outerHTML = footer; else document.body.insertAdjacentHTML('beforeend', footer);

  // fill any data-copy tokens from BT.copy — edit BT.copy once to change the site everywhere
  document.querySelectorAll('[data-copy]').forEach(function(el){
    var k=el.getAttribute('data-copy');
    if(window.BT && BT.copy && BT.copy[k]!=null) el.innerHTML=BT.copy[k];
  });

  // fill any data-bt tokens (phone/email/address) placed in page copy
  document.querySelectorAll('[data-bt]').forEach(function(el){
    var k=el.getAttribute('data-bt');
    if(k==='phone'){ if(!BT.phone){ var card=el.closest('.tcard')||el; card.remove(); return; } el.textContent=BT.phone; if(el.tagName==='A')el.href=BT.phoneHref; }
  });

  var btn=document.getElementById('menuBtn'), dr=document.getElementById('navDrawer');
  if(btn&&dr){ btn.addEventListener('click',function(e){e.stopPropagation();var h=dr.hasAttribute('hidden');if(h)dr.removeAttribute('hidden');else dr.setAttribute('hidden','');btn.setAttribute('aria-expanded',h?'true':'false');});
    document.addEventListener('click',function(e){ if(!dr.hasAttribute('hidden') && !dr.contains(e.target) && e.target!==btn){ dr.setAttribute('hidden',''); btn.setAttribute('aria-expanded','false'); } }); }

  // load the self-hosted language switcher (adds the dropdown into the header on every page)
  var i18n=document.createElement('script'); i18n.src='/assets/i18n.js'; document.body.appendChild(i18n);
})();

if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});}

/* wire "example certificate" links to the worker's live example */
document.querySelectorAll('.js-example').forEach(function(a){ a.href = '/coa/EXAMPLE'; a.target='_blank'; a.rel='noopener'; });

/* first-visit source (see /assets/src.js) */
(function(){try{var s=document.createElement('script');s.src='/assets/src.js';document.head.appendChild(s);}catch(e){}})();
/* capture a referral code from ?ref= on ANY page, persist it, expose on BT */
(function(){
  try{
    var r=new URLSearchParams(location.search).get('ref');
    if(r){ localStorage.setItem('ba_ref', r); }
    window.BT.referral = localStorage.getItem('ba_ref') || '';
  }catch(e){ window.BT.referral=''; }
})();

/* point any __WORKER__ account links at the worker */
document.querySelectorAll('a[href^="__WORKER__"]').forEach(function(a){ a.href = a.getAttribute('href').replace('__WORKER__', BT.worker); });

/* image protection — block right-click save, drag-to-save and copy on photos (screenshots can't be stopped) */
(function(){
  try{
    document.addEventListener('contextmenu',function(e){ if(e.target&&e.target.tagName==='IMG'){ e.preventDefault(); return false; } },{capture:true});
    document.addEventListener('dragstart',function(e){ if(e.target&&e.target.tagName==='IMG'){ e.preventDefault(); return false; } },{capture:true});
    var s=document.createElement('style');
    s.textContent='img{-webkit-user-drag:none;-khtml-user-drag:none;-moz-user-drag:none;-o-user-drag:none;user-drag:none;-webkit-touch-callout:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}';
    document.head.appendChild(s);
  }catch(e){}
})();
