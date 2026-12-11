/* First-visit source (Dec 10 2026, Krisstael): where a visitor first came from, kept in this browser only.
   Sent with a contact message, a sign-up and an order so the back office shows which inquiries become paying customers. */
(function(){try{
  if(localStorage.getItem('ba_src'))return;
  var p=new URLSearchParams(location.search),utm=(p.get('utm_source')||'').toLowerCase(),camp=p.get('utm_campaign')||'',ref=p.get('ref')||'';
  var host='';try{if(document.referrer){host=new URL(document.referrer).hostname.replace(/^www\./,'').toLowerCase();}}catch(e){}
  if(host===location.hostname.replace(/^www\./,''))host='';
  var raw=utm||host, label='Direct (typed or bookmarked)';
  var M=[[/chatgpt\.com|chat\.openai\.com|openai/,'ChatGPT'],[/perplexity/,'Perplexity'],[/gemini\.google|bard\.google/,'Gemini'],[/claude\.ai/,'Claude'],[/copilot\.microsoft/,'Copilot'],
         [/google\./,'Google'],[/bing\.com/,'Bing'],[/duckduckgo/,'DuckDuckGo'],[/baidu/,'Baidu'],[/yahoo/,'Yahoo'],[/yandex/,'Yandex'],
         [/whatsapp|wa\.me/,'WhatsApp'],[/t\.me|telegram/,'Telegram'],[/facebook|fb\.com/,'Facebook'],[/instagram/,'Instagram'],[/linkedin|lnkd/,'LinkedIn'],[/^t\.co$|twitter|x\.com/,'X (Twitter)'],[/reddit/,'Reddit'],[/youtube/,'YouTube'],
         [/mail|outlook|proton/,'Email']];
  if(raw){label=raw;for(var i=0;i<M.length;i++){if(M[i][0].test(raw)){label=M[i][1];break;}}}
  else if(ref){label='Partner link';}
  var v={s:label,d:(utm?('utm '+utm+(camp?' / '+camp:'')):host)||'',r:ref,l:location.pathname,t:new Date().toISOString().slice(0,10)};
  localStorage.setItem('ba_src',JSON.stringify(v));
}catch(e){}})();
window.baSource=function(){try{return JSON.parse(localStorage.getItem('ba_src')||'null');}catch(e){return null;}};
