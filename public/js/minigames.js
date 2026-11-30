// minigames.js — Lógica de cada fase/desafio do jogo A Ilha dos Conjuntos

window.Minigames = (function () {
  'use strict';

  // Executa o desafio de acordo com o índice da fase e do desafio
  function executarDesafio(faseIndex, desafioIndex) {
    const dadosFase = window.FASES[faseIndex];
    if (!dadosFase || !dadosFase.desafios || !dadosFase.desafios[desafioIndex]) {
      window.App.concluirFase();
      return;
    }

    const desafio = dadosFase.desafios[desafioIndex];
    window.App.estado.desafioAtual = desafioIndex;
    window.App.atualizarProgresso(desafioIndex, dadosFase.desafios.length);

    const container = document.getElementById('fase-conteudo');
    container.innerHTML = '';

    // Cabeçalho do Desafio
    const headerDesafio = document.createElement('div');
    headerDesafio.className = 'desafio-header animar-surgir';
    headerDesafio.innerHTML = `
      <div class="desafio-meta">
        <span class="badge-fase">${dadosFase.icone} Desafio ${desafioIndex + 1} de ${dadosFase.desafios.length}</span>
      </div>
      <h3 class="desafio-titulo">${desafio.titulo}</h3>
      <p class="desafio-instrucao">${desafio.instrucao}</p>
    `;
    container.appendChild(headerDesafio);

    // Área específica de interação do minigame
    const areaJogo = document.createElement('div');
    areaJogo.className = 'area-minigame animar-surgir';
    container.appendChild(areaJogo);

    // Função auxiliar para avançar ao próximo desafio ou concluir a fase
    function proximoDesafio() {
      if (desafioIndex + 1 < dadosFase.desafios.length) {
        executarDesafio(faseIndex, desafioIndex + 1);
      } else {
        window.App.atualizarProgresso(dadosFase.desafios.length, dadosFase.desafios.length);
        window.App.concluirFase();
      }
    }

    // Encaminha para o minigame correto
    switch (desafio.tipo) {
      case 'arrastar':
        renderArrastar(areaJogo, desafio, proximoDesafio);
        break;
      case 'pertinencia':
        renderPertinencia(areaJogo, desafio, proximoDesafio);
        break;
      case 'classificar':
        renderClassificar(areaJogo, desafio, proximoDesafio);
        break;
      case 'continencia':
        renderContinencia(areaJogo, desafio, proximoDesafio);
        break;
      case 'subconjunto':
        renderSubconjunto(areaJogo, desafio, proximoDesafio);
        break;
      case 'vazio-subconjunto':
        renderVazioSubconjunto(areaJogo, desafio, proximoDesafio);
        break;
      case 'venn-clicar':
        renderVennClicar(areaJogo, desafio, proximoDesafio);
        break;
      case 'operacao-escolha':
        renderOperacaoEscolha(areaJogo, desafio, proximoDesafio);
        break;
      case 'receita':
        renderReceita(areaJogo, desafio, proximoDesafio);
        break;
      case 'complemento':
        renderComplemento(areaJogo, desafio, proximoDesafio);
        break;
      case 'classificar-proposicao':
        renderClassificarProposicao(areaJogo, desafio, proximoDesafio);
        break;
      case 'conectivos':
        renderConectivos(areaJogo, desafio, proximoDesafio);
        break;
      case 'quantificadores':
        renderQuantificadores(areaJogo, desafio, proximoDesafio);
        break;
      case 'interruptores':
        renderInterruptores(areaJogo, desafio, proximoDesafio);
        break;
      case 'tabela-verdade':
        renderTabelaVerdade(areaJogo, desafio, proximoDesafio);
        break;
      case 'equivalencia':
        renderEquivalencia(areaJogo, desafio, proximoDesafio);
        break;
      default:
        areaJogo.innerHTML = `<p>Minigame em carregamento...</p>`;
        break;
    }
  }

  // ==========================================
  // MINIGAME 1: ARRASTAR (Cestas mágicas)
  // Suporta Drag & Drop nativo e clique alternativo para celulares
  // ==========================================
  function renderArrastar(container, desafio, callbackSucesso) {
    const { cestas, itensParaArrastar } = desafio.dados;
    let itensRestantes = window.App.embaralhar([...itensParaArrastar]);
    let itemSelecionado = null;

    container.innerHTML = `
      <div class="arrastar-container">
        <div class="cestas-grid">
          ${cestas.map(c => `
            <div class="cesta-alvo zona-soltar" data-cesta-id="${c.id}" tabindex="0" role="region" aria-label="Cesta ${c.nome}">
              <div class="cesta-topo">
                <span class="cesta-icone">${c.emoji}</span>
                <h4>${c.nome}</h4>
              </div>
              <div class="cesta-itens" id="cesta-itens-${c.id}">
                <span class="dica-vazia">Solte aqui ou clique nesta cesta</span>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="itens-disponiveis-container">
          <p class="itens-instrucao">👇 Toque/arraste os itens para as cestas acima:</p>
          <div class="itens-grid" id="itens-origem">
            ${itensRestantes.map(item => `
              <div class="item-arrastavel" draggable="true" data-item-id="${item.id}" data-cesta="${item.cestaCerta}" tabindex="0" role="button">
                <span class="item-emoji">${item.emoji}</span>
                <span class="item-nome">${item.nome}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    const elementosItens = container.querySelectorAll('.item-arrastavel');
    const zonasCestas = container.querySelectorAll('.cesta-alvo');

    // Drag and Drop Desktop
    elementosItens.forEach(elem => {
      elem.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', elem.getAttribute('data-item-id'));
        elem.classList.add('arrastando');
      });

      elem.addEventListener('dragend', () => {
        elem.classList.remove('arrastando');
      });

      // Suporte a clique móvel
      elem.addEventListener('click', () => {
        elementosItens.forEach(el => el.classList.remove('selecionado-clique'));
        itemSelecionado = elem;
        elem.classList.add('selecionado-clique');
        window.App.tocarSom('clique');
      });
    });

    zonasCestas.forEach(zona => {
      zona.addEventListener('dragover', (e) => {
        e.preventDefault();
        zona.classList.add('zona-hover');
      });

      zona.addEventListener('dragleave', () => {
        zona.classList.remove('zona-hover');
      });

      zona.addEventListener('drop', (e) => {
        e.preventDefault();
        zona.classList.remove('zona-hover');
        const itemId = e.dataTransfer.getData('text/plain');
        const itemElem = container.querySelector(`[data-item-id="${itemId}"]`);
        if (itemElem) processarTentativa(itemElem, zona);
      });

      // Clique na cesta (modo mobile)
      zona.addEventListener('click', () => {
        if (itemSelecionado) {
          processarTentativa(itemSelecionado, zona);
        }
      });
    });

    function processarTentativa(itemElem, cestaElem) {
      const cestaAlvoId = cestaElem.getAttribute('data-cesta-id');
      const cestaCorreta = itemElem.getAttribute('data-cesta');

      if (cestaAlvoId === cestaCorreta) {
        // Acerto!
        window.App.registrarAcerto(10);
        const containerItensCesta = cestaElem.querySelector('.cesta-itens');
        const dicaVazia = containerItensCesta.querySelector('.dica-vazia');
        if (dicaVazia) dicaVazia.remove();

        itemElem.classList.remove('selecionado-clique');
        itemElem.removeAttribute('draggable');
        itemElem.classList.add('item-encaixado', 'animar-surgir');
        containerItensCesta.appendChild(itemElem);
        itemSelecionado = null;

        // Verifica se terminou
        const itensRestam = container.querySelectorAll('#itens-origem .item-arrastavel');
        if (itensRestam.length === 0) {
          window.App.mostrarConfete();
          window.App.mostrarFeedback(true, desafio.feedbackAcerto, callbackSucesso);
        }
      } else {
        // Erro
        window.App.registrarErro();
        itemElem.classList.add('animar-sacudir');
        cestaElem.classList.add('zona-erro');
        setTimeout(() => {
          itemElem.classList.remove('animar-sacudir');
          cestaElem.classList.remove('zona-erro');
        }, 600);
        window.App.mostrarFeedback(false, desafio.feedbackErro);
        window.App.mostrarDica(desafio.dica);
      }
    }
  }

  // ==========================================
  // MINIGAME 2: PERTINÊNCIA (∈ e ∉)
  // ==========================================
  function renderPertinencia(container, desafio, callbackSucesso) {
    const { conjunto, perguntas } = desafio.dados;
    let indice = 0;

    function renderQuestao() {
      const q = perguntas[indice];
      container.innerHTML = `
        <div class="pertinencia-container">
          <div class="conjunto-visual-card">
            <h4>${conjunto.nome}</h4>
            <div class="conjunto-chaves-visual">
              <span class="chave-abre">{</span>
              <div class="elementos-conjunto">
                ${conjunto.itens.map(it => `<span class="elemento-badge">${it}</span>`).join('')}
              </div>
              <span class="chave-fecha">}</span>
            </div>
          </div>

          <div class="pergunta-pertinencia-card animar-surgir">
            <div class="elemento-testado">
              <span class="emoji-grande">${q.emoji}</span>
              <p class="nome-elemento">${q.nome}</p>
            </div>
            <p class="questao-texto">${q.textoPergunta}</p>
            
            <div class="botoes-simbolos">
              <button class="btn-opcao-simbolo btn-pertence" data-pertence="true">
                <span class="simbolo">∈</span>
                <span>Pertence</span>
              </button>
              <button class="btn-opcao-simbolo btn-nao-pertence" data-pertence="false">
                <span class="simbolo">∉</span>
                <span>Não Pertence</span>
              </button>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('.btn-opcao-simbolo').forEach(btn => {
        btn.addEventListener('click', () => {
          const escolheuPertence = btn.getAttribute('data-pertence') === 'true';
          if (escolheuPertence === q.pertence) {
            window.App.registrarAcerto(15);
            btn.classList.add('correto');
            window.App.mostrarFeedback(true, desafio.feedbackAcerto, () => {
              indice++;
              if (indice < perguntas.length) {
                renderQuestao();
              } else {
                callbackSucesso();
              }
            });
          } else {
            window.App.registrarErro();
            btn.classList.add('errado');
            window.App.mostrarFeedback(false, desafio.feedbackErro);
            window.App.mostrarDica(desafio.dica);
          }
        });
      });
    }

    renderQuestao();
  }

  // ==========================================
  // MINIGAME 3: CLASSIFICAR CONJUNTO
  // ==========================================
  function renderClassificar(container, desafio, callbackSucesso) {
    const { perguntas, opcoes } = desafio.dados;
    let indice = 0;

    function renderQuestao() {
      const q = perguntas[indice];
      container.innerHTML = `
        <div class="classificar-container animar-surgir">
          <div class="card-conjunto-classificar">
            <h3 class="nome-conjunto-destaque">${q.nomeConjunto}</h3>
            <p class="descricao-conjunto">${q.descricao}</p>
          </div>

          <p class="pergunta-guia">Que tipo de conjunto é este?</p>

          <div class="opcoes-classificacao-grid">
            ${opcoes.map(op => `
              <button class="btn-classificacao opcao-btn" data-tipo="${op.id}">
                ${op.nome}
              </button>
            `).join('')}
          </div>
        </div>
      `;

      container.querySelectorAll('.btn-classificacao').forEach(btn => {
        btn.addEventListener('click', () => {
          const escolhido = btn.getAttribute('data-tipo');
          if (escolhido === q.tipoCorreto) {
            window.App.registrarAcerto(15);
            btn.classList.add('correta');
            window.App.mostrarFeedback(true, q.explicacao || desafio.feedbackAcerto, () => {
              indice++;
              if (indice < perguntas.length) {
                renderQuestao();
              } else {
                callbackSucesso();
              }
            });
          } else {
            window.App.registrarErro();
            btn.classList.add('incorreta');
            window.App.mostrarFeedback(false, desafio.feedbackErro);
            window.App.mostrarDica(desafio.dica);
          }
        });
      });
    }

    renderQuestao();
  }

  // ==========================================
  // MINIGAME 4: CONTINÊNCIA (⊂ e ⊄)
  // ==========================================
  function renderContinencia(container, desafio, callbackSucesso) {
    const { perguntas } = desafio.dados;
    let indice = 0;

    function renderQuestao() {
      const q = perguntas[indice];
      container.innerHTML = `
        <div class="continencia-container animar-surgir">
          <div class="bonecas-russas-caixas">
            <div class="caixa-visual caixa-externa">
              <span class="rotulo-caixa">${q.conjuntoB.nome}</span>
              <div class="itens-caixa">
                ${q.conjuntoB.itens.map(it => `<span class="item-caixa-badge">${it}</span>`).join('')}
              </div>
            </div>

            <div class="caixa-visual caixa-interna">
              <span class="rotulo-caixa">${q.conjuntoA.nome}</span>
              <div class="itens-caixa">
                ${q.conjuntoA.itens.map(it => `<span class="item-caixa-badge">${it}</span>`).join('')}
              </div>
            </div>
          </div>

          <div class="pergunta-continencia-bloco">
            <h4 class="declaracao-relacao">
              ${q.conjuntoA.nome.split(' ')[0]} <span class="placeholder-relacao">?</span> ${q.conjuntoB.nome.split(' ')[0]}
            </h4>
            <p>O conjunto A está contido dentro do conjunto B?</p>

            <div class="botoes-simbolos">
              <button class="btn-opcao-simbolo btn-contido" data-contido="true">
                <span class="simbolo">⊂</span>
                <span>Está Contido (⊂)</span>
              </button>
              <button class="btn-opcao-simbolo btn-nao-contido" data-contido="false">
                <span class="simbolo">⊄</span>
                <span>Não Está Contido (⊄)</span>
              </button>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('.btn-opcao-simbolo').forEach(btn => {
        btn.addEventListener('click', () => {
          const escolheu = btn.getAttribute('data-contido') === 'true';
          if (escolheu === q.contido) {
            window.App.registrarAcerto(15);
            btn.classList.add('correto');
            window.App.mostrarFeedback(true, q.explicacao || desafio.feedbackAcerto, () => {
              indice++;
              if (indice < perguntas.length) {
                renderQuestao();
              } else {
                callbackSucesso();
              }
            });
          } else {
            window.App.registrarErro();
            btn.classList.add('errado');
            window.App.mostrarFeedback(false, desafio.feedbackErro);
            window.App.mostrarDica(desafio.dica);
          }
        });
      });
    }

    renderQuestao();
  }

  // ==========================================
  // MINIGAME 5: MONTAR SUBCONJUNTO
  // ==========================================
  function renderSubconjunto(container, desafio, callbackSucesso) {
    const { universo, subconjuntoPedido, itensCorretosIds } = desafio.dados;
    const selecionados = new Set();

    container.innerHTML = `
      <div class="subconjunto-builder-container animar-surgir">
        <div class="pedido-card">
          <span class="pedido-icone">📦</span>
          <h4>Monte o subconjunto:</h4>
          <h2 class="subconjunto-alvo-titulo">${subconjuntoPedido}</h2>
        </div>

        <p class="instrucao-selecao">Clique nas frutas do Universo U para adicionar ao subconjunto:</p>

        <div class="elementos-selecao-grid">
          ${universo.map(item => `
            <button class="card-item-selecionavel" data-id="${item.id}" type="button">
              <span class="item-emoji-grande">${item.emoji}</span>
              <span class="item-nome-pequeno">${item.nome}</span>
              <span class="indicador-check">✔</span>
            </button>
          `).join('')}
        </div>

        <button id="btn-confirmar-subconjunto" class="btn-primario btn-confirmar-selecao">
          Confirmar Subconjunto ✅
        </button>
      </div>
    `;

    const cards = container.querySelectorAll('.card-item-selecionavel');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        window.App.tocarSom('clique');
        const id = card.getAttribute('data-id');
        if (selecionados.has(id)) {
          selecionados.delete(id);
          card.classList.remove('selecionado');
        } else {
          selecionados.add(id);
          card.classList.add('selecionado');
        }
      });
    });

    const btnConfirmar = container.querySelector('#btn-confirmar-subconjunto');
    btnConfirmar.addEventListener('click', () => {
      const arrSelecionados = Array.from(selecionados);
      const acerto =
        arrSelecionados.length === itensCorretosIds.length &&
        itensCorretosIds.every(id => selecionados.has(id));

      if (acerto) {
        window.App.registrarAcerto(20);
        window.App.mostrarConfete();
        window.App.mostrarFeedback(true, desafio.feedbackAcerto, callbackSucesso);
      } else {
        window.App.registrarErro();
        window.App.mostrarFeedback(false, desafio.feedbackErro);
        window.App.mostrarDica(desafio.dica);
      }
    });
  }

  // ==========================================
  // MINIGAME 6: VAZIO É SUBCONJUNTO DE QUALQUER CONJUNTO
  // ==========================================
  function renderVazioSubconjunto(container, desafio, callbackSucesso) {
    const { perguntas } = desafio.dados;
    let indice = 0;

    function renderQuestao() {
      const q = perguntas[indice];
      container.innerHTML = `
        <div class="vazio-subconjunto-card animar-surgir">
          <div class="vazio-animacao-area">
            <div class="caixa-vazia-pequena">
              <span>∅ (Vazio)</span>
            </div>
            <span class="seta-inclusao">⊂ ?</span>
            <div class="caixa-maior-conteudo">
              <h4>${q.conjunto.nome}</h4>
            </div>
          </div>

          <p class="pergunta-destacada">${q.perguntaTexto}</p>

          <div class="botoes-vf">
            <button class="btn-opcao-vf btn-verdadeiro" data-resp="true">
              ✔ Sim! (Está contido)
            </button>
            <button class="btn-opcao-vf btn-falso" data-resp="false">
              ✖ Não
            </button>
          </div>
        </div>
      `;

      container.querySelectorAll('.btn-opcao-vf').forEach(btn => {
        btn.addEventListener('click', () => {
          const resp = btn.getAttribute('data-resp') === 'true';
          if (resp === q.respostaCorreta) {
            window.App.registrarAcerto(15);
            btn.classList.add('correto');
            window.App.mostrarFeedback(true, q.explicacao || desafio.feedbackAcerto, () => {
              indice++;
              if (indice < perguntas.length) {
                renderQuestao();
              } else {
                callbackSucesso();
              }
            });
          } else {
            window.App.registrarErro();
            btn.classList.add('errado');
            window.App.mostrarFeedback(false, desafio.feedbackErro);
            window.App.mostrarDica(desafio.dica);
          }
        });
      });
    }

    renderQuestao();
  }

  // ==========================================
  // MINIGAME 7: DIAGRAMA DE VENN CLICÁVEL
  // Diagrama SVG 100% vetorial com regiões clicáveis
  // ==========================================
  function renderVennClicar(container, desafio, callbackSucesso) {
    const { conjuntoA, conjuntoB, operacaoPedida, regiaoCorreta, explicacao } = desafio.dados;

    container.innerHTML = `
      <div class="venn-minigame-container animar-surgir">
        <div class="venn-instrucao-bloco">
          <h4>Operação desejada:</h4>
          <span class="badge-operacao-destaque">${operacaoPedida}</span>
          <p class="dica-acao">Clique na região correspondente do diagrama abaixo:</p>
        </div>

        <div class="venn-diagrama-svg-wrapper">
          <svg viewBox="0 0 500 300" class="svg-venn">
            <defs>
              <!-- Região Interseção usando clipPath -->
              <clipPath id="clipCirculoA">
                <circle cx="190" cy="150" r="110" />
              </clipPath>
            </defs>

            <!-- Círculo A (fundo) -->
            <circle cx="190" cy="150" r="110" class="venn-circulo-linha circulo-a-linha" />
            <!-- Círculo B (fundo) -->
            <circle cx="310" cy="150" r="110" class="venn-circulo-linha circulo-b-linha" />

            <!-- Região Só A -->
            <path d="M 190,40 A 110,110 0 0,0 190,260 A 110,110 0 0,0 250,242 A 110,110 0 0,1 250,58 A 110,110 0 0,0 190,40 Z"
                  class="venn-regiao" data-regiao="so-a" aria-label="Apenas A" />

            <!-- Região Só B -->
            <path d="M 310,40 A 110,110 0 0,1 310,260 A 110,110 0 0,1 250,242 A 110,110 0 0,0 250,58 A 110,110 0 0,1 310,40 Z"
                  class="venn-regiao" data-regiao="so-b" aria-label="Apenas B" />

            <!-- Região Interseção (Sobreposição) -->
            <circle cx="310" cy="150" r="110" clip-path="url(#clipCirculoA)"
                    class="venn-regiao" data-regiao="intersecao" aria-label="Interseção A e B" />

            <!-- Rótulos de Texto no SVG -->
            <text x="130" y="70" class="venn-label label-a">Conjunto A</text>
            <text x="370" y="70" class="venn-label label-b">Conjunto B</text>

            <!-- Elementos visuais dentro do SVG -->
            <text x="140" y="155" class="venn-item-emoji">${conjuntoA.itens[0] || ''}</text>
            <text x="250" y="155" text-anchor="middle" class="venn-item-emoji">${conjuntoA.itens[1] || '✨'}</text>
            <text x="360" y="155" class="venn-item-emoji">${conjuntoB.itens[1] || ''}</text>
          </svg>
        </div>

        <div class="legenda-venn">
          <span class="legenda-item"><span class="cor-a"></span> Só em A</span>
          <span class="legenda-item"><span class="cor-meio"></span> Interseção (Nos dois)</span>
          <span class="legenda-item"><span class="cor-b"></span> Só em B</span>
        </div>
      </div>
    `;

    const regioes = container.querySelectorAll('.venn-regiao');
    regioes.forEach(regiao => {
      regiao.addEventListener('click', () => {
        const idRegiao = regiao.getAttribute('data-regiao');
        if (idRegiao === regiaoCorreta) {
          window.App.registrarAcerto(20);
          regiao.classList.add('regiao-acerto');
          window.App.mostrarConfete();
          window.App.mostrarFeedback(true, explicacao || desafio.feedbackAcerto, callbackSucesso);
        } else {
          window.App.registrarErro();
          regiao.classList.add('regiao-erro');
          setTimeout(() => regiao.classList.remove('regiao-erro'), 600);
          window.App.mostrarFeedback(false, desafio.feedbackErro);
          window.App.mostrarDica(desafio.dica);
        }
      });
    });
  }

  // ==========================================
  // MINIGAME 8: OPERAÇÕES DE CONJUNTO (Múltipla Escolha)
  // ==========================================
  function renderOperacaoEscolha(container, desafio, callbackSucesso) {
    const { conjuntoA, conjuntoB, perguntas } = desafio.dados;
    let indice = 0;

    function renderQuestao() {
      const q = perguntas[indice];
      container.innerHTML = `
        <div class="operacao-escolha-container animar-surgir">
          <div class="conjuntos-mostruario">
            <div class="cartao-conjunto-operacao">
              <span class="letra-conjunto">A</span> = { ${conjuntoA.join(', ')} }
            </div>
            <div class="cartao-conjunto-operacao">
              <span class="letra-conjunto">B</span> = { ${conjuntoB.join(', ')} }
            </div>
          </div>

          <div class="enunciado-operacao-bloco">
            <h3 class="enunciado-texto">${q.enunciado}</h3>
          </div>

          <div class="opcoes-operacoes-grid">
            ${q.opcoes.map((opcao, i) => `
              <button class="btn-opcao-operacao opcao-btn" data-indice="${i}">
                ${opcao}
              </button>
            `).join('')}
          </div>
        </div>
      `;

      container.querySelectorAll('.btn-opcao-operacao').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-indice'), 10);
          if (idx === q.indiceCorreto) {
            window.App.registrarAcerto(15);
            btn.classList.add('correta');
            window.App.mostrarFeedback(true, q.explicacao || desafio.feedbackAcerto, () => {
              indice++;
              if (indice < perguntas.length) {
                renderQuestao();
              } else {
                callbackSucesso();
              }
            });
          } else {
            window.App.registrarErro();
            btn.classList.add('incorreta');
            window.App.mostrarFeedback(false, desafio.feedbackErro);
            window.App.mostrarDica(desafio.dica);
          }
        });
      });
    }

    renderQuestao();
  }

  // ==========================================
  // MINIGAME 9: RECEITA DA POÇÃO ALQUÍMICA
  // ==========================================
  function renderReceita(container, desafio, callbackSucesso) {
    const { listaA, listaB, operacao, ingredientesDisponiveis, ingredientesCorretosIds } = desafio.dados;
    const selecionados = new Set();

    container.innerHTML = `
      <div class="receita-alquimica-container animar-surgir">
        <div class="laboratorio-topo">
          <div class="frasco-lista">
            <h5>${listaA.nome}</h5>
            <div class="frasco-itens">{ ${listaA.itens.join(', ')} }</div>
          </div>
          <div class="simbolo-operacao-poção">${operacao}</div>
          <div class="frasco-lista">
            <h5>${listaB.nome}</h5>
            <div class="frasco-itens">{ ${listaB.itens.join(', ')} }</div>
          </div>
        </div>

        <div class="caldeirao-magico-area">
          <div class="caldeirao-visual">
            <span class="caldeirao-emoji">🍲</span>
            <div class="vapor-magico">✨ 🫧 ✨</div>
          </div>
          <p class="instrucao-caldeirao">Selecione os ingredientes para colocar no caldeirão:</p>
        </div>

        <div class="ingredientes-prateleira">
          ${ingredientesDisponiveis.map(ing => `
            <button class="card-ingrediente" data-id="${ing.id}" type="button">
              <span class="ing-emoji">${ing.emoji}</span>
              <span class="ing-nome">${ing.nome}</span>
            </button>
          `).join('')}
        </div>

        <button id="btn-preparar-pocao" class="btn-primario btn-preparar">
          🧪 Preparar Poção!
        </button>
      </div>
    `;

    const cardsIng = container.querySelectorAll('.card-ingrediente');
    cardsIng.forEach(c => {
      c.addEventListener('click', () => {
        window.App.tocarSom('clique');
        const id = c.getAttribute('data-id');
        if (selecionados.has(id)) {
          selecionados.delete(id);
          c.classList.remove('selecionado');
        } else {
          selecionados.add(id);
          c.classList.add('selecionado');
        }
      });
    });

    const btnPreparar = container.querySelector('#btn-preparar-pocao');
    btnPreparar.addEventListener('click', () => {
      const arr = Array.from(selecionados);
      const correto =
        arr.length === ingredientesCorretosIds.length &&
        ingredientesCorretosIds.every(id => selecionados.has(id));

      if (correto) {
        window.App.registrarAcerto(20);
        window.App.mostrarConfete();
        window.App.mostrarFeedback(true, desafio.feedbackAcerto, callbackSucesso);
      } else {
        window.App.registrarErro();
        window.App.mostrarFeedback(false, desafio.feedbackErro);
        window.App.mostrarDica(desafio.dica);
      }
    });
  }

  // ==========================================
  // MINIGAME 10: COMPLEMENTAR RELATIVO AO UNIVERSO
  // ==========================================
  function renderComplemento(container, desafio, callbackSucesso) {
    const { universo, conjuntoA, opcoes, explicacao } = desafio.dados;

    container.innerHTML = `
      <div class="complemento-container animar-surgir">
        <div class="painel-universo-visual">
          <div class="universo-borda">
            <span class="universo-rotulo">Conjunto Universo (U)</span>
            <div class="elementos-universo-grid">
              ${universo.map(it => `
                <span class="item-universo ${conjuntoA.includes(it) ? 'dentro-de-a' : 'fora-de-a'}">
                  ${it}
                </span>
              `).join('')}
            </div>
            <div class="subconjunto-a-destaque">
              <span>Conjunto A = { ${conjuntoA.join(', ')} }</span>
            </div>
          </div>
        </div>

        <p class="pergunta-complemento-texto">
          Quem é o <strong>Complementar de A (Aᶜ = U − A)</strong>?
        </p>

        <div class="opcoes-complemento-grid">
          ${opcoes.map((op, i) => `
            <button class="btn-opcao-complemento opcao-btn" data-correto="${op.correto}">
              ${op.texto}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.btn-opcao-complemento').forEach(btn => {
      btn.addEventListener('click', () => {
        const correto = btn.getAttribute('data-correto') === 'true';
        if (correto) {
          window.App.registrarAcerto(20);
          btn.classList.add('correta');
          window.App.mostrarFeedback(true, explicacao || desafio.feedbackAcerto, callbackSucesso);
        } else {
          window.App.registrarErro();
          btn.classList.add('incorreta');
          window.App.mostrarFeedback(false, desafio.feedbackErro);
          window.App.mostrarDica(desafio.dica);
        }
      });
    });
  }

  // ==========================================
  // MINIGAME 11: CLASSIFICAR FRASE X PROPOSIÇÃO
  // ==========================================
  function renderClassificarProposicao(container, desafio, callbackSucesso) {
    const { perguntas } = desafio.dados;
    let indice = 0;

    function renderQuestao() {
      const q = perguntas[indice];
      container.innerHTML = `
        <div class="classificar-proposicao-card animar-surgir">
          <div class="cartao-frase-destaque">
            <span class="aspas">“</span>
            <h3 class="texto-frase">${q.texto}</h3>
            <span class="aspas">”</span>
          </div>

          <p class="instrucao-etapa-proposicao">Essa sentença é uma Proposição Lógica ou apenas uma Frase?</p>

          <div class="botoes-proposicao-grid">
            <button class="btn-tipo-sentenca btn-e-proposicao" data-e-prop="true">
              📜 É Proposição (Pode ser V ou F)
            </button>
            <button class="btn-tipo-sentenca btn-nao-proposicao" data-e-prop="false">
              💬 Apenas Frase (Ordem, Pergunta ou Emoção)
            </button>
          </div>
        </div>
      `;

      container.querySelectorAll('.btn-tipo-sentenca').forEach(btn => {
        btn.addEventListener('click', () => {
          const escolheuProp = btn.getAttribute('data-e-prop') === 'true';
          if (escolheuProp === q.eProposicao) {
            window.App.registrarAcerto(15);
            btn.classList.add('correto');
            window.App.mostrarFeedback(true, q.explicacao || desafio.feedbackAcerto, () => {
              indice++;
              if (indice < perguntas.length) {
                renderQuestao();
              } else {
                callbackSucesso();
              }
            });
          } else {
            window.App.registrarErro();
            btn.classList.add('errado');
            window.App.mostrarFeedback(false, desafio.feedbackErro);
            window.App.mostrarDica(desafio.dica);
          }
        });
      });
    }

    renderQuestao();
  }

  // ==========================================
  // MINIGAME 12: CONECTIVOS LÓGICOS (∧, ∨, →, ↔)
  // ==========================================
  function renderConectivos(container, desafio, callbackSucesso) {
    const { perguntas } = desafio.dados;
    let indice = 0;

    function renderQuestao() {
      const q = perguntas[indice];
      container.innerHTML = `
        <div class="conectivos-minigame-container animar-surgir">
          <div class="portal-conectivo-header">
            <span class="icone-portal">🚪</span>
            <h4>Porta Lógica: ${q.nomeConectivo}</h4>
          </div>

          <div class="sentenca-composta-visual">
            <div class="bloco-proposicao">${q.p}</div>
            <div class="simbolo-conectivo-badge">${q.conectivo}</div>
            <div class="bloco-proposicao">${q.q}</div>
          </div>

          <div class="frase-completa-caixa">
            <p><strong>Frase:</strong> "${q.fraseCompleta}"</p>
          </div>

          <p class="pergunta-valor-final">Qual é o valor lógico dessa sentença composta?</p>

          <div class="botoes-vf">
            <button class="btn-opcao-vf btn-verdadeiro" data-val="true">
              ✔ VERDADEIRO (V)
            </button>
            <button class="btn-opcao-vf btn-falso" data-val="false">
              ✖ FALSO (F)
            </button>
          </div>
        </div>
      `;

      container.querySelectorAll('.btn-opcao-vf').forEach(btn => {
        btn.addEventListener('click', () => {
          const escolheu = btn.getAttribute('data-val') === 'true';
          if (escolheu === q.respostaCorreta) {
            window.App.registrarAcerto(15);
            btn.classList.add('correto');
            window.App.mostrarFeedback(true, q.explicacao || desafio.feedbackAcerto, () => {
              indice++;
              if (indice < perguntas.length) {
                renderQuestao();
              } else {
                callbackSucesso();
              }
            });
          } else {
            window.App.registrarErro();
            btn.classList.add('errado');
            window.App.mostrarFeedback(false, desafio.feedbackErro);
            window.App.mostrarDica(desafio.dica);
          }
        });
      });
    }

    renderQuestao();
  }

  // ==========================================
  // MINIGAME 13: QUANTIFICADORES (∀ e ∃)
  // ==========================================
  function renderQuantificadores(container, desafio, callbackSucesso) {
    const { bichinhos, perguntas } = desafio.dados;
    let indice = 0;

    function renderQuestao() {
      const q = perguntas[indice];
      container.innerHTML = `
        <div class="quantificadores-container animar-surgir">
          <div class="galeria-bichinhos-ilha">
            <h4>Bichinhos da Ilha:</h4>
            <div class="grid-bichinhos">
              ${bichinhos.map(b => `
                <div class="card-bichinho">
                  <span class="bichinho-emoji">${b.emoji}</span>
                  <span class="bichinho-nome">${b.nome}</span>
                  <div class="tags-propriedades">
                    ${b.temAsas ? '<span class="tag tag-asas">Tem asas 🪽</span>' : '<span class="tag tag-sem">Sem asas</span>'}
                    ${b.nada ? '<span class="tag tag-nadar">Sabe nadar 🏊</span>' : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="sentenca-quantificador-card">
            <span class="quantificador-badge">${q.quantificador === '∀' ? '∀ (Para Todo)' : '∃ (Existe)'}</span>
            <h3 class="sentenca-texto">${q.sentenca}</h3>
          </div>

          <p class="pergunta-quantificador">A afirmação acima é Verdadeira ou Falsa para este conjunto?</p>

          <div class="botoes-vf">
            <button class="btn-opcao-vf btn-verdadeiro" data-val="true">
              ✔ VERDADEIRO (V)
            </button>
            <button class="btn-opcao-vf btn-falso" data-val="false">
              ✖ FALSO (F)
            </button>
          </div>
        </div>
      `;

      container.querySelectorAll('.btn-opcao-vf').forEach(btn => {
        btn.addEventListener('click', () => {
          const escolheu = btn.getAttribute('data-val') === 'true';
          if (escolheu === q.respostaCorreta) {
            window.App.registrarAcerto(15);
            btn.classList.add('correto');
            window.App.mostrarFeedback(true, q.explicacao || desafio.feedbackAcerto, () => {
              indice++;
              if (indice < perguntas.length) {
                renderQuestao();
              } else {
                callbackSucesso();
              }
            });
          } else {
            window.App.registrarErro();
            btn.classList.add('errado');
            window.App.mostrarFeedback(false, desafio.feedbackErro);
            window.App.mostrarDica(desafio.dica);
          }
        });
      });
    }

    renderQuestao();
  }

  // ==========================================
  // MINIGAME 14: INTERRUPTORES E LÂMPADA (Simulador)
  // ==========================================
  function renderInterruptores(container, desafio, callbackSucesso) {
    const { conectivosDisponiveis } = desafio.dados;
    let conectivoAtivo = conectivosDisponiveis[0];
    let estadoP = true;
    let estadoQ = true;
    const combinacoesExploradas = new Set();

    function atualizarCircuito() {
      const lampadaAcesa = conectivoAtivo.regra(estadoP, estadoQ);
      combinacoesExploradas.add(`${estadoP}-${estadoQ}-${conectivoAtivo.id}`);

      const chaveP = container.querySelector('#switch-p');
      const chaveQ = container.querySelector('#switch-q');
      const lampada = container.querySelector('#lampada-visual');
      const statusLampada = container.querySelector('#lampada-status');

      if (chaveP) {
        chaveP.className = `interruptor ${estadoP ? 'ligado' : 'desligado'}`;
        chaveP.innerHTML = `Interruptor P: <strong>${estadoP ? 'LIGADO (V)' : 'DESLIGADO (F)'}</strong>`;
      }
      if (chaveQ) {
        chaveQ.className = `interruptor ${estadoQ ? 'ligado' : 'desligado'}`;
        chaveQ.innerHTML = `Interruptor Q: <strong>${estadoQ ? 'LIGADO (V)' : 'DESLIGADO (F)'}</strong>`;
      }
      if (lampada) {
        lampada.className = `lampada-icone ${lampadaAcesa ? 'acesa' : 'apagada'}`;
      }
      if (statusLampada) {
        statusLampada.innerHTML = lampadaAcesa
          ? '💡 Lâmpada Acesa! Resultado: <strong>VERDADEIRO (V)</strong>'
          : '🌑 Lâmpada Apagada! Resultado: <strong>FALSO (F)</strong>';
      }

      // Contador de progresso da simulação
      const contador = container.querySelector('#contador-simulacao');
      if (contador) {
        contador.textContent = `${combinacoesExploradas.size >= 4 ? '4/4 Combinações testadas!' : `${combinacoesExploradas.size}/4 Combinações testadas`}`;
      }

      const btnAvancar = container.querySelector('#btn-concluir-circuito');
      if (btnAvancar && combinacoesExploradas.size >= 4) {
        btnAvancar.disabled = false;
        btnAvancar.classList.add('animar-pulsar');
      }
    }

    container.innerHTML = `
      <div class="circuito-interativo-container animar-surgir">
        <div class="seletor-conectivo-circuito">
          <span>Escolha a porta lógica:</span>
          <div class="botoes-portas">
            ${conectivosDisponiveis.map(c => `
              <button class="btn-porta-logica ${c.id === conectivoAtivo.id ? 'ativa' : ''}" data-id="${c.id}">
                ${c.simbolo} (${c.nome})
              </button>
            `).join('')}
          </div>
        </div>

        <div class="circuito-bancada">
          <div class="interruptores-coluna">
            <button id="switch-p" class="interruptor ligado" type="button"></button>
            <button id="switch-q" class="interruptor ligado" type="button"></button>
          </div>

          <div class="circuito-fios-meio">
            <span class="simbolo-bloco-central" id="bloco-logico">${conectivoAtivo.simbolo}</span>
          </div>

          <div class="lampada-coluna">
            <div id="lampada-visual" class="lampada-icone acesa">💡</div>
            <p id="lampada-status" class="lampada-status-texto"></p>
          </div>
        </div>

        <div class="rodape-circuito">
          <span id="contador-simulacao" class="contador-badge">0/4 Combinações testadas</span>
          <button id="btn-concluir-circuito" class="btn-primario" disabled>
            Continuar para a Tabela-Verdade ➡️
          </button>
        </div>
      </div>
    `;

    container.querySelectorAll('.btn-porta-logica').forEach(btn => {
      btn.addEventListener('click', () => {
        window.App.tocarSom('clique');
        const id = btn.getAttribute('data-id');
        conectivoAtivo = conectivosDisponiveis.find(c => c.id === id);
        container.querySelectorAll('.btn-porta-logica').forEach(b => b.classList.remove('ativa'));
        btn.classList.add('ativa');
        container.querySelector('#bloco-logico').textContent = conectivoAtivo.simbolo;
        atualizarCircuito();
      });
    });

    container.querySelector('#switch-p').addEventListener('click', () => {
      window.App.tocarSom('clique');
      estadoP = !estadoP;
      atualizarCircuito();
    });

    container.querySelector('#switch-q').addEventListener('click', () => {
      window.App.tocarSom('clique');
      estadoQ = !estadoQ;
      atualizarCircuito();
    });

    const btnConcluir = container.querySelector('#btn-concluir-circuito');
    btnConcluir.addEventListener('click', () => {
      window.App.registrarAcerto(20);
      window.App.mostrarFeedback(true, desafio.feedbackAcerto, callbackSucesso);
    });

    atualizarCircuito();
  }

  // ==========================================
  // MINIGAME 15: COMPLETAR TABELA-VERDADE
  // Células interativas (?) que alternam entre V e F
  // ==========================================
  function renderTabelaVerdade(container, desafio, callbackSucesso) {
    const { expressao, linhas } = desafio.dados;
    const respostasUsuario = linhas.map(() => null);

    container.innerHTML = `
      <div class="tabela-verdade-container animar-surgir">
        <div class="tabela-topo-info">
          <h4>Construa a Tabela-Verdade de: <span class="badge-expressao">${expressao}</span></h4>
          <p class="instrucao-tabela">Clique em cada célula da coluna <strong>${expressao}</strong> para alternar entre <strong>V</strong> e <strong>F</strong>:</p>
        </div>

        <div class="tabela-wrapper">
          <table class="tabela-verdade-grid">
            <thead>
              <tr>
                <th>p</th>
                <th>q</th>
                <th class="coluna-resultado-header">${expressao}</th>
              </tr>
            </thead>
            <tbody>
              ${linhas.map((linha, i) => `
                <tr data-linha="${i}">
                  <td class="celula-dado">${linha.p ? 'V' : 'F'}</td>
                  <td class="celula-dado">${linha.q ? 'V' : 'F'}</td>
                  <td class="celula-interativa-col">
                    <button class="celula-vf celula-pendente" data-indice="${i}" type="button">
                      ?
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <button id="btn-verificar-tabela" class="btn-primario btn-verificar-tv">
          Verificar Tabela-Verdade ✅
        </button>
      </div>
    `;

    const celulas = container.querySelectorAll('.celula-vf');
    celulas.forEach(celula => {
      celula.addEventListener('click', () => {
        window.App.tocarSom('clique');
        const idx = parseInt(celula.getAttribute('data-indice'), 10);
        const atual = respostasUsuario[idx];

        if (atual === null) {
          respostasUsuario[idx] = true;
          celula.textContent = 'V';
          celula.className = 'celula-vf celula-v';
        } else if (atual === true) {
          respostasUsuario[idx] = false;
          celula.textContent = 'F';
          celula.className = 'celula-vf celula-f';
        } else {
          respostasUsuario[idx] = true;
          celula.textContent = 'V';
          celula.className = 'celula-vf celula-v';
        }
      });
    });

    const btnVerificar = container.querySelector('#btn-verificar-tabela');
    btnVerificar.addEventListener('click', () => {
      // Verifica se todas foram preenchidas
      if (respostasUsuario.some(r => r === null)) {
        window.App.mostrarFeedback(false, "Preencha todas as 4 linhas com 'V' ou 'F' antes de verificar!");
        return;
      }

      let todasCorretas = true;
      linhas.forEach((linha, i) => {
        const celula = container.querySelector(`.celula-vf[data-indice="${i}"]`);
        if (respostasUsuario[i] === linha.resultadoEsperado) {
          celula.classList.add('correta');
        } else {
          todasCorretas = false;
          celula.classList.add('incorreta');
        }
      });

      if (todasCorretas) {
        window.App.registrarAcerto(25);
        window.App.mostrarConfete();
        window.App.mostrarFeedback(true, desafio.feedbackAcerto, callbackSucesso);
      } else {
        window.App.registrarErro();
        window.App.mostrarFeedback(false, desafio.feedbackErro);
        window.App.mostrarDica(desafio.dica);
      }
    });
  }

  // ==========================================
  // MINIGAME 16: EQUIVALÊNCIA LÓGICA (Chefe Final)
  // ==========================================
  function renderEquivalencia(container, desafio, callbackSucesso) {
    const { pares } = desafio.dados;
    let indice = 0;

    function renderQuestao() {
      const par = pares[indice];
      container.innerHTML = `
        <div class="equivalencia-boss-container animar-surgir">
          <div class="boss-header">
            <span class="boss-icone">🏛️</span>
            <h3>Enigma do Guardião ${indice + 1} de ${pares.length}</h3>
            <p>Duas fórmulas são equivalentes (≡) se tiverem as <strong>mesmas colunas finais</strong> na tabela-verdade!</p>
          </div>

          <div class="comparador-tabelas-duplas">
            <div class="tabela-par-card">
              <h4>${par.formula1}</h4>
              <table class="tabela-mini">
                <thead>
                  <tr><th>p</th><th>q</th><th>Resultado</th></tr>
                </thead>
                <tbody>
                  <tr><td>V</td><td>V</td><td class="res-col">${par.tabela1[0] ? 'V' : 'F'}</td></tr>
                  <tr><td>V</td><td>F</td><td class="res-col">${par.tabela1[1] ? 'V' : 'F'}</td></tr>
                  <tr><td>F</td><td>V</td><td class="res-col">${par.tabela1[2] ? 'V' : 'F'}</td></tr>
                  <tr><td>F</td><td>F</td><td class="res-col">${par.tabela1[3] ? 'V' : 'F'}</td></tr>
                </tbody>
              </table>
            </div>

            <div class="divisor-comparacao">
              <span>vs</span>
            </div>

            <div class="tabela-par-card">
              <h4>${par.formula2}</h4>
              <table class="tabela-mini">
                <thead>
                  <tr><th>p</th><th>q</th><th>Resultado</th></tr>
                </thead>
                <tbody>
                  <tr><td>V</td><td>V</td><td class="res-col">${par.tabela2[0] ? 'V' : 'F'}</td></tr>
                  <tr><td>V</td><td>F</td><td class="res-col">${par.tabela2[1] ? 'V' : 'F'}</td></tr>
                  <tr><td>F</td><td>V</td><td class="res-col">${par.tabela2[2] ? 'V' : 'F'}</td></tr>
                  <tr><td>F</td><td>F</td><td class="res-col">${par.tabela2[3] ? 'V' : 'F'}</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <p class="pergunta-equivalencia-conclusao">
            As fórmulas <strong>${par.formula1}</strong> e <strong>${par.formula2}</strong> são Equivalentes ou Diferentes?
          </p>

          <div class="botoes-equivalencia-grid">
            <button class="btn-equivalencia btn-sao-equivalentes" data-equiv="true">
              ✔ São Equivalentes (≡)
            </button>
            <button class="btn-equivalencia btn-sao-diferentes" data-equiv="false">
              ✖ São Diferentes (≠)
            </button>
          </div>
        </div>
      `;

      container.querySelectorAll('.btn-equivalencia').forEach(btn => {
        btn.addEventListener('click', () => {
          const escolheu = btn.getAttribute('data-equiv') === 'true';
          if (escolheu === par.equivalentes) {
            window.App.registrarAcerto(25);
            btn.classList.add('correto');
            window.App.mostrarFeedback(true, par.explicacao || desafio.feedbackAcerto, () => {
              indice++;
              if (indice < pares.length) {
                renderQuestao();
              } else {
                callbackSucesso();
              }
            });
          } else {
            window.App.registrarErro();
            btn.classList.add('errado');
            window.App.mostrarFeedback(false, desafio.feedbackErro);
            window.App.mostrarDica(desafio.dica);
          }
        });
      });
    }

    renderQuestao();
  }

  return {
    executarDesafio
  };
})();
