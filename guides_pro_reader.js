(function () {
  'use strict';
  var base = new URL('guides/', document.currentScript.src);
  var manifest = [], categories = [], lang = 'vi', category = '', selected = null, fontScale = 1, articleRequest = 0;
  try { lang = localStorage.getItem('ccn-wiki-lang') === 'en' ? 'en' : 'vi'; } catch (_) {}
  var openButton = document.getElementById('guide-open');
  var langButton = document.getElementById('guide-lang');
  var shell = document.createElement('section');
  shell.id = 'guide-reader'; shell.hidden = true; shell.setAttribute('aria-modal','true'); shell.setAttribute('role','dialog');
  shell.innerHTML = '<div class="gr-window"><header class="gr-head"><div><strong class="gr-title">Cẩm Nang Hướng Dẫn</strong><span class="gr-subtitle">Wiki Cổ Chân Nhân · VI / EN</span></div><button type="button" class="gr-close" aria-label="Đóng">×</button></header><div class="gr-layout"><nav class="gr-left" aria-label="Chuyên mục"><h2 class="gr-nav-title"></h2><div class="gr-categories"></div><h2 class="gr-nav-title gr-articles-title"></h2><div class="gr-articles"></div></nav><main class="gr-center"><div class="gr-toolbar"><div class="gr-tools"><button type="button" class="gr-smaller" title="Giảm cỡ chữ">A−</button><button type="button" class="gr-larger" title="Tăng cỡ chữ">A+</button><button type="button" class="gr-switch">VI / EN</button></div><div class="gr-pagination"><button type="button" class="gr-prev">← Trước</button><button type="button" class="gr-next">Tiếp theo →</button></div></div><article class="gr-content"><div class="gr-empty"></div></article></main><nav class="gr-right" aria-label="Mục lục"><h2 class="gr-nav-title"></h2><div class="gr-toc"></div></nav></div></div>';
  var style = document.createElement('style');
  style.textContent = `
  #guide-reader[hidden]{display:none!important}#guide-reader{position:fixed;z-index:1000;inset:0;background:rgba(0,0,0,.62);padding:3vh 3vw;color:var(--ink);font:14px/1.5 var(--f-body,system-ui,sans-serif)}#guide-reader *{box-sizing:border-box}
  #guide-reader .gr-window{height:94vh;max-width:1500px;margin:auto;background:var(--bg);border:1px solid var(--line);border-radius:10px;box-shadow:var(--shadow);display:flex;flex-direction:column;overflow:hidden}
  #guide-reader .gr-head{height:58px;flex:none;display:flex;align-items:center;justify-content:space-between;padding:8px 16px;border-bottom:1px solid var(--line);background:var(--surface)}#guide-reader .gr-head strong{display:block;font:700 16px/1.3 var(--f-disp,Georgia,serif)}#guide-reader .gr-subtitle{font-size:11px;color:var(--muted)}
  #guide-reader button{font:500 13px/1.2 var(--f-body,system-ui,sans-serif);cursor:pointer;border:1px solid var(--line);border-radius:6px;background:var(--surface);color:var(--ink2);padding:8px 10px}#guide-reader button:hover{border-color:var(--jade);color:var(--ink)}#guide-reader .gr-close{font-size:22px;line-height:1;padding:5px 11px}
  #guide-reader .gr-layout{min-height:0;flex:1;display:grid;grid-template-columns:220px minmax(0,1fr) 200px;gap:0}
  #guide-reader .gr-left,#guide-reader .gr-right{min-height:0;overflow:auto;padding:14px 10px;background:var(--surface)}#guide-reader .gr-left{border-right:1px solid var(--line)}#guide-reader .gr-right{border-left:1px solid var(--line)}#guide-reader .gr-nav-title{font:700 12px/1.3 var(--f-body,sans-serif);text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:2px 6px 8px}
  #guide-reader .gr-categories,#guide-reader .gr-articles,#guide-reader .gr-toc{display:grid;gap:4px;margin-bottom:16px}#guide-reader .gr-categories button,#guide-reader .gr-articles button{width:100%;text-align:left;padding:8px;border-color:transparent;background:transparent;color:var(--ink2)}#guide-reader .gr-categories button[aria-current=true],#guide-reader .gr-articles button[aria-current=true]{background:var(--jade-weak);border-color:var(--jade);color:var(--ink)}
  #guide-reader .gr-center{display:flex;min-width:0;min-height:0;flex-direction:column;background:var(--bg)}#guide-reader .gr-toolbar{flex:none;min-height:46px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 12px;border-bottom:1px solid var(--line);background:var(--surface)}#guide-reader .gr-tools,#guide-reader .gr-pagination{display:flex;gap:6px;align-items:center}#guide-reader .gr-switch{color:var(--jade);border-color:var(--jade)}
  #guide-reader .gr-content{min-height:0;overflow:auto;padding:14px 22px 36px;scrollbar-color:var(--line) transparent}#guide-reader .guide-article{max-width:900px;margin:0 auto;padding:4px 0 30px;font-size:var(--guide-font-size,15px);line-height:1.65;color:var(--ink)}#guide-reader .guide-article h1{font:700 1.9em/1.2 var(--f-disp,Georgia,serif);margin:6px 0 14px;color:var(--ink)}#guide-reader .guide-article h2{font:700 1.35em/1.3 var(--f-disp,Georgia,serif);margin:26px 0 9px;padding-bottom:6px;border-bottom:1px solid var(--line);color:var(--ink)}#guide-reader .guide-article h3{font:600 1.1em/1.35 var(--f-body,sans-serif);margin:18px 0 6px;color:var(--ink)}#guide-reader .guide-article p{margin:9px 0;color:var(--ink2)}#guide-reader .guide-article ol,#guide-reader .guide-article ul{padding-left:24px;color:var(--ink2)}#guide-reader .guide-article table{border-collapse:collapse;width:100%;margin:12px 0 18px;font-size:.9em;background:var(--surface)}#guide-reader .guide-article th,#guide-reader .guide-article td{border:1px solid var(--line);padding:8px 9px;vertical-align:top;text-align:left;color:var(--ink2)}#guide-reader .guide-article th{background:var(--surface2);color:var(--ink)}#guide-reader .guide-tldr,#guide-reader .callout-tip,#guide-reader .callout-warn{padding:11px 13px;margin:14px 0;border:1px solid var(--jade);border-left:4px solid var(--jade);border-radius:6px;background:var(--jade-weak);color:var(--ink2)}#guide-reader .callout-warn{border-color:var(--seal);background:var(--seal-weak)}#guide-reader .guide-article a{color:var(--jade);text-underline-offset:3px}
  #guide-reader .gr-toc a{display:block;padding:5px 6px;border-left:2px solid transparent;color:var(--ink2);font-size:12px;text-decoration:none}#guide-reader .gr-toc a[data-level="3"]{padding-left:16px;font-size:11px}#guide-reader .gr-toc a[aria-current=true]{border-color:var(--jade);color:var(--jade);background:var(--jade-weak)}#guide-reader .gr-empty{max-width:650px;margin:12vh auto;color:var(--muted);text-align:center}#guide-reader .gr-empty h1{font:700 26px var(--f-disp,Georgia,serif);color:var(--ink)}
  @media(max-width:900px){#guide-reader{padding:0}#guide-reader .gr-window{height:100dvh;border:0;border-radius:0}#guide-reader .gr-layout{grid-template-columns:185px minmax(0,1fr)}#guide-reader .gr-right{display:none}#guide-reader .gr-content{padding:12px 16px 30px}}
  @media(max-width:620px){#guide-reader .gr-layout{grid-template-columns:1fr}#guide-reader .gr-left{max-height:32vh;border-right:0;border-bottom:1px solid var(--line)}#guide-reader .gr-categories{display:flex;overflow:auto;white-space:nowrap}#guide-reader .gr-categories button{width:auto;flex:none}#guide-reader .gr-articles{display:flex;overflow:auto;white-space:nowrap}#guide-reader .gr-articles button{width:auto;flex:none}#guide-reader .gr-articles-title{margin-top:8px}#guide-reader .gr-toolbar{flex-wrap:wrap}#guide-reader .gr-content{padding:10px 12px 24px}}
  `;
  style.textContent += '#guide-reader .gr-articles .gr-no-articles{font-size:12px;color:var(--muted);padding:4px 8px}#guide-reader button:disabled{opacity:.45;cursor:default}';
  document.head.appendChild(style); document.body.appendChild(shell);
  var categoriesEl=shell.querySelector('.gr-categories'), articlesEl=shell.querySelector('.gr-articles'), content=shell.querySelector('.gr-content'), toc=shell.querySelector('.gr-toc');
  var closeButton=shell.querySelector('.gr-close');
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function itemTitle(x){return lang==='vi'?x.titleVI:x.titleEN;}
  function itemPath(x){return lang==='vi'?x.pathVI:x.pathEN;}
  function guideFileUrl(path){
    var rel=String(path||'').replace(/\\/g,'/').replace(/^\/+/,'').replace(/^guides\//,'');
    return new URL(rel, base);
  }
  function sameGuidePath(stored, local){
    function norm(p){return String(p||'').replace(/\\/g,'/').replace(/^\/+/,'').replace(/^guides\//,'');}
    return norm(stored)===norm(local);
  }
  function catTitle(id){var x=categories.find(function(c){return c.id===id;})||manifest.find(function(g){return g.category===id;});return x?(lang==='vi'?(x.titleVI||x.categoryTitleVI||x.categoryVI):(x.titleEN||x.categoryTitleEN||x.categoryEN)):id;}
  function itemsInCategory(){return manifest.filter(function(x){return x.category===category;});}
  function setLanguage(next,syncMain){
    if(next!=='vi'&&next!=='en')return;
    lang=next;try{localStorage.setItem('ccn-wiki-lang',lang);}catch(_){}
    langButton.textContent=lang.toUpperCase();
    shell.querySelector('.gr-title').textContent=lang==='vi'?'Cẩm Nang Hướng Dẫn':'Wiki Guides';
    shell.querySelector('.gr-subtitle').textContent=lang==='vi'?'Wiki Cổ Chân Nhân · VI / EN':'Reverend Insanity Wiki · EN / VI';
    closeButton.setAttribute('aria-label',lang==='vi'?'Đóng':'Close');
    shell.querySelector('.gr-smaller').title=lang==='vi'?'Giảm cỡ chữ':'Decrease text size';
    shell.querySelector('.gr-larger').title=lang==='vi'?'Tăng cỡ chữ':'Increase text size';
    shell.querySelector('.gr-switch').textContent=lang==='vi'?'VI / EN':'EN / VI';
    shell.querySelector('.gr-prev').textContent=lang==='vi'?'← Trước':'← Previous';
    shell.querySelector('.gr-next').textContent=lang==='vi'?'Tiếp theo →':'Next →';
    if(syncMain&&window.CCNSetLanguage)window.CCNSetLanguage(lang);
    if(selected){var match=manifest.find(function(x){return x.pathVI===selected.pathVI;});if(match)openArticle(match);}
    drawNavigation();
  }
  function drawNavigation(){
    var keys=categories.length?categories.map(function(x){return x.id;}):Array.from(new Set(manifest.map(function(x){return x.category;}))).sort();
    categoriesEl.innerHTML=keys.map(function(key){return '<button type="button" data-category="'+esc(key)+'" aria-current="'+(key===category)+'">'+esc(catTitle(key))+'</button>';}).join('');
    var items=itemsInCategory();
    articlesEl.innerHTML=items.length?items.map(function(x){return '<button type="button" data-page="'+esc(x.pathVI)+'" aria-current="'+(selected&&selected.pathVI===x.pathVI)+'">'+esc(itemTitle(x))+'</button>';}).join(''):'<p class="gr-no-articles">'+(lang==='vi'?'Các bài trong chuyên mục này đang được biên soạn.':'Articles in this section are being prepared.')+'</p>';
    var current=items.findIndex(function(x){return selected&&x.pathVI===selected.pathVI;});
    shell.querySelector('.gr-prev').disabled=current<=0;
    shell.querySelector('.gr-next').disabled=current<0||current>=items.length-1;
    shell.querySelector('.gr-nav-title').textContent=lang==='vi'?'Chuyên mục':'Categories';
    shell.querySelector('.gr-articles-title').textContent=lang==='vi'?'Bài viết':'Articles';
    shell.querySelector('.gr-right .gr-nav-title').textContent=lang==='vi'?'Mục lục':'Contents';
  }
  function loadArticle(x){
    var request=++articleRequest;
    selected=x;category=x.category;drawNavigation();content.innerHTML='<div class="gr-empty">'+(lang==='vi'?'Đang tải bài viết…':'Loading guide…')+'</div>';
    fetch(guideFileUrl(itemPath(x)),{cache:'no-cache'}).then(function(r){if(!r.ok)throw Error(r.status);return r.text();}).then(function(html){
      if(request!==articleRequest)return;
      content.innerHTML=html; var article=content.querySelector('.guide-article'); if(!article)throw Error('invalid article');
      article.style.setProperty('--guide-font-size',(15*fontScale)+'px');
      var pageUrl=guideFileUrl(itemPath(x));
      content.querySelectorAll('a[href]').forEach(function(a){try{var target=new URL(a.getAttribute('href'),pageUrl);var root=new URL('.',base).pathname;var local=target.pathname.indexOf(root)===0?decodeURIComponent(target.pathname.slice(root.length)):'';var related=manifest.find(function(y){return sameGuidePath(y.pathVI,local)||sameGuidePath(y.pathEN,local);});if(related){a.href='#';a.addEventListener('click',function(e){e.preventDefault();var next=manifest.find(function(y){return y.pathVI===related.pathVI;});if(next)loadArticle(next);});}else if(target.origin===location.origin)a.href=target.href;}catch(_){}});
      var heads=article.querySelectorAll('h2,h3');toc.innerHTML=heads.length?Array.prototype.map.call(heads,function(h,i){h.id='guide-toc-'+i;return '<a href="#'+h.id+'" data-level="'+(h.tagName==='H3'?'3':'2')+'">'+esc(h.textContent)+'</a>';}).join(''):'<span class="gr-empty">'+(lang==='vi'?'Chưa có mục lục':'No contents')+'</span>';
      content.scrollTop=0;drawNavigation();
    }).catch(function(){if(request!==articleRequest)return;toc.innerHTML='';content.innerHTML='<div class="gr-empty"><h1>'+ (lang==='vi'?'Không tải được bài':'Guide unavailable') +'</h1><p>'+ (lang==='vi'?'Kiểm tra lại đường dẫn bài trong manifest.json.':'Check the guide path in manifest.json.') +'</p></div>';});
  }
  function openArticle(x){if(x)loadArticle(x);}
  openButton.addEventListener('click',function(){shell.hidden=false;document.body.classList.add('lock');drawNavigation();if(!selected&&manifest.length)loadArticle(manifest[0]);});
  closeButton.addEventListener('click',function(){shell.hidden=true;document.body.classList.remove('lock');});
  shell.addEventListener('click',function(e){if(e.target===shell){shell.hidden=true;document.body.classList.remove('lock');}});
  langButton.addEventListener('click',function(){setLanguage(lang==='vi'?'en':'vi',true);});
  shell.querySelector('.gr-switch').addEventListener('click',function(){setLanguage(lang==='vi'?'en':'vi',true);});
  shell.querySelector('.gr-smaller').addEventListener('click',function(){fontScale=Math.max(.85,fontScale-.1);var a=content.querySelector('.guide-article');if(a)a.style.setProperty('--guide-font-size',(15*fontScale)+'px');});
  shell.querySelector('.gr-larger').addEventListener('click',function(){fontScale=Math.min(1.4,fontScale+.1);var a=content.querySelector('.guide-article');if(a)a.style.setProperty('--guide-font-size',(15*fontScale)+'px');});
  shell.querySelector('.gr-prev').addEventListener('click',function(){var items=itemsInCategory(),i=items.findIndex(function(x){return selected&&x.pathVI===selected.pathVI;});if(i>0)loadArticle(items[i-1]);});
  shell.querySelector('.gr-next').addEventListener('click',function(){var items=itemsInCategory(),i=items.findIndex(function(x){return selected&&x.pathVI===selected.pathVI;});if(i>=0&&i<items.length-1)loadArticle(items[i+1]);});
  categoriesEl.addEventListener('click',function(e){
    var b=e.target.closest('[data-category]');if(!b)return;
    category=b.getAttribute('data-category');selected=null;
    var items=itemsInCategory();
    if(items.length){loadArticle(items[0]);return;}
    content.innerHTML='<div class="gr-empty"><h1>'+esc(catTitle(category))+'</h1><p>'+(lang==='vi'?'Chuyên mục này đang được biên soạn.':'Articles in this section are being prepared.')+'</p></div>';
    toc.innerHTML='';drawNavigation();
  });
  articlesEl.addEventListener('click',function(e){var b=e.target.closest('[data-page]');if(!b)return;var x=manifest.find(function(y){return y.pathVI===b.getAttribute('data-page');});if(x)loadArticle(x);});
  toc.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();var h=content.querySelector('#'+CSS.escape(a.hash.slice(1)));if(h)h.scrollIntoView({behavior:'smooth',block:'start'});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!shell.hidden){shell.hidden=true;document.body.classList.remove('lock');}});
  document.addEventListener('ccn-language-change',function(e){if(e.detail&&e.detail.lang!==lang)setLanguage(e.detail.lang,false);});
  fetch(new URL('manifest.json',base),{cache:'no-cache'}).then(function(r){if(!r.ok)throw Error(r.status);return r.json();}).then(function(data){manifest=Array.isArray(data)?data:(data.guides||[]);categories=Array.isArray(data.categories)?data.categories:[];category=categories.length?categories[0].id:(manifest.length?manifest[0].category:'');setLanguage(lang,false);}).catch(function(){});
})();
