(function(){
  var fa=function(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]})};
  var money=function(n){return fa(String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'٬'))};
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var WA='989120000000', KEY='mohrechin-v3-bag';
  var bag=[]; try{bag=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
  var save=function(){try{localStorage.setItem(KEY,JSON.stringify(bag))}catch(e){}};

  var burger=$('.burger'), nav=$('.nav');
  if(burger){
    burger.addEventListener('click',function(){
      var o=nav.classList.toggle('open');
      burger.setAttribute('aria-expanded',o);
    });
    $$('.nav a').forEach(function(a){
      a.addEventListener('click',function(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')});
    });
  }

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    $$('.reveal').forEach(function(el){io.observe(el)});
  } else $$('.reveal').forEach(function(el){el.classList.add('in')});

  var drawer=$('#drawer'), scrim=$('#scrim'), itemsEl=$('#items'), count=$('#count');
  function toast(t){
    var el=$('#toast'); if(!el) return;
    el.textContent=t; el.classList.add('on');
    clearTimeout(toast.t); toast.t=setTimeout(function(){el.classList.remove('on')},2200);
  }
  function render(){
    if(!itemsEl) return;
    var n=0,sum=0; bag.forEach(function(i){n+=i.q;sum+=i.q*i.p});
    if(count) count.textContent=fa(n);
    if(!bag.length){
      itemsEl.innerHTML='<p class="empty">سبد سفارش هنوز خالی است.<br>از ویترین کارگاه چیزی را انتخاب کنید.</p>';
    } else {
      itemsEl.innerHTML=bag.map(function(i,ix){
        return '<div class="item"><img src="'+i.img+'" alt="" width="64" height="80"><div><b>'+i.n+'</b><small>'+money(i.p)+' تومان</small></div><div class="qty">'+
          '<button type="button" data-d="1" data-i="'+ix+'" aria-label="افزودن">+</button>'+
          '<span>'+fa(i.q)+'</span>'+
          '<button type="button" data-d="-1" data-i="'+ix+'" aria-label="کم کردن">−</button></div></div>';
      }).join('');
    }
    var sumEl=$('#sum'); if(sumEl) sumEl.textContent=money(sum)+' تومان';
    var go=$('#send'); if(!go) return;
    go.setAttribute('aria-disabled', bag.length? 'false':'true');
    var t='سلام، از سایت مهره‌چین سفارش می‌دهم:\n'+bag.map(function(i){return '• '+i.n+' × '+fa(i.q)}).join('\n')+'\nجمع: '+money(sum)+' تومان';
    var noteEl=$('#note'); var note=noteEl? noteEl.value.trim():'';
    if(note) t+='\nتوضیحات: '+note;
    go.href='https://wa.me/'+WA+'?text='+encodeURIComponent(t);
  }
  function openBag(o){
    if(!drawer) return;
    drawer.classList.toggle('open',o);
    if(scrim) scrim.classList.toggle('on',o);
    drawer.setAttribute('aria-hidden', o? 'false':'true');
    if(o){ var x=$('.x',drawer); if(x) x.focus(); }
  }
  $$('[data-bag]').forEach(function(b){b.addEventListener('click',function(){openBag(true)})});
  if(drawer){
    var xb=$('.x',drawer); if(xb) xb.addEventListener('click',function(){openBag(false)});
    if(scrim) scrim.addEventListener('click',function(){openBag(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')openBag(false)});
    var note=$('#note'); if(note) note.addEventListener('input',render);
    itemsEl.addEventListener('click',function(e){
      var b=e.target.closest('button[data-i]'); if(!b) return;
      var i=+b.dataset.i, it=bag[i]; if(!it) return;
      it.q+=+b.dataset.d;
      if(it.q<1) bag.splice(i,1);
      save(); render();
    });
  }
  $$('.add').forEach(function(btn){
    btn.addEventListener('click',function(){
      var c=btn.closest('.card'); if(!c) return;
      var id=c.dataset.id, f=bag.filter(function(i){return i.id===id})[0];
      var imgEl=$('img',c);
      if(f) f.q++; else bag.push({id:id,n:c.dataset.name,p:+c.dataset.price,q:1,img:imgEl?imgEl.getAttribute('src'):''});
      save(); render();
      if(count){ count.classList.add('pop'); setTimeout(function(){count.classList.remove('pop')},260); }
      var old=btn.textContent; btn.classList.add('done'); btn.textContent='به سبد اضافه شد';
      setTimeout(function(){btn.classList.remove('done'); btn.textContent=old},1600);
      toast('«'+c.dataset.name+'» به سبد اضافه شد');
    });
  });
  render();

  $$('.chip').forEach(function(ch){
    ch.addEventListener('click',function(){
      $$('.chip').forEach(function(x){x.setAttribute('aria-pressed', x===ch? 'true':'false')});
      var k=ch.dataset.k;
      $$('.card[data-cat]').forEach(function(c){c.hidden=!(k==='all'||c.dataset.cat===k)});
    });
  });
  if(location.hash.length>1){
    var h=$('.chip[data-k="'+decodeURIComponent(location.hash.slice(1))+'"]');
    if(h) h.click();
  }

  var inp=$('#circ');
  if(inp){
    var tab=[[44,'۴'],[46.5,'۵'],[49,'۶'],[51.5,'۷'],[54,'۸'],[56.5,'۹'],[59,'۱۰'],[61.5,'۱۱'],[64,'۱۲'],[67,'۱۳']];
    var out=$('#sizeout'), viz=$('#viz');
    var calc=function(){
      var raw=String(inp.value).replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace('٫','.').replace(',','.');
      var v=parseFloat(raw);
      if(!v||v<40||v>72){
        out.innerHTML='<span>محیط انگشت را به میلی‌متر وارد کنید.<br>معمولاً بین ۴۹ تا ۶۲ است.</span>';
        if(viz) viz.setAttribute('r',22);
        return;
      }
      var d=v/Math.PI, best=tab[0];
      tab.forEach(function(t){if(Math.abs(t[0]-v)<Math.abs(best[0]-v)) best=t});
      if(viz) viz.setAttribute('r', Math.max(14, Math.min(48, d*1.6)));
      out.innerHTML='<div><b>'+best[1]+'</b><span>قطر داخلی حدود '+fa(d.toFixed(1).replace('.','٫'))+' میلی‌متر<br>اگر بین دو سایز بودید، سایز بزرگ‌تر را بگویید.</span></div>';
    };
    inp.addEventListener('input',calc); calc();
  }
})();
