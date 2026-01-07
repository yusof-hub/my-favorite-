document.addEventListener('DOMContentLoaded', function(){
  var btn = document.getElementById('loveBtn');
  var msg = document.getElementById('message');
  if(!btn) return;
  btn.addEventListener('click', function(){
    btn.classList.add('sent','heart-float');
    btn.setAttribute('aria-pressed','true');
    btn.disabled = true;
    msg.textContent = 'Sent with love ❤️';

    // spawn confetti hearts
    spawnHearts(18);

    setTimeout(function(){
      btn.classList.remove('heart-float');
      btn.disabled = false;
      btn.setAttribute('aria-pressed','false');
      msg.textContent = 'Forever & Always 🌹';
    }, 1400);
  });
});

function spawnHearts(count){
  var emojis = ['❤️','💖','💕','💘','🌸','💫'];
  for(var i=0;i<count;i++){
    (function(){
      var heart = document.createElement('span');
      heart.className = 'confetti-heart';
      heart.textContent = emojis[Math.floor(Math.random()*emojis.length)];
      var size = 12 + Math.floor(Math.random()*22);
      heart.style.fontSize = size + 'px';
      // position near center horizontally with variance
      var vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
      var left = (vw/2) + (Math.random()*240 - 120);
      var startTop = window.innerHeight - 120 + (Math.random()*40 - 20);
      heart.style.left = left + 'px';
      heart.style.top = startTop + 'px';
      // random delay so they don't all move together
      heart.style.animationDelay = (Math.random()*0.25) + 's';
      document.body.appendChild(heart);
      // remove after animation
      setTimeout(function(){
        heart.parentNode && heart.parentNode.removeChild(heart);
      }, 2200 + Math.random()*300);
    })();
  }
}
