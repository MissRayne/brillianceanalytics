/* Dec 11 2026: 'Ask us' Telegram button on every page that loads this file (site, account, Verify, certificates); never on owner pages or in print. */
(function(){try{if(/^\/(admin|lab)(\/|$)/.test(location.pathname)||document.getElementById('ba-tg')||!document.body)return;var tg=document.createElement('a');tg.id='ba-tg';tg.href='https://brillianceanalytics.com/telegram';tg.target='_blank';tg.rel='noopener';tg.setAttribute('aria-label','Ask us on Telegram');tg.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M21.4 3.2 2.9 10.4c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.5-1.4zM9.6 14.1l-.4 4-1.4-4.6 10.2-6.4z"/></svg><span>Ask us</span>';var _bt=/^\/order(\/|$)/.test(location.pathname)?84:14;tg.style.cssText='position:fixed;right:14px;bottom:calc('+_bt+'px + env(safe-area-inset-bottom,0px));z-index:900;display:flex;align-items:center;gap:7px;background:#0091C7;color:#fff;text-decoration:none;font-weight:700;font-size:15px;font-family:inherit;padding:10px 15px;border-radius:999px;box-shadow:0 6px 18px rgba(0,80,110,.28)';var st=document.createElement('style');st.textContent='@media print{#ba-tg{display:none!important}}';document.head.appendChild(st);document.body.appendChild(tg);}catch(e){}})();
/* Brilliance Analytics — language menu.
   Adds a language drop-down to the top of every site page and shows the page in the chosen language,
   using written translations kept in /assets/i18n/<language>.json. English is the original and the official version.
   Wording that has no written translation simply stays in English. */
(function(){
  if(window.__BA_I18N) return; window.__BA_I18N = 1;
  var LANGS=[['en','English','EN'],['zh','中文','中文'],['es','Español','ES'],['pt','Português','PT'],['fr','Français','FR']];
  var HTMLLANG={en:'en',zh:'zh-Hans',es:'es',pt:'pt',fr:'fr'};
  var KEY='ba_lang', NOTE='The English version of this site is the official one.';
  var BASE=(function(){try{var c=document.currentScript;if(c&&c.src)return new URL(c.src).origin;}catch(e){}return '';})();
  function valid(v){for(var i=0;i<LANGS.length;i++)if(LANGS[i][0]===v)return true;return false;}
  function saved(){var v='';try{v=localStorage.getItem(KEY)||'';}catch(e){}return valid(v)?v:'en';}
  function save(v){try{if(v==='en')localStorage.removeItem(KEY);else localStorage.setItem(KEY,v);}catch(e){}}
  try{var q=new URLSearchParams(location.search).get('lang');if(q&&valid(q))save(q);}catch(e){}

  /* ---- how a page is cut into pieces of wording (one sentence or label each) ---- */
  var INLINE={A:1,B:1,STRONG:1,EM:1,I:1,SPAN:1,BR:1,SMALL:1,U:1,SUP:1,SUB:1,CODE:1,WBR:1,MARK:1};
  var SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1,SVG:1,IMG:1,TEXTAREA:1,CANVAS:1,IFRAME:1,VIDEO:1,AUDIO:1,OBJECT:1};
  function norm(s){return String(s==null?'':s).replace(/\s+/g,' ').trim();}
  function hasLetters(s){return /[A-Za-z]{2}/.test(s.replace(/<[^>]*>/g,' ').replace(/&[a-z#0-9]+;/gi,' '));}
  function inlineOnly(el){for(var c=el.firstElementChild;c;c=c.nextElementSibling){if(!INLINE[c.tagName])return false;if(c.querySelector&&c.querySelector('input,select,textarea,button,img,svg'))return false;if(!inlineOnly(c))return false;}return true;}
  function directText(el){for(var n=el.firstChild;n;n=n.nextSibling){if(n.nodeType===3&&norm(n.nodeValue))return true;}return false;}
  function units(root,visit){
    function emit(kind,node,key,attr){if(!key)return;visit(kind,node,key,attr);}
    function walk(el){
      if(!el||el.nodeType!==1||SKIP[el.tagName])return;
      if(el.hasAttribute('data-noi18n')||el.classList.contains('notranslate'))return;
      var as=['placeholder','title','aria-label','alt','data-label'];
      for(var i=0;i<as.length;i++)if(el.hasAttribute(as[i]))emit('attr',el,norm(el.getAttribute(as[i])),as[i]);
      if(el.tagName==='INPUT'&&/^(button|submit)$/i.test(el.type||''))emit('attr',el,norm(el.value),'value');
      if(el.tagName==='INPUT')return;
      if(el.tagName==='OPTION'){emit('html',el,norm(el.innerHTML));return;}
      if(el.tagName==='SELECT'){for(var o=el.firstElementChild;o;o=o.nextElementSibling)walk(o);return;}
      if(directText(el)&&inlineOnly(el)&&!el.querySelector('input,select,textarea,button,img,svg')){emit('html',el,norm(el.innerHTML));return;}
      for(var n=el.firstChild;n;n=n.nextSibling){
        if(n.nodeType===3){var t=norm(n.nodeValue);if(t)emit('text',n,t);}
        else if(n.nodeType===1)walk(n);
      }
    }
    var ti=document.querySelector('title');if(ti)emit('html',ti,norm(ti.innerHTML));
    var md=document.querySelector('meta[name="description"]');if(md)emit('attr',md,norm(md.getAttribute('content')),'content');
    if(root)walk(root);
  }

  /* ---- looking wording up ---- */
  var DICTS={}, D=null, cur='en', PAT=[];
  /* dates written in English ("December 4, 2026", "Dec 4, 2026", "December 2026") are shown in the chosen language */
  var MON=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
  var DRE=/\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\.? (\d{1,2}), (\d{4})\b/g;
  var MRE=/\b(January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})\b/g;
  function fmt(y,mo,d,withDay){try{return new Intl.DateTimeFormat(HTMLLANG[cur]||'en',withDay?{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}:{year:'numeric',month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(y,mo,d||1)));}catch(e){return null;}}
  function locDate(s){
    if(cur==='en'||s==null)return s;s=String(s);
    s=s.replace(DRE,function(all,m,d,y){var i=MON.indexOf(m.slice(0,3).toLowerCase());var r=i<0?null:fmt(+y,i,+d,true);return r||all;});
    s=s.replace(MRE,function(all,m,y){var i=MON.indexOf(m.slice(0,3).toLowerCase());var r=i<0?null:fmt(+y,i,1,false);return r||all;});
    return s;
  }
  function sub(repl,m){return repl.replace(/\$(\d)/g,function(_,n){return m[+n]==null?'':locDate(m[+n]);});}
  function lookup(key){
    if(!D)return null;
    if(Object.prototype.hasOwnProperty.call(D.d,key))return D.d[key];
    if(!hasLetters(key))return null;
    for(var i=0;i<PAT.length;i++){var m=PAT[i][0].exec(key);if(m)return sub(PAT[i][1],m);}
    if(/^(?:[A-Z][a-z]+\.? \d{1,2}, \d{4}|[A-Z][a-z]+ \d{4})$/.test(key)){var ld=locDate(key);if(ld!==key)return ld;}
    return null;
  }
  function joined(s){            // several known names in one line, joined with ", "
    if(!D||!D.ph||s.indexOf(', ')<0)return null;
    var names=Object.keys(D.ph).sort(function(a,b){return b.length-a.length;}),out=[],rest=s;
    while(rest){var hit=null;for(var i=0;i<names.length;i++){var n=names[i];if(rest===n||rest.indexOf(n+', ')===0){hit=n;break;}}
      if(!hit)return null;out.push(D.ph[hit]);rest=(rest===hit)?'':rest.slice(hit.length+2);}
    return out.length>1?out.join(cur==='zh'?'、':', '):null;
  }
  var ta=document.createElement('textarea');
  function plain(t){if(t.indexOf('&')<0&&t.indexOf('<')<0)return t;ta.innerHTML=t;return ta.value;}

  /* ---- putting wording into the page without replacing the page's own elements ---- */
  function allEls(node,out){for(var c=node.firstChild;c;c=c.nextSibling){if(c.nodeType===1){out.push(c);allEls(c,out);}}return out;}
  function rebuild(el,html){
    var t=document.createElement('template');t.innerHTML=html;
    var te=allEls(t.content,[]),oe=allEls(el,[]);
    if(te.length!==oe.length)return false;
    for(var i=0;i<te.length;i++)if(te[i].tagName!==oe[i].tagName)return false;
    var idx=0;
    (function fill(target,src){
      var kids=[];
      for(var c=src.firstChild;c;c=c.nextSibling){
        if(c.nodeType===3)kids.push(document.createTextNode(c.nodeValue));
        else if(c.nodeType===1){var live=oe[idx++];if(c.firstChild)fill(live,c);kids.push(live);}
      }
      while(target.firstChild)target.removeChild(target.firstChild);
      for(var k=0;k<kids.length;k++)target.appendChild(kids[k]);
    })(el,t.content);
    return true;
  }
  var H=new WeakMap(),T=new WeakMap(),A=new WeakMap(),REG=[];
  function setText(node,key){
    var st=T.get(node);if(st&&st.a===key)return;
    var t=lookup(key);if(t==null)t=joined(key);if(t==null)return;
    var raw=node.nodeValue,lead=(raw.match(/^\s*/)||[''])[0],trail=(raw.match(/\s*$/)||[''])[0];
    if(!st){st={raw:raw};REG.push(['t',node]);}else st.raw=raw;
    node.nodeValue=lead+plain(t)+trail;st.a=norm(node.nodeValue);T.set(node,st);
  }
  function getAttr(el,a){return a==='value'?el.value:el.getAttribute(a);}
  function putAttr(el,a,v){if(a==='value')el.value=v;else el.setAttribute(a,v);}
  function visit(kind,node,key,attr){
    if(kind==='text'){setText(node,key);return;}
    if(kind==='attr'){
      var m=A.get(node)||{},s=m[attr];if(s&&s.a===key)return;
      var t=lookup(key);if(t==null)return;
      if(!s){s={raw:getAttr(node,attr)};REG.push(['a',node,attr]);}else s.raw=getAttr(node,attr);
      putAttr(node,attr,plain(t));s.a=norm(getAttr(node,attr));m[attr]=s;A.set(node,m);return;
    }
    var st=H.get(node);if(st&&st.a===key)return;
    var tr=lookup(key);
    if(tr!=null&&rebuild(node,tr)){if(!st)REG.push(['h',node]);H.set(node,{k:key,a:norm(node.innerHTML)});return;}
    if(st){st.a=key;}                                  // already translated, then filled in by the page: leave it
    var w=document.createTreeWalker(node,NodeFilter.SHOW_TEXT,null),n,list=[];
    while((n=w.nextNode()))list.push(n);
    for(var i=0;i<list.length;i++){var k=norm(list[i].nodeValue);if(k)setText(list[i],k);}
  }
  function restore(){
    for(var i=0;i<REG.length;i++){var r=REG[i],n=r[1];
      try{
        if(r[0]==='h'){var st=H.get(n);if(st&&n.isConnected!==false)rebuild(n,st.k);}
        else if(r[0]==='t'){var s=T.get(n);if(s)n.nodeValue=s.raw;}
        else{var m=A.get(n);if(m&&m[r[2]])putAttr(n,r[2],m[r[2]].raw);}
      }catch(e){}
    }
    H=new WeakMap();T=new WeakMap();A=new WeakMap();REG=[];
  }

  /* ---- keeping the page in the chosen language while it changes ---- */
  var obs=null,timer=null,busy=false;
  function run(){
    if(cur==='en'||!D)return;
    busy=true;
    try{units(document.body,visit);}catch(e){}
    if(obs)obs.takeRecords();
    busy=false;
  }
  function watch(){
    if(obs||!window.MutationObserver)return;
    obs=new MutationObserver(function(){if(busy||cur==='en')return;clearTimeout(timer);timer=setTimeout(run,40);});
    obs.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label','alt','value','data-label']});
  }
  function note(){
    var n=document.getElementById('ba-lang-note');
    if(cur==='en'||!D){if(n)n.remove();return;}
    if(!n){n=document.createElement('div');n.id='ba-lang-note';n.setAttribute('data-noi18n','');document.body.appendChild(n);}
    n.textContent=(D.d[NOTE]||NOTE);
  }
  function load(l){
    if(DICTS[l])return Promise.resolve(DICTS[l]);
    return fetch(BASE+'/assets/i18n/'+l+'.json').then(function(r){if(!r.ok)throw new Error('language file');return r.json();}).then(function(j){DICTS[l]=j;return j;});
  }
  function use(l){
    if(!valid(l))l='en';
    busy=true;restore();if(obs)obs.takeRecords();busy=false;
    cur=l;save(l);
    document.documentElement.setAttribute('lang',HTMLLANG[l]);
    document.documentElement.classList[l==='en'?'remove':'add']('ba-tr');
    if(sel)sel.value=l;
    if(l==='en'){D=null;PAT=[];note();return Promise.resolve();}
    return load(l).then(function(j){
      if(cur!==l)return;
      D=j;PAT=(j.p||[]).map(function(p){return [new RegExp(p[0]),p[1]];});
      run();note();watch();
    }).catch(function(){cur='en';D=null;document.documentElement.classList.remove('ba-tr');if(sel)sel.value='en';document.documentElement.setAttribute('lang','en');});
  }

  /* ---- the menu ---- */
  var sel=null;
  function css(){
    var s=document.createElement('style');
    s.textContent='.ba-lang{-webkit-appearance:menulist;appearance:auto;flex:0 0 auto;width:auto!important;max-width:128px;height:38px;margin:0;padding:0 6px;border:1px solid #d9d3c5;border-radius:9px;background:#fff;color:#1a2230;font:600 13px/1 -apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;cursor:pointer;box-sizing:border-box}'
      +'.ba-lang:focus{outline:2px solid #0091C7;outline-offset:1px}'
      +'.ba-lang-fixed{position:fixed;left:10px;bottom:88px;z-index:300;box-shadow:0 2px 10px rgba(11,60,80,.18)}'
      +'#ba-lang-note{background:#f5f8fb;color:#55606e;font:12.5px/1.5 -apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;text-align:center;padding:10px 16px}'
      +'@media(max-width:560px){table.ptable th,table.ptable td{padding-left:5px!important;padding-right:5px!important;letter-spacing:0!important;white-space:normal!important;overflow-wrap:break-word;font-size:.76rem}table.ptable th{font-size:.64rem}table.ptable th:first-child,table.ptable td:first-child{padding-left:9px!important}}'
      +'@media print{.ba-lang,#ba-lang-note{display:none!important}}';
    document.head.appendChild(s);
  }
  function menu(){
    css();
    sel=document.createElement('select');sel.className='ba-lang';sel.id='baLang';sel.setAttribute('data-noi18n','');sel.setAttribute('aria-label','Language');
    var small=(window.innerWidth||1000)<560;
    for(var i=0;i<LANGS.length;i++){var o=document.createElement('option');o.value=LANGS[i][0];o.textContent=small?LANGS[i][2]:LANGS[i][1];o.setAttribute('lang',HTMLLANG[LANGS[i][0]]);sel.appendChild(o);}
    sel.addEventListener('change',function(){use(sel.value);});
    var b=document.getElementById('menuBtn')||document.getElementById('baMenu');
    if(b&&b.parentNode){b.parentNode.insertBefore(sel,b);return;}
    var row=document.querySelector('.wrap > div');
    if(row&&row.querySelector('a')&&getComputedStyle(row).display==='flex'){sel.style.marginLeft='auto';row.appendChild(sel);return;}
    sel.className+=' ba-lang-fixed';document.body.appendChild(sel);
  }
  /* pop-up messages (alert / confirm / prompt) are shown in the chosen language too */
  (function(){
    function tx(m){if(cur==='en'||!D||m==null)return m;var k=norm(m),t=lookup(k);return t==null?m:plain(t);}
    try{
      var oa=window.alert,oc=window.confirm,op=window.prompt;
      if(oa)window.alert=function(m){return oa.call(window,tx(m));};
      if(oc)window.confirm=function(m){return oc.call(window,tx(m));};
      if(op)window.prompt=function(m,v){return op.call(window,tx(m),v);};
    }catch(e){}
  })();
  function start(){menu();var l=saved();sel.value=l;if(l!=='en')use(l);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
  window.BA_LANG={use:use,current:function(){return cur;}};
})();
