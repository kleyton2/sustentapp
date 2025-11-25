document.addEventListener("DOMContentLoaded", function () {

  // Seleciona todas as telas
  const screens = document.querySelectorAll('.screen');

  function show(id){
    screens.forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + id).classList.add('active');
  }

  // Fluxo principal
  document.getElementById('btn-start')
    ?.addEventListener('click', () => show('content'));

  document.querySelectorAll('.back-btn')
    .forEach(btn => btn.addEventListener('click', e => show(e.target.dataset.target)));

  document.getElementById('btn-quiz')
    ?.addEventListener('click', () => show('quiz'));

  document.getElementById('btn-map')
    ?.addEventListener('click', () => show('points'));

  // BOTÃO SOBRE
  document.getElementById('btn-about')
    ?.addEventListener('click', () => show('about'));

  // Botão aumentar fonte
  document.getElementById('btn-increase-font')
    ?.addEventListener('click', () => {
      const root = document.documentElement;
      const size = parseFloat(getComputedStyle(root).getPropertyValue('--font-size')) || 16;
      root.style.setProperty('--font-size', (size + 2) + 'px');
    });

  // Quiz
  const quizData = [
    { q:'Antes de doar um celular, o que devo fazer?', options:['Apagar dados e resetar','Nada, só limpar a tela','Destruir a bateria'], a:0 },
    { q:'Lixo eletrônico pode ser jogado no lixo comum?', options:['Sim','Não'], a:1 },
    { q:'Onde buscar informação para descarte?', options:['Sites oficiais e pontos de coleta','Redes sociais sem fonte'], a:0 }
  ];

  let qi = 0, score = 0;
  const quizArea = document.getElementById('quiz-area');
  const quizControls = document.getElementById('quiz-controls');

  function renderQuiz(){
    if(qi >= quizData.length){
      localStorage.setItem('sustentapp_score', score);
      const dlg = document.getElementById('final-msg');
      dlg.showModal();
      return;
    }

    const item = quizData[qi];
    quizArea.innerHTML = '';

    const h = document.createElement('h3');
    h.textContent = item.q;
    quizArea.appendChild(h);

    item.options.forEach((opt, index) => {
      const btn = document.createElement('button');
      btn.className = 'card';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        if(index === item.a) score++;
        qi++;
        renderQuiz();
      });
      quizArea.appendChild(btn);
    });

    quizControls.innerHTML = `<p>Pergunta ${qi+1} de ${quizData.length}</p>`;
  }

  renderQuiz();

  document.getElementById('close-final')
    ?.addEventListener('click', () => document.getElementById('final-msg').close());


  // Pontos de coleta simulados
  const points = [
    {
      name:'Ponto Comunitário A', 
      addr:'Rua Central, 100',
      coords: [-23.5508, -46.6340]
    },
    {
      name:'Prefeitura - Coleta', 
      addr:'Av. Principal, 200',
      coords: [-23.5521, -46.6305]
    }
  ];

  // MAPA
  let map = L.map('map').setView([-23.5505, -46.6333], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
  }).addTo(map);

  points.forEach(p => {
    L.marker(p.coords)
      .addTo(map)
      .bindPopup(`<strong>${p.name}</strong><br>${p.addr}`);
  });

  const ul = document.getElementById('points-list');
  points.forEach(p => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${p.name}</strong><br>
      <span>${p.addr}</span> 
      <button class='secondary' data-addr='${p.addr}'>Copiar</button>
    `;
    ul.appendChild(li);
  });

  ul.addEventListener('click', e => {
    if(e.target.matches('button')){
      const addr = e.target.dataset.addr;
      navigator.clipboard?.writeText(addr)
        .then(() => alert('Endereço copiado'));
    }
  });

  // Áudio
  document.getElementById('btn-play-audio')
    ?.addEventListener('click', () => {
      const audio = new Audio('audio/narracao_explicativa.mp3');
      audio.play().catch(() => alert('Áudio não disponível'));
    });

});
