/* جَنَّة — عرض كل الأسئلة والأجوبة من /qa.json، ٢٠ في الشاشة وزر «المزيد» */
(function(){
  var PER=20, all=[], shown=0, host=null, more=null, counter=null;
  function ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d];});}
  function mk(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function card(it){
    var d=mk('div','qa-item');
    d.appendChild(mk('h3','qa-q',esc(it.q)));
    d.appendChild(mk('p','qa-a',esc(it.a)));
    if(it.qe||it.ae){
      var en=mk('div','qa-en');
      if(it.qe)en.appendChild(mk('p','qa-qe',esc(it.qe)));
      if(it.ae)en.appendChild(mk('p','qa-ae',esc(it.ae)));
      d.appendChild(en);
    }
    var src=[];
    if(it.s)src.push('<b>'+esc(it.s)+'</b>');
    if(it.u)src.push('<a href="'+esc(it.u)+'" target="_blank" rel="noopener">الآية</a>');
    if(src.length)d.appendChild(mk('p','qa-src',src.join(' · ')));
    return d;
  }
  function paint(){
    var end=Math.min(shown+PER, all.length);
    for(var i=shown;i<end;i++) host.appendChild(card(all[i]));
    shown=end;
    if(more){
      if(shown>=all.length){ more.style.display='none'; }
      else { more.style.display=''; more.textContent='المزيد — عرض '+ar(shown)+' من '+ar(all.length); }
    }
    if(counter) counter.textContent='عرض '+ar(shown)+' من '+ar(all.length);
    if(window.jnQaShown!==undefined) window.jnQaShown=shown;
  }
  function setCount(){
    var b=document.querySelector('.hero-stats li b');
    if(b) b.textContent=ar(all.length);
    document.querySelectorAll('[data-qa-total]').forEach(function(e){e.textContent=ar(all.length);});
  }
  function start(){
    host=document.getElementById('qa-list')||document.querySelector('[data-qa-list]');
    if(!host) return;
    counter=document.getElementById('qa-count');
    more=document.getElementById('qa-more');
    if(more) more.addEventListener('click',function(){paint();});
    fetch('/qa.json',{cache:'no-store'}).then(function(r){return r.json();}).then(function(d){
      all=Array.isArray(d)?d:(d.items||[]);
      if(!all.length)return;
      setCount(); paint();
    }).catch(function(){});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
