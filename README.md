# 🏝️ A Ilha dos Conjuntos

> **Jogo Educativo e Interativo de Teoria dos Conjuntos e Lógica Matemática**  
> Desenvolvido para crianças de 8 a 12 anos como projeto da disciplina de **Modelagem e Simulação Matemática**.

---

## 1. Sobre o Jogo

**A Ilha dos Conjuntos** é uma aplicação web completa desenvolvida com **Node.js, Express e JavaScript Puro (Vanilla JS)**. 

### A História
A mágica Ilha dos Conjuntos entrou em desordem: os bichinhos mágicos perderam suas cestas, as portas encantadas se trancaram e o Guardião da Ilha desapareceu! O jogador assume o papel de um(a) jovem explorador(a) que, guiado por **Conju** (uma raposinha robô amigável e sábia), precisa restaurar o equilíbrio da ilha ao longo de **5 fases temáticas**, resolvendo desafios matemáticos lúdicos.

---

## 2. Objetivo Pedagógico

O principal objetivo pedagógico é transformar conceitos abstratos de **Teoria dos Conjuntos** e **Lógica Matemática** em experiências intuitivas, táteis e visuais. Alinhado com a metodologia de *Learning by Doing* (aprender fazendo), o jogo adota as seguintes premissas educacionais:

- **Sem Punição por Erro:** Errar faz parte do aprendizado. O Conju oferece dicas contextualizadas e explicações gentis do "porquê", permitindo novas tentativas sem perda de vidas ou frustração.
- **Progressão Didática:** Parte de conceitos concretos (arrastar animais e frutas para cestas) até abstrações formais (operações em Diagramas de Venn, análise de tabelas-verdade e equivalências lógicas).
- **Gamificação Positiva:** Feedback imediato com comemoração em confetes (CSS puro), pontuação por acerto, sistema de 1 a 3 estrelas por fase e um **Certificado de Explorador(a) da Lógica** personalizado para impressão ao final.

---

## 3. Matriz Curricular: Objetivos da Disciplina no Jogo

A tabela a seguir correlaciona cada competência matemática trabalhada no jogo à fase e desafios correspondentes:

| Objetivo | Onde no jogo | Mecânica Utilizada |
|---|---|---|
| **Conjuntos, elementos, tipos, pertinência** | **Fase 1 — As Cestas Mágicas** | Arrastar elementos para cestas, notação $A = \{...\}$, símbolos $\in$ e $\notin$, classificação em vazio, unitário, finito, infinito e universo ($U$). |
| **Continência** | **Fase 2 — As Caixas Dentro de Caixas** | Caixas aninhadas estilo bonecas russas, símbolos $\subset$ e $\not\subset$, montagem de subconjuntos e demonstração de que $\emptyset \subset A$. |
| **Operações entre conjuntos** | **Fase 3 — A Poção dos Diagramas** | Diagrama de Venn vetorial (SVG interativo), cálculo de União ($A \cup B$), Interseção ($A \cap B$), Diferença ($A - B$) e Complementar ($A^c = U - A$). |
| **Frase x proposição, conectivos, quantificadores** | **Fase 4 — O Portão das Frases** | Distinção entre frases e proposições com valor V/F, portas lógicas com conectivos ($\neg, \land, \lor, \to, \leftrightarrow$) e quantificadores universal ($\forall$, "todo") e existencial ($\exists$, "existe"). |
| **Tabelas-verdade e equivalências** | **Fase 5 — O Guardião das Tabelas** | Simulador de circuitos com interruptores e lâmpada (ligado = V, desligado = F), preenchimento interativo de tabelas-verdade e batalha final de equivalências lógicas ($\equiv$). |

---

## 4. Como Instalar e Executar

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão 14 ou superior instalada.
- Navegador web moderno (Chrome, Firefox, Safari, Edge).

### Passo a Passo

1. **Clone ou navegue até a pasta do projeto:**
   ```bash
   cd AppConjuntos
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor:**
   ```bash
   npm start
   ```

4. **Abra no seu navegador:**
   Acesse [http://localhost:3000](http://localhost:3000)

---

## 5. Estrutura do Projeto

O projeto foi estruturado seguindo rigorosamente a separação entre dados, apresentação e controladores:

```
AppConjuntos/
├── package.json              # Metadados e dependências (Express)
├── server.js                 # Servidor HTTP Express (arquivos estáticos + rota API)
├── README.md                 # Documentação técnica e pedagógica completa
└── public/
    ├── index.html            # Estrutura semântica e acessível da aplicação
    ├── css/
    │   └── style.css         # Estilização visual lúdica, responsiva, animações e impressão
    └── js/
        ├── fases.js          # Estruturas de dados separadas das 5 fases e perguntas
        ├── app.js            # Controle de telas, estado na memória, áudio e fluxo
        └── minigames.js      # Mecânicas interativas (Venn SVG, arrastar, circuitos, tabelas)
```

---

## 6. Documentação da Idealização do App

### 6.1. Público-Alvo e Persona
- **Idade:** 8 a 12 anos (Ensino Fundamental I e II).
- **Perfil cognitivo:** Crianças em transição do estágio operacional-concreto para o operacional-formal (Piaget). Precisam visualizar e manipular objetos antes de formalizar teoremas abstratos.
- **Contexto de uso:** Sala de aula de matemática, laboratório de informática escolar ou uso doméstico autônomo.

### 6.2. Planejamento Pedagógico das Fases

1. **Fase 1 — "As Cestas Mágicas":**
   - *Conceito:* Uma cesta agrupa itens. Se um gatinho está na cesta de animais, ele *pertence* ($\in$). Se uma maçã ficou de fora, ela *não pertence* ($\notin$). Apresenta o conjunto vazio ($\emptyset$), unitário, finito, infinito e o Universo ($U$ como a ilha inteira).

2. **Fase 2 — "As Caixas Dentro de Caixas":**
   - *Conceito:* Continência e subconjuntos. Analogia das caixas russas: a caixa dos Cachorros cabe inteira dentro da caixa dos Animais ($A \subset B$). Mostra intuitivamente que uma caixa vazia cabe em qualquer lugar ($\emptyset \subset A$).

3. **Fase 3 — "A Poção dos Diagramas":**
   - *Conceito:* Diagrama de Venn como mapa alquímico. A união junta ingredientes de dois frascos; a interseção seleciona os ingredientes comuns aos dois; a diferença extrai o que é exclusivo; e o complementar engloba o que restou no mundo fora daquele grupo.

4. **Fase 4 — "O Portão das Frases":**
   - *Conceito:* A criança descobre que sentenças como "Que dia lindo!" ou "Feche a porta!" não têm como ser verdadeiras ou falsas (não são proposições). Aprende a combinar fatos com $E$, $OU$, $SE...ENTÃO$ e $SE\ E\ SOMENTE\ SE$, testando ainda os quantificadores $\forall$ ("todo") e $\exists$ ("existe") com bichinhos voadores e nadadores.

5. **Fase 5 — "O Guardião das Tabelas":**
   - *Conceito:* Circuitos elétricos. Interruptores ligados ($V$) e desligados ($F$) alimentam uma lâmpada mágica. Ao testar as 4 combinações, o jogador constrói tabelas-verdade reais. O desafio do Guardião apresenta fórmulas lado a lado (ex.: $p \to q$ e $\neg p \lor q$), revelando que tabelas com colunas iguais provam a equivalência lógica ($\equiv$).

### 6.3. Design Visual e Experiência do Usuário (UX/UI)
- **Zero Imagens Externas:** 100% renderizado com CSS3, SVG inline e emojis nativos, garantindo carregamento instantâneo e portabilidade sem quebra de links de imagem.
- **Cores Vivas e Acessíveis:** Contraste calibrado (WCAG AA), fontes grandes e legíveis (família *Nunito*), áreas de toque confortáveis (mínimo de 44px) e suporte a teclado (Tab + Enter).
- **Feedback Multissensorial:** Sons suaves sintetizados em tempo real via **Web Audio API** (sem necessidade de baixar arquivos de áudio MP3), com botão de silenciar/ativar a qualquer instante.
- **Suporte Multiplataforma:** Totalmente responsivo para smartphones, tablets e computadores desktop.

### 6.4. Desenvolvimento e Arquitetura Técnica
- **Memória de Sessão:** O progresso do jogador (fase, desafios, acertos, erros e pontos) é mantido em um objeto JavaScript isolado na memória da página, sem persistência em banco de dados, arquivos locais, cookies ou localStorage, garantindo privacidade total.
- **Desacoplamento de Conteúdo:** Todas as perguntas, conjuntos, explicações e feedbacks ficam organizados no arquivo `fases.js`, viabilizando que professores adicionem novas perguntas facilmente.
- **Certificado Imprimível:** Folha de certificado estilizada com `@media print`, permitindo ao estudante salvar em PDF ou imprimir na impressora da escola.

### 6.5. Etapa de Testes e Validação
- **Testes de Navegação:** Verificação do fluxo completo desde a tela inicial, travamento de fases futuras no mapa, liberação sequencial ao concluir cada etapa e exibição da tela de vitória.
- **Testes de Interação Tátil:** Implementação híbrida de arrastar e soltar (HTML5 Drag & Drop) com clique alternativo para garantir funcionamento perfeito em telas sensíveis ao toque.
- **Testes Lógicos:** Validação matemática de todas as tabelas-verdade, negações e operações de conjuntos.

---

## 7. Tecnologias Utilizadas

- **Back-end:** Node.js, Express
- **Front-end:** HTML5 Semântico, CSS3 Moderno (Grid, Flexbox, Keyframe Animations), JavaScript ES6+ Puro
- **Gráficos:** SVG Nativo
- **Áudio:** Web Audio API (Síntese de ondas senoidais e triangulares)

---

## 8. Licença

Este projeto está licenciado sob a Licença MIT. Desenvolvido para fins educacionais e acadêmicos.
