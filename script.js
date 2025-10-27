const form = document.getElementById('quizForm');
const resultadoEl = document.getElementById('resultado');
const resetBtn = document.getElementById('resetBtn');

// Helpers
const normalize = s => s.normalize?.('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
const setErro = (id, msg) => document.getElementById(id).textContent = msg;
const clearErro = id => setErro(id, '');

// Immediate validation handlers
document.getElementById('nome').addEventListener('input', e => {
  if (!e.target.value.trim()) setErro('erroNome','Informe seu nome.');
  else clearErro('erroNome');
});

document.getElementById('idade').addEventListener('input', e => {
  const v = Number(e.target.value);
  if (!v || v < 10 || v > 120) setErro('erroIdade','Idade inválida (10-120).');
  else clearErro('erroIdade');
});

document.getElementById('capital').addEventListener('input', e => {
  if (!e.target.value.trim()) setErro('erroCapital','Preencha a resposta.');
  else clearErro('erroCapital');
});

document.getElementById('segundos').addEventListener('input', e => {
  if (e.target.value === '' || isNaN(Number(e.target.value))) setErro('erroSegundos','Informe um número.');
  else clearErro('erroSegundos');
});

document.querySelectorAll('input[name="mamifero"]').forEach(r => r.addEventListener('change', () => clearErro('erroMamifero')));
document.querySelectorAll('input[name="cor"]').forEach(cb => cb.addEventListener('change', () => clearErro('erroCor')));

// Main submit handler
form.addEventListener('submit', function(e){
  e.preventDefault();
  
  // limpa resultados/feedbacks
  resultadoEl.textContent = '';
  resultadoEl.className = '';
  ['erroNome','erroIdade','erroCapital','erroMamifero','erroCor','erroSegundos'].forEach(clearErro);
  ['feedbackCapital','feedbackMamifero','feedbackCor','feedbackSegundos'].forEach(id => {
    const el = document.getElementById(id);
    el.textContent=''; el.className='feedback';
  });

  // captura
  const nome = document.getElementById('nome').value.trim();
  const idade = Number(document.getElementById('idade').value);
  const capital = document.getElementById('capital').value;
  const mamifero = document.querySelector('input[name="mamifero"]:checked');
  const cores = Array.from(document.querySelectorAll('input[name="cor"]:checked')).map(i=>i.value);
  const segundos = document.getElementById('segundos').value;

  // validação
  let valido = true;
  if (!nome) { setErro('erroNome','Informe seu nome.'); valido = false; }
  if (!idade || idade < 10 || idade > 120) { setErro('erroIdade','Idade inválida (10-120).'); valido = false; }
  if (!capital.trim()) { setErro('erroCapital','Preencha a resposta.'); valido = false; }
  if (!mamifero) { setErro('erroMamifero','Selecione uma opção.'); valido = false; }
  if (cores.length === 0) { setErro('erroCor','Selecione pelo menos uma cor.'); valido = false; }
  if (segundos === '' || isNaN(Number(segundos))) { setErro('erroSegundos','Informe um número válido.'); valido = false; }

  if (!valido) {
    resultadoEl.className = 'alerta';
    resultadoEl.textContent = 'Existem erros no formulário. Corrija-os antes de enviar.';
    return;
  }

  // Processamento e estrutura de controle para avaliar respostas
  let acertos = 0;
  
  // 1) capital
  if (normalize(capital) === 'brasilia' || normalize(capital) === 'brasilía') {
    acertos++;
    const f = document.getElementById('feedbackCapital'); 
    f.textContent = '✓ Correto!'; 
    f.classList.add('correto');
  } else {
    const f = document.getElementById('feedbackCapital'); 
    f.textContent = '✗ Incorreto. Resposta esperada: Brasília.'; 
    f.classList.add('errado');
  }

  // 2) mamífero (baleia)
  if (mamifero.value === 'baleia') {
    acertos++;
    const f = document.getElementById('feedbackMamifero'); 
    f.textContent = '✓ Correto!'; 
    f.classList.add('correto');
  } else {
    const f = document.getElementById('feedbackMamifero'); 
    f.textContent = '✗ Incorreto. A baleia é mamífera.'; 
    f.classList.add('errado');
  }

  // 3) cores primárias (vermelho, azul, amarelo)
  const corretas = ['vermelho','azul','amarelo'];
  const selecionouTodasCorretas = corretas.every(c=>cores.includes(c));
  const selecionouVerde = cores.includes('verde');
  if (selecionouTodasCorretas && !selecionouVerde && cores.length===3) {
    acertos++;
    const f = document.getElementById('feedbackCor'); 
    f.textContent = '✓ Correto!'; 
    f.classList.add('correto');
  } else {
    const f = document.getElementById('feedbackCor'); 
    f.textContent = '✗ Incorreto. Cores primárias: Vermelho, Azul e Amarelo.'; 
    f.classList.add('errado');
  }

  // 4) segundos (2 minutos = 120)
  if (Number(segundos) === 120) {
    acertos++;
    const f = document.getElementById('feedbackSegundos'); 
    f.textContent = '✓ Correto!'; 
    f.classList.add('correto');
  } else {
    const f = document.getElementById('feedbackSegundos'); 
    f.textContent = '✗ Incorreto. 2 minutos = 120 segundos.'; 
    f.classList.add('errado');
  }

  // cálculo e mensagem final
  const total = 4;
  const pontos = acertos;
  const pct = Math.round((pontos/total)*100);
  resultadoEl.className = pct >= 75 ? 'sucesso' : 'alerta';
  resultadoEl.innerHTML = `<strong>${nome}</strong>, você acertou <strong>${pontos} de ${total}</strong> perguntas (${pct}%).`;
});

// Botão limpar
resetBtn.addEventListener('click', () => {
  form.reset();
  ['erroNome','erroIdade','erroCapital','erroMamifero','erroCor','erroSegundos'].forEach(clearErro);
  ['feedbackCapital','feedbackMamifero','feedbackCor','feedbackSegundos'].forEach(id => {
    const el = document.getElementById(id);
    el.textContent=''; el.className='feedback';
  });
  resultadoEl.textContent=''; resultadoEl.className='';
});
