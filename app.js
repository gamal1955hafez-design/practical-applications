const PAGES=[
 ['index.html','الرئيسية','الرئيسية'],
 ['about.html','عن المقرر','عن المقرر'],
 ['ch1.html','الفصل الأول','الفصل الأول'],
 ['ch2.html','الفصل الثاني','الفصل الثاني'],
 ['ch3.html','الفصل الثالث','الفصل الثالث'],
 ['ch4.html','الفصل الرابع','الفصل الرابع'],
 ['app1.html','ملحق 1','ملحق (1) الأوضاع'],
 ['app2.html','ملحق 2','ملحق (2) الوثبات'],
 ['app3.html','ملحق 3','ملحق (3) الشريط'],
 ['app4.html','ملحق 4','ملحق (4) الاختبار المعرفي'],
 ['app5.html','ملحق 5','ملحق (5) الاختبارات'],
 ['bank.html','بنك الأسئلة','بنك الأسئلة'],
 ['exam.html','الامتحان','الامتحان']
];
const HERE=(location.pathname.split('/').pop()||'index.html');
function el(t,c,h){const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e;}
function buildHeader(){
  const h=document.createElement('header');h.className='top';
  const w=el('div','wrap');
  const b=el('div','brand');
  b.innerHTML='<a class="home" href="index.html"><span class="mark">ت</span><span><b>تطبيقات عملية في مجال التخصص (1)</b><small>تمرينات وعروض رياضية · أ.د إيمان جمال حافظ</small></span></a>';
  w.appendChild(b);
  const n=el('nav','main');
  PAGES.forEach(([href,label])=>{
    const a=el('a',href===HERE?'on':'',label);a.href=href;n.appendChild(a);
  });
  w.appendChild(n);h.appendChild(w);
  document.body.insertBefore(h,document.body.firstChild);
  const bar=el('div','');bar.id='bar';document.body.appendChild(bar);
  window.addEventListener('scroll',()=>{
    const d=document.documentElement;
    const p=(d.scrollTop)/(d.scrollHeight-d.clientHeight||1)*100;
    bar.style.width=p+'%';
  },{passive:true});
}
function buildTOC(){
  const art=document.querySelector('article');const host=document.getElementById('toc');
  if(!art||!host)return;
  const h2s=[...art.querySelectorAll('h2')];
  const hs=h2s.length>=4?h2s:[...art.querySelectorAll('h2,h3')];
  if(hs.length<2){host.style.display='none';return;}
  let html='<b>محتويات الصفحة</b>';
  hs.forEach((h,i)=>{
    if(!h.id)h.id='s'+i;
    const t=h.textContent.trim();
    html+=`<a class="${h.tagName==='H3'?'sub':''}" href="#${h.id}">${t.length>42?t.slice(0,40)+'…':t}</a>`;
  });
  host.innerHTML=html;
  const links=[...host.querySelectorAll('a')];
  const obs=new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(e.isIntersecting){
        links.forEach(l=>l.classList.toggle('cur',l.getAttribute('href')==='#'+e.target.id));
      }
    });
  },{rootMargin:'-120px 0px -70% 0px'});
  hs.forEach(h=>obs.observe(h));
}
function buildFooter(){
  const f=el('footer','site');
  f.innerHTML='<b>أ.د إيمان جمال حافظ</b> — كلية علوم الرياضة، جامعة طنطا';
  document.body.appendChild(f);
}
function buildLightbox(){
  const lb=el('div','lightbox');lb.innerHTML='<span>×</span><img alt="">';
  document.body.appendChild(lb);
  const img=lb.querySelector('img');
  document.addEventListener('click',e=>{
    if(e.target.tagName==='IMG'&&e.target.closest('figure')){img.src=e.target.src;lb.classList.add('on');}
    if(e.target.closest('.lightbox'))lb.classList.remove('on');
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on');});
}

/* a clear «امتحان الجزء» entry at the end of the parts that have an exam */
function buildExamCTA(){
  try{
    var MAP={
      'ch1.html':['ch1','امتحان الفصل الأول'],
      'ch2.html':['ch2','امتحان الفصل الثاني'],
      'ch3.html':['ch3','امتحان الفصل الثالث'],
      'ch4.html':['ch4','امتحان الفصل الرابع'],
      'app1.html':['app1','امتحان ملحق (١)','ثمانية']
    };
    var m=MAP[HERE]; if(!m) return;
    var main=document.querySelector('main'); if(!main) return;
    var box=el('section','');box.id='examcta';
    box.innerHTML='<div class="exambox" style="margin-top:24px"><h2 style="margin-top:0;color:var(--navy)">'+m[1]+'</h2>'
      +'<p>'+(m[2]||'عشرة')+' أسئلة من أسئلة هذا الجزء، تُصحَّح تلقائياً وتظهر النتيجة فوراً مع مراجعة كل خطأ. يُطلب الاسم والبريد الجامعي في بداية الامتحان فقط.</p>'
      +'<div class="cta"><a class="btn" href="exam.html?paper='+m[0]+'">ابدئي '+m[1]+'</a><a class="btn ghost" href="exam.html">الامتحان الشامل (٢٥ سؤالاً)</a></div></div>';
    var pager=main.querySelector('.pager');
    if(pager&&pager.parentNode){pager.parentNode.insertBefore(box,pager);}else{main.appendChild(box);}
  }catch(e){}
}

document.addEventListener('DOMContentLoaded',()=>{
  buildHeader();buildTOC();buildFooter();buildLightbox();buildExamCTA();
});

/* appendix 1, section 4: her deck renders replace the line drawings where the deck has one */
(function(){
  try{
    var imgs=document.querySelectorAll('img[src*="app1_s4_"]');
    if(!imgs.length) return;
    var apply=function(){
      var map={};
      ['POSES_S4A','POSES_S4B'].forEach(function(k){var m=window[k]||{};for(var p in m){map[p]=m[p];}});
      if(!Object.keys(map).length) return;
      Array.prototype.forEach.call(imgs,function(im){
        var m=(im.getAttribute('src')||'').match(/app1_s4_(\d+)\./);
        if(!m) return;
        var v=map['app1_s4_'+m[1]];
        if(v){im.src=v;im.removeAttribute('loading');}
      });
    };
    ['a','b'].forEach(function(sfx){
      var s=document.createElement('script');
      s.src='img/poses-s4'+sfx+'.js/poses-s4'+sfx+'.js';
      s.onload=apply;
      document.head.appendChild(s);
    });
  }catch(e){}
})();
/* appendix 1 swap: extra sections */
(function(){
  var origs=[];
  var all=document.querySelectorAll('img');
  for(var i=0;i<all.length;i++){
    var s=all[i].getAttribute('src')||'';
    if(/app1_s[0-9]_[0-9]+\./.test(s)){all[i].setAttribute('data-orig',s);origs.push(all[i]);}
  }
  function apply(){
    var map={};
    ['POSES_S4A','POSES_S4B','POSES_S4C','POSES_S2','POSES_S5'].forEach(function(k){
      var m=window[k]||{};for(var p in m){map[p]=m[p];}
    });
    if(!Object.keys(map).length) return;
    for(var i=0;i<origs.length;i++){
      var im=origs[i], o=im.getAttribute('data-orig')||'';
      var mm=o.match(/app1_(s[0-9])_([0-9]+)\./); if(!mm) continue;
      var v=map['app1_'+mm[1]+'_'+mm[2]];
      if(v && im.getAttribute('src')!==v){im.src=v;im.removeAttribute('loading');}
    }
  }
  var list=['poses-s2.js','poses-s4.js','poses-s5.js'], n=0;
  list.forEach(function(f){
    var s=document.createElement('script'); s.src='img/'+f;
    s.onload=function(){ if(++n===list.length) apply(); };
    document.head.appendChild(s);
  });
  window.addEventListener('load',apply);
  setTimeout(apply,500); setTimeout(apply,2000);
})();
