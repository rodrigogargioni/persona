const SECTIONS = [
  {
    id: 'A',
    title: 'Origem',
    subtitle: '"De onde eu vim"',
    description: 'As pessoas seguem quem tem história, não quem tem empresa.',
    questions: [
      { id: 'A1', text: 'Onde você nasceu e cresceu? Cidade pequena? Periferia? Interior?', hint: 'Descreve o ambiente — como era a casa, o bairro, a situação financeira da família.' },
      { id: 'A2', text: 'Qual foi o trabalho mais difícil que você já teve na vida?', hint: 'Aquele que te fez pensar "preciso mudar minha vida."' },
      { id: 'A3', text: 'Teve algum momento em que você estava no fundo do poço?', hint: 'Sem dinheiro, sem perspectiva, endividado? Descreve o que você sentia nessa época.' },
      { id: 'A4', text: 'Qual foi a primeira vez que você dirigiu um carro? E a primeira vez que dirigiu um carro de luxo ou executivo?', hint: 'O que sentiu?' },
      { id: 'A5', text: 'Alguém duvidou de você quando disse que ia empreender com transporte?', hint: 'Família, amigo, esposa? O que disseram?' },
      { id: 'A6', text: 'Teve algum sacrifício grande que você fez pra chegar até aqui?', hint: 'Algo que abriu mão — tempo com família, um emprego estável, dinheiro guardado?' }
    ]
  },
  {
    id: 'B',
    title: 'A Virada',
    subtitle: '"O dia que tudo mudou"',
    description: 'Todo bom perfil tem um ponto de virada. É o clímax da história.',
    questions: [
      { id: 'B7', text: 'Qual foi o exato momento em que você decidiu entrar no transporte executivo?', hint: 'Foi uma conversa? Uma situação que viveu? Uma oportunidade que apareceu? Conta com o máximo de detalhe — onde estava, o que sentiu.' },
      { id: 'B8', text: 'Como foi a primeira corrida executiva que você fez (ou que sua empresa fez)?', hint: 'Lembra do cliente, do carro, do trajeto?' },
      { id: 'B9', text: 'Qual foi o primeiro sinal de que "isso aqui pode virar grande"?', hint: 'Uma corrida especial, um contrato, um elogio, um número?' },
      { id: 'B10', text: 'Já perdeu tudo ou quase tudo em algum momento do negócio?', hint: 'O que aconteceu e como se reergueu?' }
    ]
  },
  {
    id: 'C',
    title: 'Expertise e Método',
    subtitle: '"O que eu sei que ninguém ensina"',
    description: 'Base do curso e do posicionamento como autoridade.',
    questions: [
      { id: 'C11', text: 'Quantos anos de experiência você tem com transporte/direção/atendimento ao público?' },
      { id: 'C12', text: 'Quantas corridas executivas você já fez ou supervisou na vida?', hint: 'Mesmo estimativa — "mais de 5.000" já funciona.' },
      { id: 'C13', text: 'Qual é o PIOR erro que um motorista executivo comete?', hint: 'Aquele que faz perder o cliente pra sempre.' },
      { id: 'C14', text: 'E qual é a coisa mais simples que um motorista pode fazer pra impressionar um executivo?', hint: 'Aquele detalhe que ninguém faz.' },
      { id: 'C15', text: 'Tem algum "código" ou regra pessoal que você segue no atendimento?', hint: 'Tipo "nunca faço X" ou "sempre faço Y". Lista tudo que vier na cabeça.' },
      { id: 'C16', text: 'Como você treina seus motoristas hoje?', hint: 'O que ensina primeiro? Tem algum checklist, algum passo a passo?' },
      { id: 'C17', text: 'O que diferencia um motorista de app de um motorista executivo de verdade?', hint: 'Comportamento, postura, roupa, fala, carro, tudo.' },
      { id: 'C18', text: 'Qual é o tipo de cliente mais difícil de atender? E como lida com ele?' },
      { id: 'C19', text: 'Tem alguma técnica de direção que você usa?', hint: 'Frenagem suave, antecipação de trânsito, rota alternativa, etc.' },
      { id: 'C20', text: 'O que um motorista precisa saber sobre São Paulo que só a experiência ensina?', hint: 'Atalhos, horários, comportamento do trânsito em cada região.' }
    ]
  },
  {
    id: 'D',
    title: 'Histórias Reais',
    subtitle: '"Coisas que vivi no volante"',
    description: 'Cada história dessas vira um post, um Reels, um carrossel.',
    questions: [
      { id: 'D21', text: 'Qual foi o cliente mais famoso ou importante que você já atendeu?', hint: 'Pode falar sem citar nome — "um CEO de multinacional", "um cantor famoso".' },
      { id: 'D22', text: 'Já aconteceu alguma situação de emergência ou perigo durante uma corrida?', hint: 'Acidente, assalto, pane, cliente passando mal.' },
      { id: 'D23', text: 'Qual foi a corrida mais longa (em distância ou em horas) que você já fez?' },
      { id: 'D24', text: 'Já aconteceu algo engraçado ou inusitado que te marcou?', hint: 'Algo que te fez rir na hora ou depois?' },
      { id: 'D25', text: 'Já teve um cliente que chegou bravo/estressado e saiu elogiando o serviço?', hint: 'O que você fez de diferente?' },
      { id: 'D26', text: 'Já perdeu um cliente importante? O que aconteceu e o que aprendeu com isso?' },
      { id: 'D27', text: 'Tem alguma história de aeroporto marcante?', hint: 'Atraso de voo, correria, espera de madrugada.' },
      { id: 'D28', text: 'Já fez uma corrida que te emocionou?', hint: 'Levar alguém ao hospital, ajudar em uma situação difícil, etc.' }
    ]
  },
  {
    id: 'E',
    title: 'Visão de Mundo',
    subtitle: '"No que eu acredito"',
    description: 'Define o tom de voz e os pilares de opinião do perfil.',
    questions: [
      { id: 'E29', text: 'O que você acha que está QUEBRADO no mercado de transporte executivo hoje?' },
      { id: 'E30', text: 'Por que o Uber Black NÃO é transporte executivo de verdade?', hint: 'Qual é sua crítica honesta?' },
      { id: 'E31', text: 'O que você pensa sobre os motoristas de app que reclamam mas não investem em si mesmos?' },
      { id: 'E32', text: 'Você acredita que qualquer pessoa pode ser motorista executivo ou precisa de um perfil específico?' },
      { id: 'E33', text: 'O que você diria pra um motorista de Uber que quer migrar pro executivo?', hint: 'Qual é o primeiro passo?' },
      { id: 'E34', text: 'Existe algo que te revolta no mercado?', hint: 'Exploração do motorista? Empresas que cobram caro e entregam mal? Falta de profissionalismo?' },
      { id: 'E35', text: 'Qual conselho você daria para você mesmo de 5 anos atrás?' }
    ]
  },
  {
    id: 'F',
    title: 'O Curso',
    subtitle: '"O que eu vou ensinar"',
    description: 'Validar a proposta e entender como ele pensa o ensino.',
    questions: [
      { id: 'F36', text: 'Se você fosse ensinar alguém do zero a ser motorista executivo, por onde começaria?', hint: 'Quais seriam as 5 primeiras coisas?' },
      { id: 'F37', text: 'Quais são os módulos/temas que você acha essencial ensinar?', hint: 'Ex: apresentação pessoal, direção defensiva, atendimento, rota, manutenção do carro, etc.' },
      { id: 'F38', text: 'Quanto um bom motorista executivo ganha por mês em SP? E quanto um motorista de app comum ganha?', hint: 'O gap de renda é o argumento de venda do curso.' },
      { id: 'F39', text: 'Você tem histórias de motoristas que começaram sem saber nada e hoje faturam bem?', hint: 'Consegue contar pelo menos uma?' },
      { id: 'F40', text: 'Quem é o aluno ideal do seu curso?', hint: 'Motorista de app que quer ganhar mais? Desempregado buscando nova profissão? Motorista CLT que quer virar autônomo?' },
      { id: 'F41', text: 'O que um motorista precisa investir pra começar no executivo?', hint: 'Carro, roupa, acessórios, comportamento — quanto custa no total?' },
      { id: 'F42', text: 'Você toparia mostrar bastidores do treinamento dos seus motoristas?', hint: 'Gravar vídeos ensinando coisas práticas?' }
    ]
  },
  {
    id: 'G',
    title: 'Identidade Visual e Presença',
    subtitle: '"Como o mundo me vê"',
    description: 'Pra definir como o perfil vai ser esteticamente.',
    questions: [
      { id: 'G43', text: 'Como você se veste quando vai trabalhar?', hint: 'Terno completo? Camisa social sem gravata? Calça e polo?' },
      { id: 'G44', text: 'Qual é o carro que você mais gosta de dirigir/usar no trabalho?', hint: 'Modelo e cor — vira cenário dos conteúdos.' },
      { id: 'G45', text: 'Tem algum acessório que é "sua marca"?', hint: 'Relógio, óculos, perfume, sapato? Detalhes constroem personagem.' },
      { id: 'G46', text: 'Como é seu jeito de falar?', hint: 'Mais sério e direto ou mais tranquilo e simpático? Usa gíria? É formal?' },
      { id: 'G47', text: 'Tem algum bordão ou frase que repete muito?', hint: 'Algo que seus motoristas ou amigos associam a você?' },
      { id: 'G48', text: 'Manda 3 fotos que você acha que representam quem você é.', hint: 'Podem ser do trabalho, pessoais, de viagem, qualquer coisa. Use o upload de imagem abaixo.' }
    ]
  }
];

let responseId = null;
let currentSection = 0;
let answeredQuestions = new Set();

function startQuestionnaire() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();

  if (!name || !email) {
    alert('Por favor, preencha seu nome e e-mail.');
    return;
  }

  fetch('/api/responses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email })
  })
  .then(r => r.json())
  .then(data => {
    responseId = data.id;
    localStorage.setItem('responseId', responseId);
    document.getElementById('registrationScreen').style.display = 'none';
    document.getElementById('questionnaireScreen').style.display = 'block';
    renderSections();
    renderSectionIndicators();
    showSection(0);
  });
}

function renderSections() {
  const container = document.getElementById('sectionsContainer');
  container.innerHTML = '';

  SECTIONS.forEach((section, sIndex) => {
    const sectionEl = document.createElement('div');
    sectionEl.className = 'section';
    sectionEl.id = `section-${section.id}`;

    let html = `
      <div class="section-header">
        <span class="section-tag">Seção ${section.id}</span>
        <h2>${section.title} — ${section.subtitle}</h2>
        <p>${section.description}</p>
      </div>
    `;

    section.questions.forEach(q => {
      html += `
        <div class="question-card" id="card-${q.id}">
          <div class="question-number">Pergunta ${q.id.replace(/[A-G]/, '')}</div>
          <div class="question-text">${q.text}</div>
          ${q.hint ? `<div class="question-hint">${q.hint}</div>` : ''}
          <div class="form-group">
            <textarea
              id="answer-${q.id}"
              placeholder="Escreva sua resposta aqui..."
              onblur="saveAnswer('${q.id}', '${section.id}')"
            ></textarea>
          </div>
          <div class="image-upload">
            <label class="image-upload-label" for="image-${q.id}">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Anexar imagem (opcional)
              <input type="file" id="image-${q.id}" accept="image/*" onchange="previewImage('${q.id}', '${section.id}', this)">
            </label>
            <div class="image-preview" id="preview-${q.id}">
              <img id="preview-img-${q.id}">
              <span class="remove-image" onclick="removeImage('${q.id}')">✕ Remover</span>
            </div>
          </div>
        </div>
      `;
    });

    html += `
      <div class="section-nav">
        ${sIndex > 0 ? `<button class="btn btn-outline" onclick="showSection(${sIndex - 1})">← Seção anterior</button>` : '<div></div>'}
        ${sIndex < SECTIONS.length - 1
          ? `<button class="btn btn-primary" onclick="showSection(${sIndex + 1})">Próxima seção →</button>`
          : `<button class="btn btn-primary" onclick="completeQuestionnaire()">Finalizar questionário ✓</button>`
        }
      </div>
    `;

    sectionEl.innerHTML = html;
    container.appendChild(sectionEl);
  });
}

function renderSectionIndicators() {
  const container = document.getElementById('sectionIndicators');
  container.innerHTML = '';
  SECTIONS.forEach((section, i) => {
    const dot = document.createElement('div');
    dot.className = 'section-dot';
    dot.title = `Seção ${section.id}: ${section.title}`;
    dot.onclick = () => showSection(i);
    container.appendChild(dot);
  });
}

function showSection(index) {
  currentSection = index;
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(`section-${SECTIONS[index].id}`).classList.add('active');

  document.querySelectorAll('.section-dot').forEach((dot, i) => {
    dot.classList.remove('active');
    if (i === index) dot.classList.add('active');
  });

  document.getElementById('progressLabel').textContent =
    `Seção ${SECTIONS[index].id} — ${SECTIONS[index].title}`;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function saveAnswer(questionId, sectionId) {
  const textarea = document.getElementById(`answer-${questionId}`);
  const text = textarea.value.trim();
  if (!text) return;

  const formData = new FormData();
  formData.append('question_id', questionId);
  formData.append('section', sectionId);
  formData.append('answer_text', text);

  const fileInput = document.getElementById(`image-${questionId}`);
  if (fileInput.files.length > 0) {
    formData.append('image', fileInput.files[0]);
  }

  fetch(`/api/responses/${responseId}/answer`, {
    method: 'POST',
    body: formData
  })
  .then(r => r.json())
  .then(data => {
    if (data.success) {
      answeredQuestions.add(questionId);
      updateProgress(data.progress);
      document.getElementById(`card-${questionId}`).classList.add('answered');
      showSaveIndicator();
    }
  });
}

function previewImage(questionId, sectionId, input) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const preview = document.getElementById(`preview-${questionId}`);
      const img = document.getElementById(`preview-img-${questionId}`);
      img.src = e.target.result;
      preview.style.display = 'block';
    };
    reader.readAsDataURL(input.files[0]);

    const textarea = document.getElementById(`answer-${questionId}`);
    if (textarea.value.trim()) {
      saveAnswer(questionId, sectionId);
    }
  }
}

function removeImage(questionId) {
  const preview = document.getElementById(`preview-${questionId}`);
  const input = document.getElementById(`image-${questionId}`);
  preview.style.display = 'none';
  input.value = '';
}

function updateProgress(progress) {
  document.getElementById('progressFill').style.width = `${progress}%`;
  document.getElementById('progressPercent').textContent = `${progress}%`;

  SECTIONS.forEach((section, i) => {
    const sectionQuestions = section.questions.map(q => q.id);
    const answered = sectionQuestions.filter(id => answeredQuestions.has(id)).length;
    const dot = document.querySelectorAll('.section-dot')[i];
    if (answered === sectionQuestions.length) {
      dot.classList.add('completed');
    }
  });
}

function showSaveIndicator() {
  const indicator = document.getElementById('saveIndicator');
  indicator.style.display = 'block';
  setTimeout(() => { indicator.style.display = 'none'; }, 2000);
}

function completeQuestionnaire() {
  fetch(`/api/responses/${responseId}/complete`, { method: 'POST' })
  .then(r => r.json())
  .then(data => {
    if (data.success) {
      document.getElementById('questionnaireScreen').style.display = 'none';
      document.getElementById('completionScreen').classList.add('active');
      localStorage.removeItem('responseId');
    }
  });
}

// Check for existing session
window.addEventListener('DOMContentLoaded', () => {
  const savedId = localStorage.getItem('responseId');
  if (savedId) {
    responseId = savedId;
    document.getElementById('registrationScreen').style.display = 'none';
    document.getElementById('questionnaireScreen').style.display = 'block';
    renderSections();
    renderSectionIndicators();
    showSection(0);
  }
});
