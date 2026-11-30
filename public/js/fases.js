// fases.js — Dados de todas as fases do jogo A Ilha dos Conjuntos

const FASES = [
  // ==========================================
  // FASE 1: AS CESTAS MÁGICAS
  // ==========================================
  {
    id: 1,
    nome: "As Cestas Mágicas",
    icone: "🧺",
    cor: "#FF6B6B",
    descricao: "Descubra o que é um conjunto, seus elementos, pertinência (∈ e ∉) e tipos de conjuntos!",
    intro: [
      "Olá, explorador! Eu sou o Conju! 🦊 Bem-vindo à Ilha dos Conjuntos!",
      "Um conjunto é como uma cesta mágica que guarda coisas parecidas: frutas, animais, números... Cada coisa guardada é chamada de elemento!",
      "Usamos o símbolo ∈ ('pertence') quando algo está dentro do conjunto, e ∉ ('não pertence') quando ficou de fora! Vamos organizar as cestas?"
    ],
    desafios: [
      {
        tipo: "arrastar",
        titulo: "Desafio 1: Separando as Cestas",
        instrucao: "Arraste cada item (ou clique no item e depois na cesta) para a cesta mágica correspondente!",
        dica: "Observe com atenção: animais têm patas ou pelos; frutas são alimentos doces ou cítricos!",
        feedbackAcerto: "Incrível! Você organizou os elementos nas cestas certas com perfeição!",
        feedbackErro: "Ops! Esse elemento não pertence a essa cesta. Tente colocá-lo na outra!",
        dados: {
          cestas: [
            { id: "animais", nome: "Animais da Floresta", emoji: "🌲", itens: [] },
            { id: "frutas", nome: "Cesta de Frutas", emoji: "🍇", itens: [] }
          ],
          itensParaArrastar: [
            { id: "item1", emoji: "🐱", nome: "Gatinho", cestaCerta: "animais" },
            { id: "item2", emoji: "🍎", nome: "Maçã", cestaCerta: "frutas" },
            { id: "item3", emoji: "🐶", nome: "Cachorrinho", cestaCerta: "animais" },
            { id: "item4", emoji: "🍌", nome: "Banana", cestaCerta: "frutas" },
            { id: "item5", emoji: "🐰", nome: "Coelhinho", cestaCerta: "animais" },
            { id: "item6", emoji: "🍓", nome: "Morango", cestaCerta: "frutas" }
          ]
        }
      },
      {
        tipo: "pertinencia",
        titulo: "Desafio 2: Pertence ou Não Pertence?",
        instrucao: "Veja o conjunto Animais = {🐱, 🐶, 🐰, 🦊}. Escolha se o elemento pertence (∈) ou não pertence (∉) a ele!",
        dica: "Olhe para dentro das chaves { ... }. Se o bichinho estiver lá, use ∈; se não estiver, use ∉!",
        feedbackAcerto: "Muito bem! O símbolo ∈ significa 'pertence' e ∉ significa 'não pertence'!",
        feedbackErro: "Atenção: verifique se o elemento está listado entre as chaves do conjunto!",
        dados: {
          conjunto: {
            nome: "A (Animais da Floresta)",
            itens: ["🐱", "🐶", "🐰", "🦊"]
          },
          perguntas: [
            { emoji: "🐱", nome: "Gatinho", pertence: true, textoPergunta: "🐱 ___ Conjunto A" },
            { emoji: "🍎", nome: "Maçã", pertence: false, textoPergunta: "🍎 ___ Conjunto A" },
            { emoji: "🐰", nome: "Coelhinho", pertence: true, textoPergunta: "🐰 ___ Conjunto A" },
            { emoji: "🚗", nome: "Carro", pertence: false, textoPergunta: "🚗 ___ Conjunto A" }
          ]
        }
      },
      {
        tipo: "classificar",
        titulo: "Desafio 3: Tipos de Conjunto",
        instrucao: "Classifique cada conjunto como: Vazio, Unitário, Finito ou Infinito!",
        dica: "Vazio = 0 elementos; Unitário = 1 elemento; Finito = dá pra contar até o fim; Infinito = nunca acaba (...)",
        feedbackAcerto: "Sensacional! Você já sabe identificar todos os tipos de conjuntos!",
        feedbackErro: "Pense no número de elementos: nenhum, exatamente um, contável ou infinito?",
        dados: {
          perguntas: [
            {
              nomeConjunto: "Cesta A = { }",
              descricao: "Não tem nenhum elemento dentro!",
              tipoCorreto: "vazio",
              explicacao: "O conjunto vazio não possui nenhum elemento: ∅ ou { }."
            },
            {
              nomeConjunto: "Cesta B = { 👑 }",
              descricao: "Tem apenas uma coroa dourada!",
              tipoCorreto: "unitario",
              explicacao: "Conjunto unitário possui exatamente 1 elemento."
            },
            {
              nomeConjunto: "Cesta C = { 1, 2, 3, 4, 5 }",
              descricao: "Cinco pedrinhas numeradas que você pode contar!",
              tipoCorreto: "finito",
              explicacao: "Conjunto finito tem uma quantidade contável de elementos que termina."
            },
            {
              nomeConjunto: "Cesta D = { 1, 2, 3, 4, 5, ... }",
              descricao: "Todos os números naturais, que continuam para sempre!",
              tipoCorreto: "infinito",
              explicacao: "Conjunto infinito não tem fim, indicado pelas reticências (...)."
            }
          ],
          opcoes: [
            { id: "vazio", nome: "Vazio (∅)" },
            { id: "unitario", nome: "Unitário ({x})" },
            { id: "finito", nome: "Finito" },
            { id: "infinito", nome: "Infinito (∞)" }
          ]
        }
      },
      {
        tipo: "pertinencia",
        titulo: "Desafio 4: Notação Matemática de Conjuntos",
        instrucao: "Na matemática, escrevemos conjuntos com letras maiúsculas e chaves: F = {🍉, 🍇, 🍍, 🍊}. Responda:",
        dica: "F é o conjunto de Frutas Tropicais! Veja se o item está listado dentro das chaves { }.",
        feedbackAcerto: "Perfeito! Você lê notação matemática com extrema facilidade!",
        feedbackErro: "Observe com cuidado os elementos entre as chaves {🍉, 🍇, 🍍, 🍊}.",
        dados: {
          conjunto: {
            nome: "F (Frutas Tropicais)",
            itens: ["🍉", "🍇", "🍍", "🍊"]
          },
          perguntas: [
            { emoji: "🍍", nome: "Abacaxi", pertence: true, textoPergunta: "🍍 ___ Conjunto F" },
            { emoji: "⚽", nome: "Bola", pertence: false, textoPergunta: "⚽ ___ Conjunto F" },
            { emoji: "🍉", nome: "Melancia", pertence: true, textoPergunta: "🍉 ___ Conjunto F" },
            { emoji: "🦁", nome: "Leão", pertence: false, textoPergunta: "🦁 ___ Conjunto F" }
          ]
        }
      },
      {
        tipo: "classificar",
        titulo: "Desafio 5: O Conjunto Universo!",
        instrucao: "O Conju nos lembra que o Conjunto Universo (U) representa TUDO o que existe no contexto da ilha!",
        dica: "Pense na abrangência: apenas um elemento, nada, ou o mundo inteiro considerado?",
        feedbackAcerto: "Parabéns! O Conjunto Universo contém todos os elementos considerados na nossa aventura!",
        feedbackErro: "Lembre-se: quando falamos de todos os seres e coisas da ilha juntos, temos o Universo (U)!",
        dados: {
          perguntas: [
            {
              nomeConjunto: "U = { Todos os seres e objetos da Ilha }",
              descricao: "A ilha inteira, com tudo o que faz parte do nosso mundo!",
              tipoCorreto: "universo",
              explicacao: "O Conjunto Universo (U) contém todos os elementos em estudo."
            },
            {
              nomeConjunto: "N = { } (Nenhum dragão na ilha)",
              descricao: "Não existe nenhum dragão na ilha!",
              tipoCorreto: "vazio",
              explicacao: "Não há nenhum elemento, logo é conjunto vazio."
            },
            {
              nomeConjunto: "S = { ☀️ } (O Sol no céu da ilha)",
              descricao: "Existe apenas um sol brilhando no céu!",
              tipoCorreto: "unitario",
              explicacao: "Possui exatamente um elemento, logo é unitário."
            }
          ],
          opcoes: [
            { id: "vazio", nome: "Vazio (∅)" },
            { id: "unitario", nome: "Unitário" },
            { id: "universo", nome: "Universo (U)" }
          ]
        }
      }
    ]
  },

  // ==========================================
  // FASE 2: AS CAIXAS DENTRO DE CAIXAS
  // ==========================================
  {
    id: 2,
    nome: "As Caixas Dentro de Caixas",
    icone: "📦",
    cor: "#4ECDC4",
    descricao: "Aprenda relações de continência (⊂ e ⊄), subconjuntos e a mágica do conjunto vazio!",
    intro: [
      "Bem-vindo à Floresta das Caixas Encantadas! 📦",
      "Quando TODOS os elementos de um conjunto A estão dentro de outro conjunto B, dizemos que A está CONTIDO em B: A ⊂ B!",
      "É como aquelas bonecas russas (matrioskas): a caixinha menor cabe inteirinha dentro da caixa maior! Se sobrar algum elemento de fora, então A ⊄ B (não está contido)!"
    ],
    desafios: [
      {
        tipo: "continencia",
        titulo: "Desafio 1: Caixas Aninhadas",
        instrucao: "Analise os dois conjuntos e decida: A está contido em B (A ⊂ B) ou não está contido (A ⊄ B)?",
        dica: "Para A ⊂ B, TODOS os elementos de A devem estar presentes em B!",
        feedbackAcerto: "Excelente! Você entendeu a relação de inclusão/continência!",
        feedbackErro: "Cuidado: se até mesmo um elemento de A não estiver em B, então A ⊄ B!",
        dados: {
          perguntas: [
            {
              conjuntoA: { nome: "A (Cachorros)", itens: ["🐶", "🐩"] },
              conjuntoB: { nome: "B (Animais)", itens: ["🐶", "🐩", "🐱", "🐰", "🦊"] },
              contido: true,
              explicacao: "Todos os cachorrinhos de A estão dentro de B. Portanto, A ⊂ B!"
            },
            {
              conjuntoA: { nome: "A (Misto)", itens: ["🐶", "🍎"] },
              conjuntoB: { nome: "B (Animais)", itens: ["🐶", "🐱", "🐰", "🦊"] },
              contido: false,
              explicacao: "A maçã 🍎 não é um animal, logo A tem elemento fora de B. Assim, A ⊄ B!"
            },
            {
              conjuntoA: { nome: "A (Felinos)", itens: ["🐱", "🦁"] },
              conjuntoB: { nome: "B (Animais)", itens: ["🐱", "🦁", "🐯", "🐻"] },
              contido: true,
              explicacao: "Todos os felinos de A fazem parte dos animais de B. Logo, A ⊂ B!"
            }
          ]
        }
      },
      {
        tipo: "subconjunto",
        titulo: "Desafio 2: Construindo Subconjuntos",
        instrucao: "O Conju precisa montar a caixa dos 'Frutos Vermelhos' (S). Clique nos elementos do Universo U para selecioná-los!",
        dica: "Selecione apenas as frutas que têm cor vermelha!",
        feedbackAcerto: "Perfeito! Você montou um subconjunto S de U, isto é, S ⊂ U!",
        feedbackErro: "Verifique sua seleção: marque todas as frutas vermelhas e nenhuma de outra cor!",
        dados: {
          universo: [
            { id: "m1", emoji: "🍎", nome: "Maçã", vermelho: true },
            { id: "b1", emoji: "🍌", nome: "Banana", vermelho: false },
            { id: "mo1", emoji: "🍓", nome: "Morango", vermelho: true },
            { id: "c1", emoji: "🍒", nome: "Cereja", vermelho: true },
            { id: "u1", emoji: "🍇", nome: "Uva Roxa", vermelho: false },
            { id: "a1", emoji: "🍍", nome: "Abacaxi", vermelho: false }
          ],
          subconjuntoPedido: "S = { Frutas Vermelhas }",
          itensCorretosIds: ["m1", "mo1", "c1"]
        }
      },
      {
        tipo: "continencia",
        titulo: "Desafio 3: Quem cabe em quem?",
        instrucao: "Verifique mais relações entre conjuntos mágicos da ilha!",
        dica: "A ⊂ B significa 'A é subconjunto de B' (A está dentro de B).",
        feedbackAcerto: "Muito bem! Sua intuição matemática sobre subconjuntos está afiada!",
        feedbackErro: "Olhe item por item do conjunto da esquerda para ver se todos estão no da direita.",
        dados: {
          perguntas: [
            {
              conjuntoA: { nome: "P (Pares)", itens: ["2", "4"] },
              conjuntoB: { nome: "N (Números)", itens: ["1", "2", "3", "4", "5"] },
              contido: true,
              explicacao: "Tanto 2 quanto 4 estão no conjunto N. Logo, P ⊂ N!"
            },
            {
              conjuntoA: { nome: "X", itens: ["⭐", "🌙", "🚀"] },
              conjuntoB: { nome: "Y (Céu Noturno)", itens: ["⭐", "🌙", "☁️"] },
              contido: false,
              explicacao: "O foguete 🚀 não está em Y. Como nem todo elemento de X está em Y, X ⊄ Y!"
            }
          ]
        }
      },
      {
        tipo: "vazio-subconjunto",
        titulo: "Desafio 4: A Mágica do Conjunto Vazio (∅)",
        instrucao: "Curiosidade mágica do Conju: 'Uma caixa vazia cabe dentro de qualquer caixa!' Portanto: ∅ ⊂ A para TODO conjunto A!",
        dica: "Como o conjunto vazio não tem elementos, não há nenhum elemento nele que possa ficar de fora!",
        feedbackAcerto: "Genial! Por convenção matemática, o conjunto vazio é subconjunto de qualquer conjunto: ∅ ⊂ A!",
        feedbackErro: "Lembre-se da regra de ouro: o vazio está sempre contido em qualquer conjunto!",
        dados: {
          perguntas: [
            {
              conjunto: { nome: "Cesta de Doces = { 🍬, 🍭, 🍫 }" },
              perguntaTexto: "O conjunto vazio ∅ está contido na Cesta de Doces? (∅ ⊂ Doces?)",
              respostaCorreta: true,
              explicacao: "Sim! ∅ ⊂ Doces. O conjunto vazio é subconjunto de qualquer conjunto!"
            },
            {
              conjunto: { nome: "Planetas = { 🌍, 🪐, 🌕 }" },
              perguntaTexto: "O conjunto vazio ∅ está contido em Planetas? (∅ ⊂ Planetas?)",
              respostaCorreta: true,
              explicacao: "Sim! ∅ está contido em Planetas e em qualquer outro conjunto que existir!"
            }
          ]
        }
      }
    ]
  },

  // ==========================================
  // FASE 3: A POÇÃO DOS DIAGRAMAS
  // ==========================================
  {
    id: 3,
    nome: "A Poção dos Diagramas",
    icone: "🧪",
    cor: "#45B7D1",
    descricao: "Descubra o Diagrama de Venn e domine União (∪), Interseção (∩), Diferença (−) e Complementar!",
    intro: [
      "Bem-vindo ao Laboratório Alquímico da Ilha! 🧪",
      "Aqui usamos o famoso Diagrama de Venn: dois círculos mágicos que se cruzam!",
      "União (A ∪ B) é juntar tudo! Interseção (A ∩ B) é o que está nos dois ao mesmo tempo! Diferença (A − B) é o que é só de A! E Complementar (Aᶜ) é tudo o que está fora de A no Universo!"
    ],
    desafios: [
      {
        tipo: "venn-clicar",
        titulo: "Desafio 1: Pinte o Diagrama de Venn",
        instrucao: "Clique na região do diagrama que corresponde à operação pedida pelo Conju!",
        dica: "A ∩ B é a região do meio onde os círculos se sobrepõem!",
        feedbackAcerto: "Magnífico! Essa é a região exata da operação pedida!",
        feedbackErro: "Observe o diagrama: a região do meio é a interseção, as laterais são exclusivas e a união pega os dois círculos!",
        dados: {
          conjuntoA: { nome: "A (Bebidas Mágicas)", itens: ["🧪", "🍵"] },
          conjuntoB: { nome: "B (Poções Doces)", itens: ["🍵", "🍯"] },
          operacaoPedida: "A ∩ B (Interseção)",
          regiaoCorreta: "intersecao", // 'so-a', 'so-b', 'intersecao', 'uniao', 'fora'
          explicacao: "A ∩ B é o que pertence a A E a B ao mesmo tempo (região central)."
        }
      },
      {
        tipo: "operacao-escolha",
        titulo: "Desafio 2: Operações com Conjuntos",
        instrucao: "Dados A = { 🍎, 🍌, 🍇 } e B = { 🍇, 🍉, 🍊 }, calcule o resultado da operação:",
        dica: "União (∪) = junta tudo sem repetir. Interseção (∩) = só os repetidos. Diferença (A − B) = tira de A o que tem em B.",
        feedbackAcerto: "Perfeito! Você dominou o cálculo das operações com conjuntos!",
        feedbackErro: "Revise a operação: união junta, interseção pega o comum, e diferença tira o que é compartilhado.",
        dados: {
          conjuntoA: ["🍎", "🍌", "🍇"],
          conjuntoB: ["🍇", "🍉", "🍊"],
          perguntas: [
            {
              operacao: "A ∪ B (União)",
              enunciado: "Qual é o conjunto A ∪ B?",
              opcoes: [
                "{ 🍎, 🍌, 🍇, 🍉, 🍊 }",
                "{ 🍇 }",
                "{ 🍎, 🍌 }",
                "{ 🍉, 🍊 }"
              ],
              indiceCorreto: 0,
              explicacao: "A união junta todos os elementos dos dois conjuntos sem repetir: { 🍎, 🍌, 🍇, 🍉, 🍊 }."
            },
            {
              operacao: "A ∩ B (Interseção)",
              enunciado: "Qual é o conjunto A ∩ B?",
              opcoes: [
                "{ 🍎, 🍌, 🍇, 🍉, 🍊 }",
                "{ 🍇 }",
                "{ 🍎, 🍌 }",
                "Conjunto Vazio ∅"
              ],
              indiceCorreto: 1,
              explicacao: "A uva 🍇 é o único elemento que está nos dois conjuntos ao mesmo tempo."
            },
            {
              operacao: "A − B (Diferença)",
              enunciado: "Qual é o conjunto A − B?",
              opcoes: [
                "{ 🍎, 🍌 }",
                "{ 🍇 }",
                "{ 🍉, 🍊 }",
                "{ 🍎, 🍌, 🍇 }"
              ],
              indiceCorreto: 0,
              explicacao: "Começamos com A = {🍎, 🍌, 🍇} e removemos o que pertence a B (a uva 🍇), restando { 🍎, 🍌 }."
            }
          ]
        }
      },
      {
        tipo: "receita",
        titulo: "Desafio 3: A Receita da Poção Alquímica",
        instrucao: "O caldeirão precisa dos ingredientes exatos da operação: Ingredientes = A ∩ B!",
        dica: "Coloque no caldeirão apenas os ingredientes que estão na lista A E na lista B!",
        feedbackAcerto: "Poção mágica preparada com sucesso! ✨ Você calculou a interseção perfeitamente!",
        feedbackErro: "A poção borbulhou errado! Lembre-se: selecione apenas os itens que aparecem em AMBAS as listas!",
        dados: {
          listaA: { nome: "Frasco A", itens: ["✨", "🍄", "💎"] },
          listaB: { nome: "Frasco B", itens: ["🍄", "💎", "🌿"] },
          operacao: "A ∩ B",
          ingredientesDisponiveis: [
            { id: "i1", emoji: "✨", nome: "Pó Estelar", emA: true, emB: false },
            { id: "i2", emoji: "🍄", nome: "Cogumelo Mágico", emA: true, emB: true },
            { id: "i3", emoji: "💎", nome: "Cristal Puro", emA: true, emB: true },
            { id: "i4", emoji: "🌿", nome: "Erva Curativa", emA: false, emB: true }
          ],
          ingredientesCorretosIds: ["i2", "i3"]
        }
      },
      {
        tipo: "complemento",
        titulo: "Desafio 4: O Complementar no Universo",
        instrucao: "O Universo da ilha é U = { 🐱, 🐶, 🐰, 🦊, 🐻 }. Se A = { 🐱, 🐶 }, quem é o complementar Aᶜ (o que falta para A virar U)?",
        dica: "O complementar de A em relação a U é formado por todos os elementos de U que NÃO estão em A!",
        feedbackAcerto: "Brilhante! O complementar Aᶜ é U − A: tudo o que está fora de A dentro do Universo!",
        feedbackErro: "Pense no que sobrou no Universo U depois de retirar o gatinho e o cachorrinho!",
        dados: {
          universo: ["🐱", "🐶", "🐰", "🦊", "🐻"],
          conjuntoA: ["🐱", "🐶"],
          opcoes: [
            { texto: "{ 🐰, 🦊, 🐻 }", correto: true },
            { texto: "{ 🐱, 🐶 }", correto: false },
            { texto: "{ 🐱, 🐶, 🐰, 🦊, 🐻 }", correto: false },
            { texto: "∅", correto: false }
          ],
          explicacao: "Aᶜ = U − A = { 🐰, 🦊, 🐻 }."
        }
      },
      {
        tipo: "venn-clicar",
        titulo: "Desafio 5: Mestre do Diagrama",
        instrucao: "Agora prove que é um mestre dos diagramas! Pinte a região: A − B (apenas os elementos exclusivos de A)!",
        dica: "A − B é a 'lua' do lado esquerdo: elementos de A que não dividem espaço com B!",
        feedbackAcerto: "Perfeito! A − B é a parte de A sem tocar na interseção!",
        feedbackErro: "Cuidado: retire a parte do meio (interseção) e tudo que for de B!",
        dados: {
          conjuntoA: { nome: "A (Plantas)", itens: ["🌻", "🌷"] },
          conjuntoB: { nome: "B (Flores Roxas)", itens: ["🌷", "🪻"] },
          operacaoPedida: "A − B (Diferença)",
          regiaoCorreta: "so-a",
          explicacao: "A − B corresponde apenas à parte de A que não tem contato com B."
        }
      }
    ]
  },

  // ==========================================
  // FASE 4: O PORTÃO DAS FRASES
  // ==========================================
  {
    id: 4,
    nome: "O Portão das Frases",
    icone: "🚪",
    cor: "#96CEB4",
    descricao: "Descubra a diferença entre frases e proposições, domine conectivos (¬, ∧, ∨, →, ↔) e quantificadores (∀, ∃)!",
    intro: [
      "Chegamos ao misterioso Portão das Frases Lógicas! 🚪",
      "Uma PROPOSIÇÃO é uma frase declarativa que só pode ser Verdadeira (V) ou Falsa (F) — nunca as duas ao mesmo tempo!",
      "Perguntas ('Como vai?'), ordens ('Feche a porta!') e exclamações ('Que lindo!') são frases, mas NÃO são proposições!",
      "E conectivos mágicos (¬ não, ∧ e, ∨ ou, → se...então, ↔ se e somente se) juntam proposições, enquanto ∀ ('todo') e ∃ ('existe') analisam o grupo inteiro!"
    ],
    desafios: [
      {
        tipo: "classificar-proposicao",
        titulo: "Desafio 1: Frase ou Proposição?",
        instrucao: "Classifique cada sentença: ela é uma Proposição (tem valor V ou F) ou apenas uma Frase comum?",
        dica: "Perguntas, ordens e exclamações não podem ser V nem F, então são apenas frases!",
        feedbackAcerto: "Excelente! Você distingue proposições lógicas como um verdadeiro filósofo matemático!",
        feedbackErro: "Lembre-se: se dá para julgar como Verdadeiro ou Falso de forma definitiva, é uma proposição!",
        dados: {
          perguntas: [
            {
              texto: "O sol é uma estrela.",
              eProposicao: true,
              valorLogico: "V",
              explicacao: "É uma afirmação declarativa com fato científico verdadeiro (V). É proposição!"
            },
            {
              texto: "Que dia maravilhoso na ilha!",
              eProposicao: false,
              valorLogico: null,
              explicacao: "É uma frase exclamativa expressando sentimento; não pode ser classificada como V ou F. Não é proposição!"
            },
            {
              texto: "Os peixes voam como passarinhos.",
              eProposicao: true,
              valorLogico: "F",
              explicacao: "É uma afirmação declarativa com valor falso (F). Como tem valor lógico, é proposição!"
            },
            {
              texto: "Feche a porta encantada agora!",
              eProposicao: false,
              valorLogico: null,
              explicacao: "É uma ordem (frase imperativa). Não possui valor V nem F. Não é proposição!"
            }
          ]
        }
      },
      {
        tipo: "conectivos",
        titulo: "Desafio 2: Portas dos Conectivos Lógicos",
        instrucao: "Avalie o valor lógico da sentença composta com base no conectivo mágico!",
        dica: "O 'E' (∧) só é V se ambos forem V. O 'OU' (∨) é V se pelo menos um for V!",
        feedbackAcerto: "Muito bem! Você aplicou a lógica do conectivo perfeitamente!",
        feedbackErro: "Pense nas condições do conectivo: 'E' exige os dois verdadeiros; 'OU' exige pelo menos um!",
        dados: {
          perguntas: [
            {
              p: "Gatos miam (V)",
              q: "Peixes voam (F)",
              conectivo: "∧",
              nomeConectivo: "E (Conjunção)",
              fraseCompleta: "Gatos miam E peixes voam",
              respostaCorreta: false,
              explicacao: "Na conjunção (∧), para a frase ser Verdadeira, as duas partes devem ser verdadeiras. Como 'peixes voam' é Falso, o resultado é FALSO!"
            },
            {
              p: "Gatos miam (V)",
              q: "Peixes voam (F)",
              conectivo: "∨",
              nomeConectivo: "OU (Disjunção)",
              fraseCompleta: "Gatos miam OU peixes voam",
              respostaCorreta: true,
              explicacao: "Na disjunção (∨), basta que UMA parte seja verdadeira para a frase ser VERDADEIRA!"
            },
            {
              p: "O fogo queima (V)",
              q: "A água molha (V)",
              conectivo: "∧",
              nomeConectivo: "E (Conjunção)",
              fraseCompleta: "O fogo queima E a água molha",
              respostaCorreta: true,
              explicacao: "Ambas as proposições são verdadeiras, logo a conjunção V ∧ V é VERDADEIRA!"
            }
          ]
        }
      },
      {
        tipo: "quantificadores",
        titulo: "Desafio 3: O Mistério dos Quantificadores (∀ e ∃)",
        instrucao: "Analise os bichinhos da ilha e responda se a sentença com quantificador é Verdadeira ou Falsa!",
        dica: "∀ ('Todo') exige que TODOS os elementos cumpram a regra (um único contraexemplo torna F). ∃ ('Existe') só precisa de UM exemplo!",
        feedbackAcerto: "Sensacional! Você usou exemplos e contraexemplos para testar os quantificadores!",
        feedbackErro: "Procure com atenção: para 'Todo', basta achar um sem a propriedade; para 'Existe', basta achar um com ela!",
        dados: {
          bichinhos: [
            { emoji: "🦅", nome: "Águia", temAsas: true, nada: false },
            { emoji: "🦇", nome: "Morcego", temAsas: true, nada: false },
            { emoji: "🐟", nome: "Peixinho", temAsas: false, nada: true },
            { emoji: "🦊", nome: "Conju Raposinha", temAsas: false, nada: false }
          ],
          perguntas: [
            {
              sentenca: "∀x (Todo bichinho da ilha tem asas)",
              quantificador: "∀",
              respostaCorreta: false,
              explicacao: "Falso! O Peixinho 🐟 e o Conju 🦊 não têm asas. Eles são contraexemplos que derrubam o 'Todo' (∀)!"
            },
            {
              sentenca: "∃x (Existe bichinho na ilha com asas)",
              quantificador: "∃",
              respostaCorreta: true,
              explicacao: "Verdadeiro! A Águia 🦅 e o Morcego 🦇 têm asas, confirmando que 'Existe' (∃)!"
            },
            {
              sentenca: "∃x (Existe bichinho na ilha que sabe nadar)",
              quantificador: "∃",
              respostaCorreta: true,
              explicacao: "Verdadeiro! O Peixinho 🐟 sabe nadar!"
            }
          ]
        }
      },
      {
        tipo: "conectivos",
        titulo: "Desafio 4: Condicional (→) e Bicondicional (↔)",
        instrucao: "Agora teste os conectivos avançados: Se...então (→) e Se e somente se (↔)!",
        dica: "No 'Se...então' (p → q), a promessa só é quebrada se V leva a F (V → F dá F)! No bicondicional (p ↔ q), dá V quando ambos têm o mesmo valor!",
        feedbackAcerto: "Impressionante! A lógica condicional é sutil e você dominou com louvor!",
        feedbackErro: "Lembre-se: p → q só é Falso no caso V → F ('prometeu e não cumpriu'). Nos outros casos é Verdadeiro!",
        dados: {
          perguntas: [
            {
              p: "Está chovendo (V)",
              q: "O chão está molhado (V)",
              conectivo: "→",
              nomeConectivo: "Se...então (Condicional)",
              fraseCompleta: "Se está chovendo, então o chão está molhado",
              respostaCorreta: true,
              explicacao: "V → V resulta em VERDADEIRO!"
            },
            {
              p: "O pássaro voa (V)",
              q: "O pássaro é um submarino (F)",
              conectivo: "→",
              nomeConectivo: "Se...então (Condicional)",
              fraseCompleta: "Se o pássaro voa, então ele é um submarino",
              respostaCorreta: false,
              explicacao: "V → F resulta em FALSO! Partir de uma verdade e concluir uma falsidade quebra a condicional."
            },
            {
              p: "Hoje é domingo (F)",
              q: "Amanhã é segunda (F)",
              conectivo: "↔",
              nomeConectivo: "Se e somente se (Bicondicional)",
              fraseCompleta: "Hoje é domingo SE E SOMENTE SE amanhã é segunda",
              respostaCorreta: true,
              explicacao: "F ↔ F resulta em VERDADEIRO! O bicondicional é V quando ambos os lados têm o mesmo valor lógico."
            }
          ]
        }
      },
      {
        tipo: "classificar-proposicao",
        titulo: "Desafio 5: Mestre do Portão",
        instrucao: "Um último enigma do guardião do portão para liberar a passagem!",
        dica: "Avalie se a sentença pode ser classificada de forma incontestável como V ou F.",
        feedbackAcerto: "O Portão das Frases se abre com um brilho dourado! ✨",
        feedbackErro: "Pense na regra fundamental: perguntas e comandos não são proposições!",
        dados: {
          perguntas: [
            {
              texto: "2 + 2 = 5",
              eProposicao: true,
              valorLogico: "F",
              explicacao: "É uma proposição matemática (declarativa) com valor lógico FALSO."
            },
            {
              texto: "Quantos anos tem o Conju?",
              eProposicao: false,
              valorLogico: null,
              explicacao: "É uma pergunta (interrogativa). Não tem valor V nem F, portanto NÃO é proposição."
            }
          ]
        }
      }
    ]
  },

  // ==========================================
  // FASE 5: O GUARDIÃO DAS TABELAS
  // ==========================================
  {
    id: 5,
    nome: "O Guardião das Tabelas",
    icone: "🏛️",
    cor: "#DDA0DD",
    descricao: "Simule circuitos com interruptores e lâmpadas, complete tabelas-verdade e derrote o enigma das equivalências!",
    intro: [
      "Chegamos ao templo do Guardião da Ilha! 🏛️",
      "Aqui a lógica se torna pura energia: interruptores ligados representam Verdadeiro (V) e desligados representam Falso (F)!",
      "Uma Tabela-Verdade lista todas as combinações possíveis de V e F para descobrir o resultado final de qualquer fórmula!",
      "Liberte o Guardião completando as tabelas e provando as equivalências lógicas!"
    ],
    desafios: [
      {
        tipo: "interruptores",
        titulo: "Desafio 1: O Circuito Mágico (Interruptores e Lâmpada)",
        instrucao: "Explore os interruptores p e q. Alterne-os (Ligado=V, Desligado=F) e observe quando a lâmpada mágica acende para o conectivo selecionado!",
        dica: "Teste as 4 combinações possíveis (V-V, V-F, F-V, F-F) para preencher toda a tabela do circuito!",
        feedbackAcerto: "Brilhante! Você explorou todas as combinações e viu a tabela-verdade nascer na prática!",
        feedbackErro: "Continue alternando os interruptores até testar todas as 4 combinações possíveis!",
        dados: {
          conectivosDisponiveis: [
            { id: "e", simbolo: "p ∧ q", nome: "E (Conjunção)", regra: (p, q) => p && q },
            { id: "ou", simbolo: "p ∨ q", nome: "OU (Disjunção)", regra: (p, q) => p || q },
            { id: "cond", simbolo: "p → q", nome: "Se...Então", regra: (p, q) => (!p) || q },
            { id: "bicond", simbolo: "p ↔ q", nome: "Se e Somente Se", regra: (p, q) => p === q }
          ]
        }
      },
      {
        tipo: "tabela-verdade",
        titulo: "Desafio 2: Complete a Tabela-Verdade de p ∧ q (E)",
        instrucao: "Clique nas células vazias (?) da coluna de resultado para alternar entre V e F, completando a tabela de p ∧ q!",
        dica: "Lembre-se: a conjunção p ∧ q só dá V quando AMBOS os interruptores forem V!",
        feedbackAcerto: "Perfeito! Você construiu a tabela-verdade da conjunção p ∧ q sem errar!",
        feedbackErro: "Atenção: p ∧ q só é V na primeira linha (V e V). Todas as outras são F!",
        dados: {
          expressao: "p ∧ q",
          conectivo: "∧",
          linhas: [
            { p: true, q: true, resultadoEsperado: true },
            { p: true, q: false, resultadoEsperado: false },
            { p: false, q: true, resultadoEsperado: false },
            { p: false, q: false, resultadoEsperado: false }
          ]
        }
      },
      {
        tipo: "tabela-verdade",
        titulo: "Desafio 3: Complete a Tabela-Verdade de p ∨ q (OU)",
        instrucao: "Preencha a coluna de resultado para a disjunção p ∨ q!",
        dica: "A disjunção p ∨ q é V sempre que pelo menos um dos valores for V! Só dá F se ambos forem F.",
        feedbackAcerto: "Sensacional! A tabela da disjunção p ∨ q está corretíssima!",
        feedbackErro: "Lembre-se: basta ter pelo menos um 'V' para p ∨ q ser V!",
        dados: {
          expressao: "p ∨ q",
          conectivo: "∨",
          linhas: [
            { p: true, q: true, resultadoEsperado: true },
            { p: true, q: false, resultadoEsperado: true },
            { p: false, q: true, resultadoEsperado: true },
            { p: false, q: false, resultadoEsperado: false }
          ]
        }
      },
      {
        tipo: "tabela-verdade",
        titulo: "Desafio 4: A Negação e a Condicional (¬p e p → q)",
        instrucao: "Agora resolva o desafio do Se...Então (p → q)! Clique nas células para definir o resultado.",
        dica: "p → q só é FALSO na segunda linha (V → F). Em todos os outros casos é VERDADEIRO!",
        feedbackAcerto: "Extraordinário! A condicional p → q é uma das mais importantes da matemática!",
        feedbackErro: "Regra do p → q: Se V então F dá F. Em todas as outras três linhas o resultado é V!",
        dados: {
          expressao: "p → q",
          conectivo: "→",
          linhas: [
            { p: true, q: true, resultadoEsperado: true },
            { p: true, q: false, resultadoEsperado: false },
            { p: false, q: true, resultadoEsperado: true },
            { p: false, q: false, resultadoEsperado: true }
          ]
        }
      },
      {
        tipo: "equivalencia",
        titulo: "Desafio 5: O Enigma Final — Equivalência Lógica!",
        instrucao: "Duas fórmulas são EQUIVALENTES (≡) quando suas tabelas-verdade têm a mesma coluna de resultado final! Compare as fórmulas e decida:",
        dica: "Observe as colunas finais das duas tabelas. Se forem exatamente idênticas linha por linha, elas são equivalentes!",
        feedbackAcerto: "VITÓRIA TOTAL! Você provou a equivalência lógica e libertou o Guardião da Ilha!",
        feedbackErro: "Compare as colunas finais com cuidado: se houver qualquer linha diferente, elas NÃO são equivalentes!",
        dados: {
          pares: [
            {
              formula1: "p → q",
              tabela1: [true, false, true, true],
              formula2: "¬p ∨ q",
              tabela2: [true, false, true, true],
              equivalentes: true,
              explicacao: "As colunas finais são [V, F, V, V] e [V, F, V, V]. Como são idênticas, p → q ≡ ¬p ∨ q! Esta é uma das mais famosas equivalências da lógica!"
            },
            {
              formula1: "p ∨ q",
              tabela1: [true, true, true, false],
              formula2: "p ∧ q",
              tabela2: [true, false, false, false],
              equivalentes: false,
              explicacao: "As colunas finais são diferentes ([V,V,V,F] vs [V,F,F,F]). Portanto, p ∨ q e p ∧ q NÃO são equivalentes!"
            },
            {
              formula1: "¬(p ∧ q)",
              tabela1: [false, true, true, true],
              formula2: "¬p ∨ ¬q",
              tabela2: [false, true, true, true],
              equivalentes: true,
              explicacao: "Lei de De Morgan! As colunas finais são idênticas ([F, V, V, V]), logo ¬(p ∧ q) ≡ ¬p ∨ ¬q!"
            }
          ]
        }
      }
    ]
  }
];

// Suporte para exportação CommonJS (no Node.js) e objeto global no navegador
if (typeof module !== 'undefined' && module.exports) {
  module.exports = FASES;
}
if (typeof window !== 'undefined') {
  window.FASES = FASES;
}
