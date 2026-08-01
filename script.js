document.addEventListener('DOMContentLoaded', () => {
  // 1. Pantalla de Bienvenida a Principal
  const btnEnter = document.getElementById('btn-enter');
  const welcomeScreen = document.getElementById('welcome-screen');
  const mainScreen = document.getElementById('main-screen');

  btnEnter.addEventListener('click', () => {
    welcomeScreen.classList.add('hidden');
    mainScreen.classList.remove('hidden');
    window.scrollTo(0, 0); 
  });

  // 2. Sistema de Pestañas (Nav Tabs)
  const tabItems = document.querySelectorAll('.nav-tabs__item');
  const tabContents = document.querySelectorAll('.tab-content');

  tabItems.forEach(item => {
    item.addEventListener('click', () => {
      tabItems.forEach(tab => tab.classList.remove('active'));
      tabContents.forEach(content => {
        content.classList.remove('active');
        content.classList.add('hidden');
      });

      item.classList.add('active');
      const targetId = item.getAttribute('data-target');
      const targetContent = document.getElementById(targetId);
      
      targetContent.classList.remove('hidden');
      targetContent.classList.add('active');
    });
  });

  // 3. Tarjetas Flip (Razones)
  const flipCards = document.querySelectorAll('.flip-card');

  flipCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('is-flipped');
    });
  });

  // 4. Lógica de Sorpresa (Animación Novedosa)
  const btnSurprise = document.getElementById('btn-surprise');
  const surpriseResult = document.getElementById('surprise-result');
  let animationTriggered = false;

  btnSurprise.addEventListener('click', () => {
    
    // Mostramos el cartel de resultado con efecto rebote (definido en CSS)
    surpriseResult.classList.add('surprise__result--visible');
    
    // Ocultar el botón para que preste atención al mensaje
    btnSurprise.style.display = 'none';

    if (!animationTriggered) {
      animationTriggered = true;
      startCrazyRain();
      
      // Permitimos que la lluvia acabe sola
      setTimeout(() => {
        animationTriggered = false;
        btnSurprise.style.display = 'block'; // Devolvemos el botón después de la tormenta
      }, 7000);
    }
  });

  // Función para crear elementos cayendo
  function createFallingElement() {
    const el = document.createElement('div');
    el.classList.add('falling-element');
    
    // Combinación de Emojis románticos y el símbolo T-Rex
    const emojis = ['💖', '🦖', '✨', '🔥', '🥰', '🦖', '💘'];
    el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    
    // Posición aleatoria en la pantalla
    el.style.left = Math.random() * 100 + 'vw';
    
    // Tiempos variados para que parezca confeti natural
    const duration = Math.random() * 3 + 2; 
    el.style.animationDuration = duration + 's';
    
    document.body.appendChild(el);

    // Borrar elemento para no saturar la memoria de la PC o celular
    setTimeout(() => {
      el.remove();
    }, duration * 1000);
  }

  // Controlador de la lluvia (Múltiples elementos rápidos)
  function startCrazyRain() {
    const duration = 6000; // 6 segundos de lluvia de dinosaurios y corazones
    const end = Date.now() + duration;

    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }
      // Creamos 3 por intervalo para que sea masivo y espectacular
      createFallingElement();
      createFallingElement();
      createFallingElement(); 
    }, 100);
  }
});