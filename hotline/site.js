(function(){
  var sticky = document.getElementById('sticky');
  var hero = document.getElementById('top');
  var fin = document.getElementById('join');
  var stickyBtn = sticky && sticky.querySelector('a');
  function update(){
    if(!sticky || !hero) return;
    // Only reveal once the whole hero (including the price fine print) has scrolled past the top.
    var past = hero.getBoundingClientRect().bottom <= 0;
    var finalVisible = false;
    if (fin){ var fr = fin.getBoundingClientRect(); finalVisible = fr.top < innerHeight && fr.bottom > 0; }
    var show = past && !finalVisible;
    sticky.classList.toggle('show', show);
    sticky.setAttribute('aria-hidden', show ? 'false' : 'true');
    if (stickyBtn) stickyBtn.tabIndex = show ? 0 : -1;
  }
  addEventListener('scroll', update, {passive:true});
  addEventListener('resize', update);
  update();

  // VCR counter on the hero TV
  var clock = document.querySelector('.hero .osd span:nth-child(2)'), t0 = Date.now();
  function pad(n){return (n<10?'0':'')+n}
  if (clock && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    setInterval(function(){var s=Math.floor((Date.now()-t0)/1000);clock.textContent='SP '+Math.floor(s/3600)+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60)},1000);
  }

  // Muted review loops: only play while they're on screen.
  var loops = document.querySelectorAll('video[data-loop]');
  if (loops.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io = new IntersectionObserver(function(es){es.forEach(function(e){
      if (e.isIntersecting){ var p = e.target.play(); if (p && p.catch) p.catch(function(){}); } else e.target.pause();
    });});
    loops.forEach(function(v){ v.muted = true; io.observe(v); });
  }
  // One clip at a time: starting a video pauses the others.
  var vids = document.querySelectorAll('video[controls]');
  vids.forEach(function(v){ v.addEventListener('play', function(){ vids.forEach(function(o){ if (o !== v) o.pause(); }); }); });

  // Hero VSL: muted autoplay loop until the visitor presses Play, then restart with sound and controls.
  var vsl = document.getElementById('vslVideo');
  var vslBtn = document.getElementById('vslPlay');
  var vslBox = document.getElementById('vslBox');
  if (vsl && vslBtn && vslBox){
    vsl.muted = true;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches){
      var vp = vsl.play(); if (vp && vp.catch) vp.catch(function(){});
    }
    vslBtn.addEventListener('click', function(){
      vslBox.classList.add('playing');
      vsl.muted = false;
      vsl.loop = false;
      vsl.controls = true;
      try { vsl.currentTime = 0; } catch(e){}
      var pp = vsl.play(); if (pp && pp.catch) pp.catch(function(){});
      document.querySelectorAll('video[controls]').forEach(function(o){ if (o !== vsl) o.pause(); });
    });
    vsl.addEventListener('play', function(){
      if (!vsl.muted) document.querySelectorAll('video[controls]').forEach(function(o){ if (o !== vsl) o.pause(); });
    });
  }
})();
