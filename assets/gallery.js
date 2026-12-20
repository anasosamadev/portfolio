(function(){
  var filters=document.querySelectorAll('.gal-filters button');
  var items=[].slice.call(document.querySelectorAll('.g-item'));
  var count=document.querySelector('.gal-count');
  function setCount(n){ if(count) count.textContent = n + ' عمل'; }
  setCount(items.length);
  filters.forEach(function(b){
    b.addEventListener('click',function(){
      filters.forEach(function(x){x.classList.remove('on')});
      b.classList.add('on');
      var f=b.getAttribute('data-f'); var n=0;
      items.forEach(function(it){
        var show = (f==='all' || it.getAttribute('data-cat')===f);
        it.classList.toggle('hide',!show); if(show) n++;
      });
      setCount(n);
    });
  });
  var lb=document.createElement('div'); lb.className='lb';
  lb.innerHTML='<button class="lb-close" aria-label="إغلاق">×</button><button class="lb-nav lb-prev" aria-label="السابق">‹</button><button class="lb-nav lb-next" aria-label="التالي">›</button><img alt="">';
  document.body.appendChild(lb);
  var img=lb.querySelector('img'), list=[], idx=0;
  function show(i){
    list = items.filter(function(x){return !x.classList.contains('hide')});
    idx=(i+list.length)%list.length;
    var src=list[idx].querySelector('img').getAttribute('src');
    img.src=src;
  }
  items.forEach(function(it){
    it.addEventListener('click',function(){
      list = items.filter(function(x){return !x.classList.contains('hide')});
      idx = list.indexOf(it); show(idx); lb.classList.add('on');
    });
  });
  lb.querySelector('.lb-close').onclick=function(){lb.classList.remove('on')};
  lb.querySelector('.lb-prev').onclick=function(e){e.stopPropagation();show(idx-1)};
  lb.querySelector('.lb-next').onclick=function(e){e.stopPropagation();show(idx+1)};
  lb.addEventListener('click',function(e){ if(e.target===lb) lb.classList.remove('on'); });
  document.addEventListener('keydown',function(e){
    if(!lb.classList.contains('on'))return;
    if(e.key==='Escape')lb.classList.remove('on');
    if(e.key==='ArrowLeft')show(idx+1);
    if(e.key==='ArrowRight')show(idx-1);
  });
})();
