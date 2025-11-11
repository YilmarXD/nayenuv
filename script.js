(function(){
  const stampBtn = document.getElementById('stampBtn');
  const stamp = document.getElementById('stamp');
  const skinImg = document.getElementById('skinImg');
  const preview = document.getElementById('preview');

  const centerStamp = document.getElementById('centerStamp');
  const transparentStamp = document.getElementById('transparentStamp');
  const glowStamp = document.getElementById('glowStamp');

  const scoreEl = document.getElementById('score');
  const phrases = Array.from(document.querySelectorAll('#phrases li')).map(li => li.textContent);

  const ezAudio = new Audio('audioNuv.mp3');

  function updateStampStyle(){
    stamp.style.opacity = transparentStamp.checked ? '0.6' : '0.98';
    if(glowStamp.checked) stamp.classList.add('glow'); else stamp.classList.remove('glow');
    if(centerStamp.checked){
      stamp.style.left = '50%'; stamp.style.top = '50%';
      stamp.style.transform = 'translate(-50%,-50%) rotate(-6deg)';
    } else {
      stamp.style.left = '72%'; stamp.style.top = '18%';
      stamp.style.transform = 'translate(-50%,-50%) rotate(-12deg)';
    }
  }

  centerStamp && centerStamp.addEventListener('change', updateStampStyle);
  transparentStamp && transparentStamp.addEventListener('change', updateStampStyle);
  glowStamp && glowStamp.addEventListener('change', updateStampStyle);
  updateStampStyle();

  // Animación EZ WIN
  stampBtn.addEventListener('click', ()=>{
    ezAudio.currentTime = 0;
    ezAudio.play().catch(()=>{});

    // Animación del sello
    stamp.style.transition = 'transform .25s cubic-bezier(.2,.9,.3,1), opacity .25s';
    stamp.style.transform += ' scale(1.06)';
    setTimeout(()=>{
      updateStampStyle();
      stamp.animate([
        { transform: stamp.style.transform + ' translateX(0)' },
        { transform: stamp.style.transform + ' translateX(-6px)' },
        { transform: stamp.style.transform + ' translateX(6px)' },
        { transform: stamp.style.transform + ' translateX(0)' }
      ], { duration: 380, easing: 'ease-out' });
    },180);

    // Animación porcentaje de "Qué tan nuv es Naye"
    let percent = 0;
    const interval = setInterval(()=>{
      if(percent >= 100){
        clearInterval(interval);
        scoreEl.textContent = "100%";
      } else {
        percent++;
        scoreEl.textContent = percent + "%";
      }
    }, 20); // sube 1% cada 20ms aprox

    // Crear burbujas flotantes
    const bubbleContainer = document.createElement('div');
    bubbleContainer.style.position = 'absolute';
    bubbleContainer.style.top = 0;
    bubbleContainer.style.left = 0;
    bubbleContainer.style.width = '100%';
    bubbleContainer.style.height = '100%';
    bubbleContainer.style.pointerEvents = 'none';
    preview.appendChild(bubbleContainer);

    function createBubble(text){
      const bubble = document.createElement('div');
      bubble.className = 'bubble';
      bubble.textContent = text;
      bubble.style.left = Math.random()*80 + 10 + '%';
      bubble.style.top = '100%';
      bubble.style.pointerEvents = 'auto';
      bubbleContainer.appendChild(bubble);

      // animación subida
      const speed = Math.random()*4 + 3; // duración entre 3-7s
      bubble.animate([
        { transform: 'translateY(0)', opacity:1 },
        { transform: `translateY(-${preview.clientHeight + 50}px)`, opacity:0.8 }
      ], { duration: speed*1000, easing:'linear' }).onfinish = () => bubble.remove();

      // click para reventar
      bubble.addEventListener('click', ()=>bubble.remove());
    }

    // Crear burbujas cada 500ms durante 5 segundos
    let bubblesCount = 0;
    const bubbleInterval = setInterval(()=>{
      if(bubblesCount >= 10) return clearInterval(bubbleInterval);
      const phrase = phrases[Math.floor(Math.random()*phrases.length)];
      createBubble(phrase);
      bubblesCount++;
    },500);
  });

})();
