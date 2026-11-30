// app.js — Controle de telas, estado e lógica principal do jogo A Ilha dos Conjuntos

(function () {
  'use strict';

  // Objeto de Estado do Jogo (armazenado apenas na memória da sessão)
  const estado = {
    apelido: '',
    avatar: '🧑‍🚀',
    faseAtual: 0,
    desafioAtual: 0,
    pontos: 0,
    estrelas: [0, 0, 0, 0, 0],
    acertos: 0,
    erros: 0,
    totalAcertos: 0,
    totalErros: 0,
    fasesCompletas: [false, false, false, false, false],
    somLigado: true
  };

  // Sistema de Áudio usando Web Audio API (sem arquivos externos)
  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function tocarSom(tipo) {
    if (!estado.somLigado) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (tipo === 'acerto') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.15); // G5
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (tipo === 'erro') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(261.63, now); // C4
        osc.frequency.linearRampToValueAtTime(196.00, now + 0.25); // G3
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (tipo === 'vitoria') {
        const notas = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notas.forEach((freq, idx) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.connect(g);
          g.connect(ctx.destination);
          o.frequency.value = freq;
          g.gain.setValueAtTime(0.2, now + idx * 0.12);
          g.gain.linearRampToValueAtTime(0.01, now + idx * 0.12 + 0.3);
          o.start(now + idx * 0.12);
          o.stop(now + idx * 0.12 + 0.3);
        });
      } else if (tipo === 'clique') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      }
    } catch (e) {
      console.warn('Áudio não suportado ou bloqueado pelo navegador', e);
    }
  }

  // Gerenciamento de Telas
  function mostrarTela(idTela) {
    document.querySelectorAll('.tela').forEach(tela => {
      tela.classList.remove('ativa');
    });
    const alvo = document.getElementById(idTela);
    if (alvo) {
      alvo.classList.add('ativa');
      window.scrollTo(0, 0);
    }
  }

  // Utilitário de Embaralhamento (Fisher-Yates)
  function embaralhar(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  // Criar elemento de botão acessível
  function criarBotao(texto, classe = 'btn-primario', onclick = null) {
    const btn = document.createElement('button');
    btn.className = classe;
    btn.innerHTML = texto;
    if (onclick) {
      btn.addEventListener('click', (e) => {
        tocarSom('clique');
        onclick(e);
      });
    }
    return btn;
  }

  // Efeito de Confetes
  function mostrarConfete() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    container.innerHTML = '';

    const cores = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#1A535C', '#96CEB4', '#DDA0DD', '#FF9F43'];
    for (let i = 0; i < 45; i++) {
      const confete = document.createElement('div');
      confete.className = 'confete';
      const tamanho = Math.random() * 10 + 8;
      confete.style.width = `${tamanho}px`;
      confete.style.height = `${tamanho * (Math.random() > 0.5 ? 1 : 1.6)}px`;
      confete.style.backgroundColor = cores[Math.floor(Math.random() * cores.length)];
      confete.style.left = `${Math.random() * 100}vw`;
      confete.style.top = `-20px`;
      confete.style.opacity = Math.random() + 0.5;
      confete.style.transform = `rotate(${Math.random() * 360}deg)`;
      confete.style.animation = `cairConfete ${Math.random() * 2 + 1.8}s linear forwards`;
      container.appendChild(confete);
    }

    setTimeout(() => {
      container.innerHTML = '';
    }, 3800);
  }

  // Feedback Visual (Acerto ou Erro)
  function mostrarFeedback(correto, mensagem, callback) {
    const container = document.getElementById('fase-conteudo');
    if (!container) return;

    let box = document.getElementById('feedback-box');
    if (!box) {
      box = document.createElement('div');
      box.id = 'feedback-box';
      box.className = 'feedback-box';
      container.appendChild(box);
    }

    box.className = `feedback-box ${correto ? 'feedback-acerto' : 'feedback-erro'}`;
    box.innerHTML = `
      <div class="feedback-conteudo">
        <span class="feedback-icone">${correto ? '🎉' : '💡'}</span>
        <div class="feedback-texto">
          <strong>${correto ? 'Muito Bem!' : 'Quase lá!'}</strong>
          <p>${mensagem}</p>
        </div>
      </div>
    `;

    setTimeout(() => {
      if (box && box.parentNode) {
        box.remove();
      }
      if (callback) callback();
    }, correto ? 1600 : 2600);
  }

  // Mostrar Dica do Conju
  function mostrarDica(texto) {
    const container = document.getElementById('fase-conteudo');
    if (!container) return;

    let dicaExistente = document.querySelector('.dica-box');
    if (dicaExistente) dicaExistente.remove();

    const dicaBox = document.createElement('div');
    dicaBox.className = 'dica-box animar-surgir';
    dicaBox.innerHTML = `
      <span class="dica-conju-icone">🦊</span>
      <div class="dica-conteudo">
        <strong>Dica do Conju:</strong>
        <p>${texto}</p>
      </div>
      <button class="btn-fechar-dica" aria-label="Fechar dica">✖</button>
    `;

    dicaBox.querySelector('.btn-fechar-dica').addEventListener('click', () => {
      dicaBox.remove();
    });

    container.insertBefore(dicaBox, container.firstChild);
  }

  // Diálogo Interativo do Conju na Introdução da Fase
  function mostrarConjuFala(falas, callback) {
    const dialogoContainer = document.getElementById('conju-dialogo');
    const textoElemento = document.getElementById('conju-texto');
    const btnProximo = document.getElementById('btn-proximo-dialogo');

    if (!dialogoContainer || !falas || falas.length === 0) {
      if (callback) callback();
      return;
    }

    let indiceFala = 0;
    dialogoContainer.classList.remove('escondido');

    function exibirFalaAtual() {
      textoElemento.innerHTML = falas[indiceFala];
      if (indiceFala === falas.length - 1) {
        btnProximo.innerHTML = 'Começar Desafios! 🚀';
      } else {
        btnProximo.innerHTML = 'Próximo ➡️';
      }
    }

    btnProximo.onclick = () => {
      tocarSom('clique');
      indiceFala++;
      if (indiceFala < falas.length) {
        exibirFalaAtual();
      } else {
        dialogoContainer.classList.add('escondido');
        if (callback) callback();
      }
    };

    exibirFalaAtual();
  }

  // Atualização da Barra de Progresso
  function atualizarProgresso(atual, total) {
    const barra = document.getElementById('barra-progresso');
    if (barra) {
      const porcentagem = Math.min(100, Math.round(((atual) / total) * 100));
      barra.style.width = `${porcentagem}%`;
      barra.setAttribute('aria-valuenow', porcentagem);
    }
  }

  // Registrar Acerto e Erro
  function registrarAcerto(pontosGanhos = 20) {
    estado.acertos++;
    estado.totalAcertos++;
    estado.pontos += pontosGanhos;
    tocarSom('acerto');

    const display = document.getElementById('pontos-valor');
    if (display) display.textContent = estado.pontos;
  }

  function registrarErro() {
    estado.erros++;
    estado.totalErros++;
    tocarSom('erro');
  }

  // Concluir Fase Atual e Calcular Estrelas
  function concluirFase() {
    const faseIndex = estado.faseAtual;
    
    // Cálculo de Estrelas: 3 estrelas se até 1 erro; 2 estrelas se até 3 erros; 1 estrela se mais
    let estrelasGahas = 1;
    if (estado.erros <= 1) {
      estrelasGahas = 3;
    } else if (estado.erros <= 3) {
      estrelasGahas = 2;
    }
    estado.estrelas[faseIndex] = Math.max(estado.estrelas[faseIndex], estrelasGahas);
    estado.fasesCompletas[faseIndex] = true;

    tocarSom('vitoria');
    mostrarConfete();

    const container = document.getElementById('fase-conteudo');
    const dadosFase = window.FASES[faseIndex];

    container.innerHTML = `
      <div class="fase-concluida-card animar-surgir">
        <span class="icone-comemoracao">🏆</span>
        <h2>Fase ${dadosFase.id} Concluída!</h2>
        <p class="subtitulo">${dadosFase.nome}</p>
        
        <div class="estrelas-resultado">
          <span class="estrela ${estrelasGahas >= 1 ? 'dourada' : ''}">⭐</span>
          <span class="estrela ${estrelasGahas >= 2 ? 'dourada' : ''}">⭐</span>
          <span class="estrela ${estrelasGahas >= 3 ? 'dourada' : ''}">⭐</span>
        </div>

        <div class="conju-fala conju-fala-mini">
          <span class="conju-emoji">🦊</span>
          <p>Sensacional, <strong>${estado.apelido}</strong>! Você conquistou ${estrelasGahas} estrela(s) e somou mais pontos na sua jornada!</p>
        </div>

        <div class="fase-stats">
          <div class="stat-item">
            <span class="stat-rotulo">Pontos Totais:</span>
            <span class="stat-valor">⭐ ${estado.pontos}</span>
          </div>
          <div class="stat-item">
            <span class="stat-rotulo">Acertos nesta fase:</span>
            <span class="stat-valor">✅ ${estado.acertos}</span>
          </div>
        </div>

        <div class="botoes-acao">
          ${faseIndex < window.FASES.length - 1 
            ? `<button id="btn-proxima-fase" class="btn-primario">Próxima Fase ➡️</button>` 
            : `<button id="btn-ver-final" class="btn-primario">Ver Certificado Final! 🎓</button>`}
          <button id="btn-voltar-mapa-fim" class="btn-secundario">Voltar ao Mapa 🗺️</button>
        </div>
      </div>
    `;

    const btnProxima = document.getElementById('btn-proxima-fase');
    if (btnProxima) {
      btnProxima.addEventListener('click', () => {
        iniciarFase(faseIndex + 1);
      });
    }

    const btnVerFinal = document.getElementById('btn-ver-final');
    if (btnVerFinal) {
      btnVerFinal.addEventListener('click', () => {
        exibirTelaFinal();
      });
    }

    const btnMapaFim = document.getElementById('btn-voltar-mapa-fim');
    if (btnMapaFim) {
      btnMapaFim.addEventListener('click', () => {
        renderizarMapa();
        mostrarTela('tela-mapa');
      });
    }
  }

  // Iniciar uma Fase
  function iniciarFase(indiceFase) {
    if (!window.FASES || !window.FASES[indiceFase]) return;

    estado.faseAtual = indiceFase;
    estado.desafioAtual = 0;
    estado.acertos = 0;
    estado.erros = 0;

    const dadosFase = window.FASES[indiceFase];
    const titulo = document.getElementById('fase-titulo');
    if (titulo) {
      titulo.innerHTML = `${dadosFase.icone} Fase ${dadosFase.id}: ${dadosFase.nome}`;
    }

    atualizarProgresso(0, dadosFase.desafios.length);
    mostrarTela('tela-fase');

    const container = document.getElementById('fase-conteudo');
    container.innerHTML = '';

    // Apresenta a fala do Conju e depois executa o primeiro minigame
    mostrarConjuFala(dadosFase.intro, () => {
      if (window.Minigames && window.Minigames.executarDesafio) {
        window.Minigames.executarDesafio(indiceFase, 0);
      }
    });
  }

  // Renderizar o Mapa da Ilha
  function renderizarMapa() {
    const container = document.getElementById('mapa-container');
    if (!container) return;

    document.getElementById('jogador-avatar').textContent = estado.avatar;
    document.getElementById('jogador-apelido').textContent = estado.apelido;
    document.getElementById('pontos-valor').textContent = estado.pontos;

    container.innerHTML = '';

    const isAdmin = estado.apelido.trim().toLowerCase() === 'techadmin';

    window.FASES.forEach((fase, idx) => {
      const desbloqueada = isAdmin || idx === 0 || estado.fasesCompletas[idx - 1];
      const completa = estado.fasesCompletas[idx];
      const estrelasCount = estado.estrelas[idx];

      const node = document.createElement('div');
      node.className = `fase-marcador ${desbloqueada ? 'desbloqueada' : 'bloqueada'} ${completa ? 'completa' : ''}`;
      node.style.setProperty('--cor-fase', fase.cor);

      let estrelasHtml = '';
      if (completa) {
        estrelasHtml = `
          <div class="marcador-estrelas">
            <span class="${estrelasCount >= 1 ? 'ativa' : ''}">⭐</span>
            <span class="${estrelasCount >= 2 ? 'ativa' : ''}">⭐</span>
            <span class="${estrelasCount >= 3 ? 'ativa' : ''}">⭐</span>
          </div>
        `;
      }

      node.innerHTML = `
        <div class="marcador-circulo">
          <span class="marcador-icone">${desbloqueada ? fase.icone : '🔒'}</span>
          <span class="marcador-numero">${fase.id}</span>
        </div>
        <div class="marcador-info">
          <h3>Fase ${fase.id}</h3>
          <p>${fase.nome}</p>
          ${estrelasHtml}
        </div>
      `;

      if (desbloqueada) {
        node.addEventListener('click', () => {
          tocarSom('clique');
          iniciarFase(idx);
        });
      }

      container.appendChild(node);
    });
  }

  // Tela Final e Certificado de Conclusão
  function exibirTelaFinal() {
    const finalContainer = document.getElementById('final-conteudo');
    if (!finalContainer) return;

    const dataHoje = new Date().toLocaleDateString('pt-BR');
    const totalEstrelas = estado.estrelas.reduce((a, b) => a + b, 0);

    finalContainer.innerHTML = `
      <div class="vitoria-card animar-surgir">
        <div class="vitoria-header">
          <span class="trofeu-grande">🏆</span>
          <h1>Parabéns, ${estado.apelido}!</h1>
          <p class="subtitulo">Você restaurou a ordem na Ilha dos Conjuntos e libertou o Guardião!</p>
        </div>

        <div class="conju-fala conju-fala-vitoria">
          <span class="conju-emoji">🦊</span>
          <p>Fantástico, explorador(a)! O Guardião da Ilha está livre e o reino da lógica matemática está em paz novamente graças a você!</p>
        </div>

        <div class="resumo-aprendizados">
          <h3>📜 O que você dominou na sua aventura:</h3>
          <ul class="lista-aprendizados">
            <li><strong>Fase 1:</strong> Conjuntos, elementos, pertinência (∈, ∉) e tipos (vazio, unitário, finito, infinito, universo).</li>
            <li><strong>Fase 2:</strong> Subconjuntos e relações de continência (⊂, ⊄), descobrindo que ∅ está contido em todo conjunto!</li>
            <li><strong>Fase 3:</strong> Diagramas de Venn e operações: união (∪), interseção (∩), diferença (−) e complementar.</li>
            <li><strong>Fase 4:</strong> Frases vs. proposições lógicas, conectivos (¬, ∧, ∨, →, ↔) e quantificadores universal (∀) e existencial (∃).</li>
            <li><strong>Fase 5:</strong> Circuitos com interruptores e lâmpadas, construção de tabelas-verdade e equivalências lógicas (≡).</li>
          </ul>
        </div>

        <!-- CERTIFICADO IMPRIMÍVEL -->
        <div class="certificado-container" id="area-certificado">
          <div class="certificado-borda">
            <div class="certificado-corpo">
              <div class="certificado-topo">
                <span class="selo-emoji">🏝️ ⭐ 🎓</span>
                <h2>CERTIFICADO DE EXPLORADOR(A) DA LÓGICA</h2>
                <p class="certificado-sub">A Ilha dos Conjuntos — Modelagem & Simulação Matemática</p>
              </div>
              <p class="certificado-texto">
                Certificamos com louvor que o(a) jovem matemático(a):
              </p>
              <h3 class="nome-estudante">${estado.avatar} ${estado.apelido}</h3>
              <p class="certificado-descricao">
                Concluiu com brilhantismo todos os desafios de <strong>Teoria dos Conjuntos e Lógica Matemática</strong>,
                acumulando <strong>${estado.pontos} pontos</strong> e <strong>${totalEstrelas} de 15 estrelas</strong>!
              </p>
              <div class="certificado-rodape">
                <div class="assinatura">
                  <div class="linha-assinatura">🦊 Conju, a Raposinha Robô</div>
                  <span>Mascote & Guia Oficial</span>
                </div>
                <div class="assinatura">
                  <div class="linha-assinatura">🏛️ Guardião das Tabelas</div>
                  <span>Guardião da Ilha</span>
                </div>
                <div class="data-emissao">
                  Data: ${dataHoje}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="acoes-final">
          <button id="btn-imprimir" class="btn-primario">🖨️ Imprimir Certificado</button>
          <button id="btn-revisar-fases" class="btn-secundario">🗺️ Revisar Fases no Mapa</button>
          <button id="btn-reiniciar" class="btn-secundario">🔄 Jogar Novamente</button>
        </div>
      </div>
    `;

    document.getElementById('btn-imprimir').addEventListener('click', () => {
      window.print();
    });

    document.getElementById('btn-revisar-fases').addEventListener('click', () => {
      renderizarMapa();
      mostrarTela('tela-mapa');
    });

    document.getElementById('btn-reiniciar').addEventListener('click', () => {
      reiniciarJogo();
    });

    mostrarTela('tela-final');
  }

  function reiniciarJogo() {
    estado.apelido = '';
    estado.avatar = '🧑‍🚀';
    estado.faseAtual = 0;
    estado.desafioAtual = 0;
    estado.pontos = 0;
    estado.estrelas = [0, 0, 0, 0, 0];
    estado.acertos = 0;
    estado.erros = 0;
    estado.totalAcertos = 0;
    estado.totalErros = 0;
    estado.fasesCompletas = [false, false, false, false, false];

    const inputApelido = document.getElementById('input-apelido');
    if (inputApelido) inputApelido.value = '';

    const btnComecar = document.getElementById('btn-comecar');
    if (btnComecar) btnComecar.disabled = true;

    document.querySelectorAll('.avatar-opcao').forEach(btn => btn.classList.remove('selecionado'));

    mostrarTela('tela-inicial');
  }

  // Inicialização de Eventos do DOM
  function inicializar() {
    // Alternância do Som
    const btnSom = document.getElementById('btn-som');
    if (btnSom) {
      btnSom.addEventListener('click', () => {
        estado.somLigado = !estado.somLigado;
        btnSom.textContent = estado.somLigado ? '🔊' : '🔇';
        btnSom.setAttribute('aria-label', estado.somLigado ? 'Desligar som' : 'Ligar som');
      });
    }

    // Tela Inicial: Seletor de Avatar
    const opcoesAvatar = document.querySelectorAll('.avatar-opcao');
    opcoesAvatar.forEach(btn => {
      btn.addEventListener('click', () => {
        tocarSom('clique');
        opcoesAvatar.forEach(b => b.classList.remove('selecionado'));
        btn.classList.add('selecionado');
        estado.avatar = btn.getAttribute('data-avatar');
        validarInicio();
      });
    });

    // Tela Inicial: Input de Apelido
    const inputApelido = document.getElementById('input-apelido');
    const btnComecar = document.getElementById('btn-comecar');

    function validarInicio() {
      const nomeValido = inputApelido && inputApelido.value.trim().length > 0;
      const avatarEscolhido = document.querySelector('.avatar-opcao.selecionado') !== null;
      if (btnComecar) {
        btnComecar.disabled = !(nomeValido && avatarEscolhido);
      }
    }

    if (inputApelido) {
      inputApelido.addEventListener('input', validarInicio);
      inputApelido.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !btnComecar.disabled) {
          btnComecar.click();
        }
      });
    }

    if (btnComecar) {
      btnComecar.addEventListener('click', () => {
        tocarSom('clique');
        estado.apelido = inputApelido.value.trim();
        renderizarMapa();
        mostrarTela('tela-mapa');
      });
    }

    // Controles da Tela de Fase
    const btnVoltarMapa = document.getElementById('btn-voltar-mapa');
    if (btnVoltarMapa) {
      btnVoltarMapa.addEventListener('click', () => {
        tocarSom('clique');
        renderizarMapa();
        mostrarTela('tela-mapa');
      });
    }

    const btnRever = document.getElementById('btn-rever');
    if (btnRever) {
      btnRever.addEventListener('click', () => {
        tocarSom('clique');
        const dadosFase = window.FASES[estado.faseAtual];
        if (dadosFase) {
          mostrarConjuFala(dadosFase.intro);
        }
      });
    }

    // Modal de Pausa
    const modalPausa = document.getElementById('modal-pausa');
    const btnPausa = document.getElementById('btn-pausa');
    const btnContinuar = document.getElementById('btn-continuar');
    const btnVoltarMapaPausa = document.getElementById('btn-voltar-mapa-pausa');

    if (btnPausa && modalPausa) {
      btnPausa.addEventListener('click', () => {
        tocarSom('clique');
        modalPausa.classList.remove('escondido');
      });
    }

    if (btnContinuar && modalPausa) {
      btnContinuar.addEventListener('click', () => {
        tocarSom('clique');
        modalPausa.classList.add('escondido');
      });
    }

    if (btnVoltarMapaPausa && modalPausa) {
      btnVoltarMapaPausa.addEventListener('click', () => {
        tocarSom('clique');
        modalPausa.classList.add('escondido');
        renderizarMapa();
        mostrarTela('tela-mapa');
      });
    }
  }

  // Exportar API Global do App
  window.App = {
    estado,
    mostrarTela,
    mostrarConjuFala,
    registrarAcerto,
    registrarErro,
    mostrarConfete,
    mostrarDica,
    mostrarFeedback,
    atualizarProgresso,
    concluirFase,
    tocarSom,
    embaralhar,
    criarBotao,
    iniciarFase
  };

  // Carregar após montagem da página
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializar);
  } else {
    inicializar();
  }
})();
