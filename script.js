'use strict';
/* ==========================================================
   TOKYO GHOUL — Experiência imersiva (projeto de fã)
   Tudo aqui é original: arte gerada por código e áudio sintetizado.
   ========================================================== */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const rand = (a, b) => Math.random() * (b - a) + a;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignora */ } }
  };

  /* ==========================================================
     DADOS
     ========================================================== */
  const KAGUNES = {
    ukaku: {
      nome: 'Ukaku', jp: '羽赫', cor: '#6a5cff',
      desc: 'Leve e explosivo, o Ukaku libera fragmentos que podem ser lançados à distância. É o tipo preferido de quem aposta na velocidade e no ataque rápido, mas cobra um preço alto em resistência.',
      stats: { Ataque: 80, Defesa: 30, Velocidade: 95, Resistência: 35 }
    },
    koukaku: {
      nome: 'Koukaku', jp: '甲赫', cor: '#ff7a3d',
      desc: 'O mais pesado e protetor dos kagunes. Forma placas e estruturas rígidas que funcionam como armadura e como armas contundentes, sacrificando agilidade por pura robustez.',
      stats: { Ataque: 65, Defesa: 95, Velocidade: 30, Resistência: 85 }
    },
    rinkaku: {
      nome: 'Rinkaku', jp: '鱗赫', cor: '#d4162f',
      desc: 'Tentáculos flexíveis que brotam do corpo, com enorme alcance e uma regeneração impressionante. Quanto mais o ghoul se alimenta, mais poderosa e volumosa fica essa forma.',
      stats: { Ataque: 90, Defesa: 45, Velocidade: 60, Resistência: 60 }
    },
    bikaku: {
      nome: 'Bikaku', jp: '尾赫', cor: '#2fb36b',
      desc: 'Uma cauda poderosa e versátil, que equilibra as virtudes dos outros tipos. É um kagune de resposta rápida, capaz de atacar, defender e se adaptar a vários estilos de luta.',
      stats: { Ataque: 70, Defesa: 65, Velocidade: 65, Resistência: 70 }
    }
  };

  const PERSONAGENS = [
    {
      id: 'kaneki', nome: 'Ken Kaneki', kanji: '金木研', titulo: 'O estudante entre dois mundos',
      cor: '#d9d9de', deco: 'tentaculos', tags: ['ghoul', 'ccg'],
      historia: 'Kaneki é um universitário tímido e apaixonado por livros. Após um encontro que termina em tragédia, ele sobrevive graças a um transplante de órgãos que o deixa parcialmente ghoul. Incapaz de comer comida comum, é acolhido pela cafeteria Anteiku e aprende a viver em um mundo onde humanos e ghouls se enxergam como ameaça. Ao longo da história, a dor, a tortura e a guerra o transformam profundamente — e o forçam a decidir quem ele realmente quer ser.',
      personalidade: 'Gentil, introspectivo e empático, Kaneki carrega uma culpa enorme por tudo o que acontece ao seu redor. Sob extrema pressão, porém, revela uma frieza e uma determinação capazes de assustar até seus aliados.',
      habilidades: ['Regeneração acelerada', 'Força e reflexos sobre-humanos', 'Kagune de vários tentáculos', 'Grande adaptação em combate', 'Evolução para o estado Kakuja'],
      kagune: { tipo: 'rinkaku', nome: 'Rinkaku', texto: 'Adquirido com os órgãos transplantados; tentáculos fluidos que partem das costas, ótimos para ataque e regeneração.' },
      curiosidades: ['É um leitor voraz e sua história começa com um livro e uma conversa sobre literatura.', 'Uma mudança drástica de aparência marca sua transformação mais dolorosa.', 'Na fase seguinte da história, ele passa a viver sob uma nova identidade.']
    },
    {
      id: 'touka', nome: 'Touka Kirishima', kanji: '霧嶋董香', titulo: 'A garçonete de Anteiku',
      cor: '#6a5cff', deco: 'estilhacos', tags: ['ghoul'],
      historia: 'Touka trabalha em Anteiku, divide a vida entre a cafeteria e a escola e esconde sua natureza de ghoul de quase todos à sua volta. Marcada por perdas na família, ela se torna a primeira a ensinar Kaneki a sobreviver no novo mundo. A relação entre os dois começa em atrito e se transforma em uma das ligações mais fortes da história. O irmão mais novo, Ayato, escolhe um caminho oposto ao dela.',
      personalidade: 'Temperamental, orgulhosa e direta, Touka esconde um enorme coração sob o jeito ríspido. É extremamente leal aos que ama e jamais abandona quem precisa de ajuda.',
      habilidades: ['Velocidade e agilidade extremas', 'Ataques à distância com projéteis cristalinos', 'Combate corpo a corpo', 'Reflexos aguçados', 'Fingir ser humana no dia a dia'],
      kagune: { tipo: 'ukaku', nome: 'Ukaku', texto: 'Um kagune leve e explosivo que libera fragmentos afiados; rápido, mas desgasta o corpo com facilidade.' },
      curiosidades: ['Os investigadores a conhecem por um apelido ligado a um animal fofo e veloz.', 'Frequenta a escola enquanto tenta levar uma vida o mais humana possível.', 'Tem um irmão mais novo que segue outro caminho.']
    },
    {
      id: 'rize', nome: 'Rize Kamishiro', kanji: '神代利世', titulo: 'A comedora compulsiva',
      cor: '#d4156b', deco: 'tentaculos', tags: ['ghoul'],
      historia: 'Rize é uma ghoul extremamente perigosa que caça humanos nos arredores da universidade. Ela se aproxima de Kaneki fingindo interesse por livros em comum, mas por trás do charme há apenas fome. Um acidente grave muda o destino dos dois: seus órgãos acabam em Kaneki, e a presença dela passa a assombrar o garoto como uma sombra que ele não consegue expulsar.',
      personalidade: 'Sedutora, imprevisível e cruel, Rize encara a caça como um jogo. Ela mistura charme, doçura fingida e um apetite sem limites, o que a torna difícil de prever.',
      habilidades: ['Força e resistência fora do normal', 'Kagune de longo alcance', 'Manipulação e sedução', 'Regeneração poderosa', 'Predadora experiente'],
      kagune: { tipo: 'rinkaku', nome: 'Rinkaku', texto: 'Tentáculos fluidos e muito potentes; a base do poder que passa para Kaneki.' },
      curiosidades: ['É classificada no mais alto nível de perigo entre os ghouls.', 'Seu apelido faz referência ao seu apetite incontrolável.', 'Mesmo ausente, sua influência permeia grande parte da trama.']
    },
    {
      id: 'hide', nome: 'Hideyoshi Nagachika', kanji: '永近英良', titulo: 'O melhor amigo',
      cor: '#f3a43a', deco: 'humano', tags: ['humano'],
      historia: 'Hide é o amigo de infância de Kaneki e a pessoa que melhor o conhece. Percebe as mudanças no amigo antes de todos e, mesmo sem entender tudo, decide ficar ao seu lado. Sem nenhum poder especial, ele enfrenta o submundo dos ghouls apenas com coragem, inteligência e lealdade — e sua história continua a influenciar o rumo do protagonista muito depois.',
      personalidade: 'Alegre, bem-humorado e observador, Hide usa o bom humor para aliviar a tensão, mas é capaz de levar tudo muito a sério quando alguém que ele ama está em perigo.',
      habilidades: ['Inteligência e dedução', 'Senso de observação apurado', 'Habilidade social e carisma', 'Coragem diante do perigo', 'Lealdade inabalável'],
      kagune: { tipo: 'humano', nome: 'Nenhum (humano)', texto: 'Hide é humano e não possui kagune; sua força vem das escolhas que faz.' },
      curiosidades: ['É a âncora emocional que mantém Kaneki ligado à sua humanidade.', 'Seu otimismo contrasta com a atmosfera sombria da obra.', 'Seu papel reaparece de forma importante em fases posteriores.']
    },
    {
      id: 'juuzou', nome: 'Juuzou Suzuya', kanji: '鈴屋什造', titulo: 'O prodígio excêntrico',
      cor: '#ff4d6d', deco: 'lamina2', tags: ['ccg'],
      historia: 'Entrou muito jovem para a CCG e logo se tornou um dos investigadores mais temidos. Bastante imprevisível, alterna brincadeiras infantis com uma calma gélida quando está caçando. Treinado por um dos maiores nomes da organização, sobe de posto com rapidez e acaba se tornando figura central nas operações da CCG.',
      personalidade: 'Excêntrico, brincalhão e imprevisível, Juuzou esconde uma sensibilidade profunda atrás de sorrisos e piadas. Em combate, vira um caçador frio e eficiente.',
      habilidades: ['Maestria com quinques de lâmina', 'Acrobacias e reflexos aguçados', 'Raciocínio tático rápido', 'Resistência à dor', 'Liderança em campo'],
      kagune: { tipo: 'humano', nome: 'Nenhum (humano com quinques)', texto: 'Não possui kagune; usa quinques, armas criadas a partir do kagune de ghouls.' },
      curiosidades: ['Seu corpo carrega cicatrizes e marcas de costura.', 'Um de seus quinques mais conhecidos tem nome próprio.', 'Chegou a patente alta com pouquíssima idade.']
    },
    {
      id: 'arima', nome: 'Kishou Arima', kanji: '有馬貴将', titulo: 'O Ceifador da CCG',
      cor: '#cfd8e3', deco: 'lamina3', tags: ['ccg'],
      historia: 'Arima é considerado o maior investigador da história da CCG. Lenda viva, ele aparece sempre nos momentos mais críticos e é visto como a barreira final entre os ghouls e a cidade. Poucos conhecem o homem por trás da fama, e sua origem esconde um dos grandes segredos da obra. Sua presença é tão impactante que dita o ritmo de muitos eventos.',
      personalidade: 'Calmo, silencioso e distante, Arima raramente demonstra emoção. Sua dedicação ao dever é total e sua postura inspira respeito e medo ao mesmo tempo.',
      habilidades: ['Domínio absoluto do combate com quinques', 'Reflexos e precisão sobre-humanos', 'Resistência além de qualquer investigador', 'Estratégia de campo', 'Liderança inquestionável'],
      kagune: { tipo: 'humano', nome: 'Mistério (quinques de elite)', texto: 'Sua natureza é um dos segredos da trama; em combate, usa quinques de altíssimo nível.' },
      curiosidades: ['É conhecido pelo apelido de “Ceifador”.', 'É mentor de alguns dos melhores investigadores da CCG.', 'Muitos ghouls fogem ao simples ouvir seu nome.']
    },
    {
      id: 'eto', nome: 'Eto Yoshimura', kanji: '芳村エト', titulo: 'A Coruja de Olho Único',
      cor: '#c9a227', deco: 'tentaculos-halo', tags: ['ghoul'],
      historia: 'Eto lidera a Aogiri Tree, mas leva uma vida dupla: sob outro nome, é uma autora célebre cujos livros fascinam leitores, inclusive Kaneki. Seu objetivo é transformar o mundo de uma forma radical, e para isso ela manipula pessoas e eventos com enorme paciência. Sua ligação com Anteiku é mais profunda do que parece.',
      personalidade: 'Enigmática, provocadora e extremamente inteligente, Eto alterna entre uma leveza quase infantil e uma frieza assustadora. Todo movimento seu parece fazer parte de um plano maior.',
      habilidades: ['Força colossal', 'Kagune gigante e imponente', 'Planejamento estratégico', 'Habilidade literária', 'Manipulação de pessoas e organizações'],
      kagune: { tipo: 'kakuja', nome: 'Kakuja (forma de coruja)', texto: 'Uma forma gigantesca e avassaladora, que lembra uma enorme ave de rapina.' },
      curiosidades: ['Escreve sob um pseudônimo e é uma das autoras favoritas de Kaneki.', 'Esconde sua identidade até mesmo de muitos subordinados.', 'É considerada uma das ameaças mais perigosas da série.']
    },
    {
      id: 'nishiki', nome: 'Nishiki Nishio', kanji: '西尾錦', titulo: 'O veterano orgulhoso',
      cor: '#ff7a3d', deco: 'placas', tags: ['ghoul'],
      historia: 'Estudante universitário e ghoul, Nishiki a princípio enxerga Kaneki como um incômodo e protagoniza uma das primeiras grandes ameaças ao garoto. Com o tempo, passa por perdas e mudanças que o tornam mais maduro, até se transformar em um aliado importante. Seu relacionamento com Kimi o faz repensar o que é ser um ghoul.',
      personalidade: 'Orgulhoso, impulsivo e sarcástico, Nishiki é do tipo que esconde o carinho atrás de provocações. É protetor com quem considera seu.',
      habilidades: ['Defesa e resistência altas', 'Força bruta', 'Persistência em combate', 'Instinto de sobrevivência', 'Evolução como personagem'],
      kagune: { tipo: 'koukaku', nome: 'Koukaku', texto: 'Placas robustas e pesadas que servem como armadura e como arma contundente.' },
      curiosidades: ['Estuda na mesma universidade que Kaneki.', 'Sua trajetória é uma das que mais mudam durante a história.', 'Passa de rival para aliado importante.']
    }
  ];

  const TEMPORADAS = [
    {
      ano: 'Julho de 2014', titulo: 'Tokyo Ghoul', jp: '東京喰種', eps: '12 episódios',
      resumo: 'Kaneki sobrevive a um encontro mortal e acorda como meio-ghoul. Sem lugar em nenhum dos dois mundos, encontra abrigo em Anteiku e começa a entender o preço de sobreviver.',
      pontos: ['O encontro fatal e o transplante que muda tudo.', 'A chegada à cafeteria Anteiku e o treinamento com Touka.', 'Os primeiros confrontos com outros ghouls e com a CCG.', 'A tortura que transforma Kaneki para sempre.']
    },
    {
      ano: 'Janeiro de 2015', titulo: 'Tokyo Ghoul √A', jp: '東京喰種√A', eps: '12 episódios',
      resumo: 'A guerra entre Anteiku e a CCG se intensifica, e Aogiri Tree surge como uma nova ameaça. Kaneki toma decisões extremas para proteger quem ama e acaba mudando de lado.',
      pontos: ['A ofensiva da CCG contra os ghouls da região.', 'A ascensão da Aogiri Tree como força dominante.', 'A queda de Anteiku e suas consequências.', 'A escolha de Kaneki que redefine seu destino.']
    },
    {
      ano: 'Abril de 2018', titulo: 'Tokyo Ghoul:re', jp: '東京喰種:re', eps: '12 episódios',
      resumo: 'Passado algum tempo, um novo professor lidera um esquadrão especial da CCG. Os mistérios de sua identidade começam a vir à tona enquanto a cidade enfrenta novas ameaças.',
      pontos: ['O Esquadrão Quinx e seus métodos únicos.', 'O enigma de um líder com passado desconhecido.', 'Novos conflitos com a Aogiri Tree.', 'Memórias que reaparecem e questionam a realidade.']
    },
    {
      ano: 'Outubro de 2018', titulo: 'Tokyo Ghoul:re 2ª temporada', jp: '東京喰種:re 2', eps: '12 episódios',
      resumo: 'As peças se encaixam e os grandes planos de cada facção entram em cena. A cidade se torna palco de uma guerra aberta em que ninguém sai ileso.',
      pontos: ['O confronto entre a CCG e as forças ghoul.', 'O papel das organizações secretas nos bastidores.', 'O destino dos personagens mais importantes.', 'Um desfecho que deixa muitas perguntas no ar.']
    }
  ];

  const ORGS = [
    {
      id: 'anteiku', nome: 'Anteiku', jp: '喫茶「あんていく」', kanji: '安', glyph: 'cafe', cor: '#e8d9c4',
      resumo: 'Uma cafeteria discreta no 20º distrito que serve como refúgio para ghouls que querem viver em paz.',
      lider: 'Yoshimura, o gerente', obj: 'Coexistência pacífica entre humanos e ghouls',
      metodos: 'Acolhimento, café como disfarce e uma rede discreta que oferece alimento sem recorrer à caça.',
      membros: 'Yoshimura, Touka, Yomo, Irimi, Koma e, mais tarde, Kaneki.',
      frase: 'Na calma do café, mora uma resistência silenciosa.'
    },
    {
      id: 'ccg', nome: 'CCG', jp: '喰種対策局', kanji: '局', glyph: 'blades', cor: '#cfd8e3',
      resumo: 'A Comissão de Contramedidas contra Ghouls é a organização governamental encarregada de caçar e eliminar ghouls.',
      lider: 'Alta cúpula do conselho', obj: 'Proteger a população e erradicar a ameaça ghoul',
      metodos: 'Investigadores armados com quinques, armas criadas a partir de kagunes, organizados por patentes e esquadrões.',
      membros: 'Arima, Amon, Juuzou, o Esquadrão Quinx e muitos outros investigadores.',
      frase: 'Para quem os caça, cada ghoul é um risco a eliminar.'
    },
    {
      id: 'aogiri', nome: 'Aogiri Tree', jp: '青桐の樹', kanji: '樹', glyph: 'tree', cor: '#c9a227',
      resumo: 'Uma organização extremista de ghouls que acredita que o mundo precisa mudar — mesmo que à força.',
      lider: 'Eto, a Coruja de Olho Único', obj: 'Derrubar a ordem humana e dar poder aos ghouls',
      metodos: 'Ataques em larga escala, recrutamento de ghouls poderosos e operações em locais isolados e fortificados.',
      membros: 'Eto, Tatara, Noro, Yamori, entre outros ghouls de alto nível.',
      frase: 'Para a Aogiri, a paz é só uma pausa antes da próxima guerra.'
    },
    {
      id: 'goat', nome: 'Goat', jp: 'ゴート', kanji: '山', glyph: 'goat', cor: '#8d8d96',
      resumo: 'Uma organização secreta que atua nos bastidores, manipulando eventos importantes entre ghouls e humanos.',
      lider: 'Figura misteriosa que age nas sombras', obj: 'Controle e reformulação do equilíbrio de poder',
      metodos: 'Infiltração, manipulação de informações e jogos de poder que raramente deixam rastros.',
      membros: 'Figuras ligadas ao alto escalão e agentes discretos que operam em silêncio.',
      frase: 'Quem puxa os fios raramente aparece no palco.'
    }
  ];

  /* ==========================================================
     OLHO DE GHOUL (SVG)
     ========================================================== */
  const EYE = `<svg class="eye" viewBox="0 0 220 120" aria-hidden="true"><g clip-path="url(#eyeClip)"><rect width="220" height="120" fill="url(#scleraG)"/><path d="M20 60 L70 52 M200 60 L150 70 M60 22 L88 40 M160 98 L135 82 M150 24 L128 42 M70 98 L92 80" stroke="#ff2a44" stroke-opacity=".35" fill="none" stroke-width="1.2"/><g class="iris-g"><circle cx="110" cy="60" r="38" fill="url(#irisG)"/><circle cx="110" cy="60" r="38" fill="none" stroke="#ff2a44" stroke-opacity=".6" stroke-width="1.5"/><ellipse class="pupil" cx="110" cy="60" rx="8" ry="24" fill="#050000"/><circle cx="99" cy="47" r="4.5" fill="#fff" fill-opacity=".85"/></g></g><path d="M8 60 C60 6 160 6 212 60 C160 114 60 114 8 60Z" fill="none" stroke="#b3000f" stroke-width="3"/></svg>`;
  const mountEyes = (root = document) => {
    $$('[data-eye]', root).forEach(el => { if (!el.firstChild) { el.innerHTML = EYE; $('.eye', el).style.setProperty('--blink', rand(5, 9).toFixed(1) + 's'); } });
  };

  /* ==========================================================
     EMBLEMAS ORIGINAIS (arte gerada por código)
     ========================================================== */
  const hex = (cx, cy, r) => {
    const p = [];
    for (let i = 0; i < 6; i++) { const a = Math.PI / 180 * (60 * i - 30); p.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`); }
    return `<polygon points="${p.join(' ')}"/>`;
  };
  const blade = (angle, len = 1) => `<g transform="rotate(${angle} 100 190)"><path d="M100 ${190 - 182 * len} L110 ${190 - 60 * len} L100 190 L90 ${190 - 60 * len}Z" /><rect x="94" y="170" width="12" height="22" rx="2"/></g>`;

  function emblem(tipo, cor, deco) {
    const open = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">`;
    let body = '';
    const tent = `
      <path d="M100 192 C60 150 120 130 80 90 C60 70 90 40 70 15"/>
      <path d="M100 192 C140 150 80 120 130 85 C150 65 120 40 140 10"/>
      <path d="M100 192 C100 140 60 120 50 80 C45 55 30 45 25 25"/>
      <path d="M100 192 C110 140 150 120 160 85 C165 60 180 50 185 30"/>
      <path d="M100 192 C95 150 105 110 100 60 C98 40 105 25 100 8"/>`;
    if (tipo === 'rinkaku' || tipo === 'kakuja') {
      body = `<g stroke="${cor}" fill="none" stroke-width="3.4" stroke-linecap="round">${tent}</g>`;
      if (deco === 'tentaculos-halo') body += `<circle cx="100" cy="100" r="86" fill="none" stroke="${cor}" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="3 7"/><circle cx="100" cy="100" r="70" fill="none" stroke="${cor}" stroke-opacity=".25" stroke-width="1"/>`;
    } else if (tipo === 'ukaku') {
      const tops = [80, 50, 20, 20, 50, 80], angs = [-62, -38, -14, 14, 38, 62];
      body = `<g fill="${cor}" fill-opacity=".18" stroke="${cor}" stroke-width="2.2" stroke-linejoin="round">${angs.map((a, i) => `<g transform="rotate(${a} 100 190)"><path d="M100 190 L91 ${tops[i] + 55} L100 ${tops[i]} L109 ${tops[i] + 55}Z"/></g>`).join('')}</g>`;
    } else if (tipo === 'koukaku') {
      const cs = [[100, 100, 30]];
      for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i; cs.push([100 + 52 * Math.cos(a), 100 + 52 * Math.sin(a), 26]); }
      body = `<g fill="${cor}" fill-opacity=".16" stroke="${cor}" stroke-width="2.4" stroke-linejoin="round">${cs.map(c => hex(...c)).join('')}</g>`;
    } else if (tipo === 'bikaku') {
      body = `<g fill="none" stroke="${cor}" stroke-linecap="round"><path d="M55 190 C10 140 125 140 100 100 C82 70 35 80 58 40 C70 18 125 22 148 8" stroke-width="9" stroke-opacity=".25"/><path d="M55 190 C10 140 125 140 100 100 C82 70 35 80 58 40 C70 18 125 22 148 8" stroke-width="3"/></g>`;
    } else if (tipo === 'humano' || tipo === 'lamina2' || tipo === 'lamina3') {
      if (deco === 'lamina3') body = `<g fill="${cor}" fill-opacity=".18" stroke="${cor}" stroke-width="2.4" stroke-linejoin="round">${blade(-34, .92)}${blade(34, .92)}${blade(0)}</g>`;
      else if (deco === 'lamina2') body = `<g fill="${cor}" fill-opacity=".18" stroke="${cor}" stroke-width="2.4" stroke-linejoin="round">${blade(-28, .95)}${blade(28, .95)}</g><circle cx="100" cy="190" r="6" fill="${cor}"/>`;
      else body = `<g fill="none" stroke="${cor}" stroke-width="2.4" stroke-linecap="round"><circle cx="100" cy="100" r="62"/><circle cx="100" cy="100" r="42" stroke-opacity=".5" stroke-dasharray="2 8"/><path d="M100 50 V150 M50 100 H150"/></g><circle cx="100" cy="100" r="7" fill="${cor}"/>`;
    } else if (tipo === 'cafe') {
      body = `<g fill="none" stroke="${cor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M50 100 H140 V130 C140 160 120 175 95 175 C70 175 50 160 50 130Z" fill="${cor}" fill-opacity=".12"/><path d="M140 108 C168 108 168 146 140 146"/><path d="M40 184 H150"/><path d="M80 82 C70 70 90 62 80 48 M108 82 C98 70 118 62 108 48" stroke-opacity=".7"/></g>`;
    } else if (tipo === 'blades') {
      body = `<g fill="${cor}" fill-opacity=".16" stroke="${cor}" stroke-width="2.4" stroke-linejoin="round">${blade(-40, .85)}${blade(40, .85)}</g><circle cx="100" cy="100" r="86" fill="none" stroke="${cor}" stroke-opacity=".45" stroke-width="1.4"/>`;
    } else if (tipo === 'tree') {
      body = `<g fill="none" stroke="${cor}" stroke-width="3" stroke-linecap="round"><path d="M100 192 V90"/><path d="M100 150 C80 140 66 128 54 108"/><path d="M100 126 C124 116 138 100 148 78"/><path d="M100 100 C90 82 84 62 90 36"/><path d="M100 100 C112 80 118 62 114 40"/><path d="M80 192 H120" stroke-opacity=".6"/></g><g fill="${cor}"><circle cx="54" cy="106" r="5"/><circle cx="148" cy="76" r="5"/><circle cx="90" cy="34" r="5"/><circle cx="114" cy="38" r="5"/></g>`;
    } else if (tipo === 'goat') {
      body = `<g fill="none" stroke="${cor}" stroke-width="3.2" stroke-linecap="round"><path d="M72 108 C40 100 28 70 48 40 C46 70 64 86 84 90"/><path d="M128 108 C160 100 172 70 152 40 C154 70 136 86 116 90"/><path d="M84 90 C84 150 100 176 100 176 C100 176 116 150 116 90 C108 84 92 84 84 90Z" fill="${cor}" fill-opacity=".12"/><circle cx="92" cy="116" r="3" fill="${cor}"/><circle cx="108" cy="116" r="3" fill="${cor}"/></g>`;
    }
    return `${open}${body}</svg>`;
  }

  /* ==========================================================
     ÁUDIO (100% sintetizado — nenhuma música com direitos autorais)
     ========================================================== */
  let ctx = null, master = null, musicBus = null, musicOn = store.get('tg-music', '1') === '1', sfxOn = store.get('tg-sfx', '1') === '1';
  let bellTimer = null, lastHover = 0;

  function impulse(seconds = 3.2, decay = 2.6) {
    const rate = ctx.sampleRate, len = Math.floor(rate * seconds), buf = ctx.createBuffer(2, len, rate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
    return buf;
  }
  function noiseBuffer(dur) {
    const len = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }
  function initAudio() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    musicBus = ctx.createGain(); musicBus.gain.value = 1;
    const dry = ctx.createGain(); dry.gain.value = .7;
    const wet = ctx.createGain(); wet.gain.value = .55;
    const conv = ctx.createConvolver(); conv.buffer = impulse();
    musicBus.connect(dry).connect(master); musicBus.connect(conv).connect(wet).connect(master);

    // Drone sombrio em acorde menor (Lá menor com nona bemol)
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; lp.Q.value = .7;
    const lfo = ctx.createOscillator(), lfoG = ctx.createGain(); lfo.frequency.value = .06; lfoG.gain.value = 260;
    lfo.connect(lfoG).connect(lp.frequency); lfo.start();
    lp.connect(musicBus);
    [[55, 'sawtooth', .10], [82.41, 'sawtooth', .06], [110, 'triangle', .07], [130.81, 'sine', .05], [116.54, 'sine', .018]].forEach(([f, type, g], i) => {
      const o = ctx.createOscillator(), og = ctx.createGain(); o.type = type; o.frequency.value = f; o.detune.value = (i % 2 ? 1 : -1) * rand(3, 9);
      og.gain.value = g; o.connect(og).connect(lp); o.start();
      const l2 = ctx.createOscillator(), l2g = ctx.createGain(); l2.frequency.value = rand(.03, .09); l2g.gain.value = g * .5; l2.connect(l2g).connect(og.gain); l2.start();
    });

    // Vento / respiração grave
    const ns = ctx.createBufferSource(); ns.buffer = noiseBuffer(4); ns.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 380; bp.Q.value = .8;
    const ng = ctx.createGain(); ng.gain.value = .05;
    const l3 = ctx.createOscillator(), l3g = ctx.createGain(); l3.frequency.value = .08; l3g.gain.value = 220; l3.connect(l3g).connect(bp.frequency); l3.start();
    const l4 = ctx.createOscillator(), l4g = ctx.createGain(); l4.frequency.value = .11; l4g.gain.value = .03; l4.connect(l4g).connect(ng.gain); l4.start();
    ns.connect(bp).connect(ng).connect(musicBus); ns.start();
  }
  function bell() {
    if (!ctx || !musicOn) return;
    const notes = [220, 261.63, 293.66, 329.63, 392, 440, 523.25];
    const f = notes[Math.floor(Math.random() * notes.length)], t = ctx.currentTime;
    [1, 2.01].forEach((m, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = f * m;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(i ? .012 : .035, t + .04); g.gain.exponentialRampToValueAtTime(.0001, t + 4.5);
      o.connect(g).connect(musicBus); o.start(t); o.stop(t + 4.6);
    });
  }
  function scheduleBells() { clearInterval(bellTimer); bellTimer = setInterval(bell, 7000 + Math.random() * 3000); setTimeout(bell, 1200); }
  function applyMusic() {
    if (!ctx) return;
    ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(musicOn ? .55 : 0, ctx.currentTime, musicOn ? 1.2 : .4);
    if (musicOn) scheduleBells(); else clearInterval(bellTimer);
  }
  function sfx(type) {
    if (!sfxOn || !ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime;
    const burst = (dur, f0, f1, vol, kind = 'highpass', q = 1) => {
      const s = ctx.createBufferSource(); s.buffer = noiseBuffer(dur);
      const fl = ctx.createBiquadFilter(); fl.type = kind; fl.Q.value = q; fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
      const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      s.connect(fl).connect(g).connect(ctx.destination); s.start(t);
    };
    const tone = (type_, f0, f1, dur, vol) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type_; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + .02);
    };
    switch (type) {
      case 'hover': burst(.16, 2400, 900, .035, 'bandpass', 1.4); break;
      case 'click': tone('sawtooth', 200, 40, .2, .09); burst(.12, 3000, 800, .05); break;
      case 'slash': burst(.4, 700, 6000, .09); break;
      case 'open': tone('sine', 120, 40, .5, .16); burst(.3, 1200, 5000, .05, 'bandpass', 1); break;
      case 'transition': tone('sine', 70, 28, 1.1, .2); burst(.8, 300, 5200, .08); break;
      case 'enter': tone('sine', 62, 24, 2.2, .3); tone('sawtooth', 110, 30, 1.6, .06); burst(1.4, 200, 7000, .1); break;
    }
  }
  const hoverSfx = () => { const n = performance.now(); if (n - lastHover > 140) { lastHover = n; sfx('hover'); } };

  function syncDock() {
    $('#musicBtn').setAttribute('aria-pressed', String(musicOn)); $('#musicState').textContent = musicOn ? 'ON' : 'OFF';
    $('#sfxBtn').setAttribute('aria-pressed', String(sfxOn)); $('#sfxState').textContent = sfxOn ? 'ON' : 'OFF';
  }
  $('#musicBtn').addEventListener('click', () => {
    initAudio(); musicOn = !musicOn; store.set('tg-music', musicOn ? '1' : '0'); applyMusic(); syncDock(); sfx('click');
  });
  $('#sfxBtn').addEventListener('click', () => {
    initAudio(); sfxOn = !sfxOn; store.set('tg-sfx', sfxOn ? '1' : '0'); syncDock(); sfx('click');
  });

  /* ==========================================================
     PARTÍCULAS (cinzas e brasas)
     ========================================================== */
  const cv = $('#particles'), c2 = cv.getContext('2d');
  let W = 0, H = 0, DPR = 1, parts = [], mouse = { x: -999, y: -999 };
  function mk(initial) {
    const ember = Math.random() < .35;
    return { x: rand(0, W), y: initial ? rand(0, H) : (ember ? H + 10 : -10), r: ember ? rand(.8, 2.4) : rand(.5, 1.7), vx: rand(-.15, .15),
      vy: ember ? -rand(.15, .6) : rand(.08, .35), a: rand(.2, .8), ember, ph: rand(0, 6.28) };
  }
  function resizeCanvas() {
    DPR = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR; c2.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.min(reduce ? 30 : 120, Math.floor(W * H / 15000));
    parts = Array.from({ length: n }, () => mk(true));
  }
  function frame() {
    if (!document.hidden) {
      c2.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.ph += .02; p.x += p.vx + Math.sin(p.ph) * .25; p.y += p.vy;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 110) { p.x += dx / d * 1.6; p.y += dy / d * 1.6; }
        if (p.y < -12 || p.y > H + 12 || p.x < -12 || p.x > W + 12) Object.assign(p, mk(false));
        if (p.ember) {
          const g = c2.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
          g.addColorStop(0, `rgba(255,60,80,${p.a})`); g.addColorStop(1, 'rgba(179,0,15,0)');
          c2.fillStyle = g; c2.beginPath(); c2.arc(p.x, p.y, p.r * 5, 0, 6.283); c2.fill();
        } else {
          c2.fillStyle = `rgba(200,200,210,${p.a * .45})`; c2.beginPath(); c2.arc(p.x, p.y, p.r, 0, 6.283); c2.fill();
        }
      }
    }
    requestAnimationFrame(frame);
  }
  resizeCanvas(); addEventListener('resize', resizeCanvas); requestAnimationFrame(frame);

  /* ==========================================================
     OLHOS AO FUNDO + RASTREIO DO MOUSE
     ========================================================== */
  let eyesActive = false;
  function spawnEye() {
    const box = $('#bgEyes');
    if (!eyesActive || document.hidden || box.children.length > 3 || reduce) return;
    const el = document.createElement('div'); el.className = 'bg-eye'; el.innerHTML = EYE;
    const size = rand(70, 170);
    el.style.cssText = `width:${size}px;left:${rand(2, 90)}%;top:${rand(8, 88)}%;--life:${rand(5, 9).toFixed(1)}s;transform:rotate(${rand(-15, 15)}deg)`;
    $('.eye', el).style.setProperty('--blink', rand(2.5, 4) + 's');
    box.appendChild(el); setTimeout(() => el.remove(), 9500);
  }
  setInterval(spawnEye, 3200);

  let eyeTick = false;
  function trackEyes() {
    eyeTick = false;
    $$('.eye').forEach(eye => {
      const r = eye.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
      const dx = mouse.x - (r.left + r.width / 2), dy = mouse.y - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 400), mx = dx / d * 16 * k, my = dy / d * 8 * k;
      const ig = $('.iris-g', eye); if (ig) ig.style.transform = `translate(${mx}px,${my}px)`;
    });
  }

  /* ==========================================================
     CURSOR TEMÁTICO
     ========================================================== */
  const ring = $('#cursorRing'), dot = $('#cursorDot');
  let rx = 0, ry = 0;
  if (fine) {
    document.body.classList.add('has-cursor');
    (function loop() { rx += (mouse.x - rx) * .18; ry += (mouse.y - ry) * .18; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
  }
  addEventListener('pointermove', e => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (fine) dot.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    if (!eyeTick) { eyeTick = true; requestAnimationFrame(trackEyes); }
    const t = e.target.closest && e.target.closest('a,button,.card,summary,[role="tab"]');
    document.body.classList.toggle('cursor-hover', !!t);
  }, { passive: true });
  addEventListener('pointerdown', e => {
    document.body.classList.add('cursor-down');
    const s = document.createElement('div'); s.className = 'slash'; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
    document.body.appendChild(s); setTimeout(() => s.remove(), 500);
  });
  addEventListener('pointerup', () => document.body.classList.remove('cursor-down'));
  document.addEventListener('mouseover', e => {
    const t = e.target.closest && e.target.closest('a,button,.card,summary,[role="tab"],.chip');
    if (t && !t.contains(e.relatedTarget)) hoverSfx();
  });
  document.addEventListener('click', e => { if (e.target.closest('a,button,summary')) sfx('click'); });

  /* ==========================================================
     IMAGENS OPCIONAIS (somente se o arquivo existir — sem links quebrados)
     ========================================================== */
  const tryImage = src => new Promise(res => { const i = new Image(); i.onload = () => res(src); i.onerror = () => res(null); i.src = src; });
  async function firstImage(base) {
    for (const ext of ['jpg', 'jpeg', 'png', 'webp']) { const ok = await tryImage(`${base}.${ext}`); if (ok) return ok; }
    return null;
  }

  /* ==========================================================
     RENDERIZAÇÃO
     ========================================================== */
  // --- Abas de kagune (início)
  function renderKagunes() {
    const tabs = $('#kaguneTabs'), panel = $('#kagunePanel');
    const keys = Object.keys(KAGUNES);
    tabs.innerHTML = keys.map((k, i) => `<button class="tab" role="tab" type="button" data-k="${k}" aria-selected="${i === 0}"><span class="tab-k">${KAGUNES[k].jp.slice(0, 1)}</span> ${KAGUNES[k].nome}</button>`).join('');
    const show = k => {
      const d = KAGUNES[k];
      $$('.tab', tabs).forEach(t => t.setAttribute('aria-selected', String(t.dataset.k === k)));
      panel.style.setProperty('--glow', d.cor + 'aa');
      panel.innerHTML = `<div class="k-art">${emblem(k, d.cor)}</div>
        <div class="k-text"><span class="jp">${d.jp}</span><h3>${d.nome}</h3><p>${d.desc}</p>
        <div class="stats">${Object.entries(d.stats).map(([n, v]) => `<div class="stat"><span>${n}</span><div class="bar"><i data-w="${v}"></i></div></div>`).join('')}</div></div>`;
      requestAnimationFrame(() => requestAnimationFrame(() => $$('.bar i', panel).forEach(b => b.style.width = b.dataset.w + '%')));
    };
    tabs.addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) show(t.dataset.k); });
    show(keys[0]);
  }

  // --- Cards de personagens
  function renderCards() {
    const grid = $('#grid');
    grid.innerHTML = PERSONAGENS.map((p, i) => `
      <article class="card" tabindex="0" role="button" aria-label="Abrir ficha de ${p.nome}" data-id="${p.id}" data-tags="${p.tags.join(' ')}" style="--c:${p.cor};--d:${i * 70}ms">
        <div class="card-art" data-art="${p.id}">
          <span class="card-kanji">${p.kanji}</span>
          <div class="card-emblem">${emblem(p.kagune.tipo === 'humano' ? (p.deco === 'humano' ? 'humano' : p.deco) : p.kagune.tipo, p.cor, p.deco)}</div>
          <div class="card-eye" data-eye></div>
        </div>
        <div class="card-body"><span class="badge">${p.kagune.nome.split(' (')[0]}</span><h3>${p.nome}</h3><p>${p.titulo}</p></div>
        <span class="card-cta">Ver ficha →</span>
      </article>`).join('');
    mountEyes(grid);
    grid.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openModal(c.dataset.id); });
    grid.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('card')) { e.preventDefault(); openModal(e.target.dataset.id); } });
    if (fine && !reduce) {
      grid.addEventListener('pointermove', e => {
        const c = e.target.closest('.card'); if (!c) return; const r = c.getBoundingClientRect();
        c.style.setProperty('--ry', (((e.clientX - r.left) / r.width) - .5) * 10 + 'deg');
        c.style.setProperty('--rx', (((e.clientY - r.top) / r.height) - .5) * -10 + 'deg');
      });
      grid.addEventListener('pointerout', e => { const c = e.target.closest('.card'); if (c) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); } });
    }
    // Filtros
    $('#chips').addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      $$('.chip').forEach(x => x.classList.toggle('active', x === b));
      $$('.card', grid).forEach(c => c.classList.toggle('hide', b.dataset.filter !== 'all' && !c.dataset.tags.split(' ').includes(b.dataset.filter)));
    });
    // Imagens opcionais (arquivos autorizados que você mesmo adicionar na pasta /personagens)
    PERSONAGENS.forEach(async p => {
      const src = await firstImage(`personagens/${p.id}`); if (!src) return;
      p.foto = src; const art = $(`.card-art[data-art="${p.id}"]`); art.style.backgroundImage = `url("${src}")`; art.classList.add('has-photo');
    });
  }

  // --- Modal
  let currentIdx = 0, lastFocus = null;
  function fillModal(i) {
    currentIdx = (i + PERSONAGENS.length) % PERSONAGENS.length;
    const p = PERSONAGENS[currentIdx], panel = $('.modal-panel');
    panel.style.setProperty('--c', p.cor);
    const art = $('#mArt');
    art.classList.toggle('has-photo', !!p.foto); art.style.backgroundImage = p.foto ? `url("${p.foto}")` : '';
    const k = p.kagune.tipo === 'humano' ? (p.deco === 'humano' ? 'humano' : p.deco) : p.kagune.tipo;
    art.innerHTML = `<span class="m-kanji">${p.kanji}</span><div class="m-emblem">${emblem(k, p.cor, p.deco)}</div>`;
    $('#mKanji').textContent = p.kanji;
    $('#mNome').textContent = p.nome; $('#mTitulo').textContent = p.titulo;
    $('#mHistoria').textContent = p.historia; $('#mPers').textContent = p.personalidade;
    $('#mHab').innerHTML = p.habilidades.map(h => `<li>${h}</li>`).join('');
    $('#mKag').textContent = p.kagune.nome; $('#mKagTxt').textContent = p.kagune.texto;
    $('#mCur').innerHTML = p.curiosidades.map(h => `<li>${h}</li>`).join('');
    $('#mInfo').scrollTop = 0;
  }
  function openModal(id) {
    lastFocus = document.activeElement;
    fillModal(PERSONAGENS.findIndex(p => p.id === id));
    $('#modal').hidden = false; document.body.classList.add('locked'); sfx('open');
    $('.modal-close').focus();
  }
  function closeModal() { $('#modal').hidden = true; document.body.classList.remove('locked'); if (lastFocus) lastFocus.focus(); sfx('slash'); }
  $('#modal').addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
  $('#mPrev').addEventListener('click', () => { fillModal(currentIdx - 1); sfx('slash'); });
  $('#mNext').addEventListener('click', () => { fillModal(currentIdx + 1); sfx('slash'); });
  addEventListener('keydown', e => {
    if ($('#modal').hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') { fillModal(currentIdx - 1); sfx('slash'); }
    if (e.key === 'ArrowRight') { fillModal(currentIdx + 1); sfx('slash'); }
  });

  // --- Linha do tempo
  function renderTimeline() {
    $('#timeline').innerHTML = TEMPORADAS.map((t, i) => `
      <div class="t-item"><span class="t-node"></span>
        <div class="t-card">
          <div class="t-meta">${String(i + 1).padStart(2, '0')} · ${t.ano} · ${t.eps}</div>
          <h3>${t.titulo}</h3><span class="jp">${t.jp}</span>
          <p>${t.resumo}</p>
          <details><summary>Ver destaques</summary><ul class="more">${t.pontos.map(x => `<li>${x}</li>`).join('')}</ul></details>
        </div>
      </div>`).join('');
  }

  // --- Organizações
  function renderOrgs() {
    const tabs = $('#orgTabs'), panel = $('#orgPanel');
    tabs.innerHTML = ORGS.map((o, i) => `<button class="tab" role="tab" type="button" data-o="${o.id}" aria-selected="${i === 0}"><span class="tab-k">${o.kanji}</span>${o.nome}</button>`).join('');
    const show = id => {
      const o = ORGS.find(x => x.id === id);
      $$('.tab', tabs).forEach(t => t.setAttribute('aria-selected', String(t.dataset.o === id)));
      panel.style.setProperty('--glow', o.cor + 'aa');
      panel.innerHTML = `<div class="k-art">${emblem(o.glyph, o.cor)}</div>
        <div class="k-text"><span class="jp">${o.jp}</span><h3>${o.nome}</h3><p>${o.resumo}</p>
          <div class="o-list">
            <div class="o-box"><h4>Liderança</h4><p>${o.lider}</p></div>
            <div class="o-box"><h4>Objetivo</h4><p>${o.obj}</p></div>
            <div class="o-box"><h4>Métodos</h4><p>${o.metodos}</p></div>
            <div class="o-box"><h4>Membros notáveis</h4><p>${o.membros}</p></div>
          </div>
          <p class="o-quote">${o.frase}</p></div>`;
    };
    tabs.addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) show(t.dataset.o); });
    show(ORGS[0].id);
  }

  /* ==========================================================
     NAVEGAÇÃO ENTRE "PÁGINAS" + TRANSIÇÃO
     ========================================================== */
  const curtain = $('#curtain'), nav = $('#nav'), navLinks = $('#navLinks'), navToggle = $('#navToggle');
  const PAGES = ['inicio', 'personagens', 'historia', 'organizacoes'];
  let current = null, busy = false, entered = false, io = null;

  function observeReveals() {
    if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    $$('.page.active .reveal, .page.active .t-item').forEach(el => { el.classList.remove('in'); io.observe(el); });
  }
  function show(name) {
    $$('.page').forEach(p => p.classList.toggle('active', p.dataset.page === name));
    $$('.nav-links a').forEach(a => a.classList.toggle('active', a.dataset.go === name));
    $$('.nav-links a').forEach(a => a.toggleAttribute('aria-current', a.dataset.go === name));
    current = name; scrollTo(0, 0); closeMenu(); observeReveals();
    document.title = ({ inicio: 'Tokyo Ghoul — O Mundo dos Ghouls', personagens: 'Personagens · Tokyo Ghoul', historia: 'História · Tokyo Ghoul', organizacoes: 'Organizações · Tokyo Ghoul' })[name];
  }
  async function go(name) {
    if (!entered || busy || name === current || !PAGES.includes(name)) return;
    busy = true; curtain.classList.add('run'); sfx('transition');
    await wait(30); curtain.classList.add('cover'); await wait(750);
    show(name); await wait(250);
    curtain.classList.remove('cover'); await wait(800);
    curtain.classList.remove('run'); busy = false;
  }
  const hashName = () => { const h = location.hash.replace('#', ''); return PAGES.includes(h) ? h : 'inicio'; };
  function navigate(name) {
    if (location.hash.replace('#', '') === name) go(name); else location.hash = name;
  }
  addEventListener('hashchange', () => go(hashName()));
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-go]'); if (!t) return;
    e.preventDefault(); navigate(t.dataset.go);
  });
  function openMenu() { navLinks.classList.add('open'); navToggle.setAttribute('aria-expanded', 'true'); }
  function closeMenu() { navLinks.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); }
  navToggle.addEventListener('click', () => navLinks.classList.contains('open') ? closeMenu() : openMenu());
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 30), { passive: true });

  /* ==========================================================
     ENTRADA NO SITE
     ========================================================== */
  $('#enterBtn').addEventListener('click', async () => {
    if (entered) return; entered = true; busy = true;
    initAudio(); applyMusic(); syncDock(); sfx('enter');
    curtain.classList.add('run'); await wait(30); curtain.classList.add('cover'); await wait(900);
    $('#intro').classList.add('gone'); $('#app').hidden = false; $('#dock').hidden = false;
    document.body.classList.remove('locked');
    show(hashName()); eyesActive = true;
    await wait(300); curtain.classList.remove('cover'); await wait(850); curtain.classList.remove('run'); busy = false;
    setTimeout(() => { $('#intro').style.display = 'none'; }, 1000);
  });

  /* ==========================================================
     INICIALIZAÇÃO
     ========================================================== */
  document.body.classList.add('locked');
  mountEyes(); renderKagunes(); renderCards(); renderTimeline(); renderOrgs(); syncDock();

  // Imagens de destaque opcionais (coloque arquivos autorizados na pasta do site)
  firstImage('destaque').then(src => {
    if (!src) return;
    [['#introPhoto', 'on'], ['#heroPhoto', 'on']].forEach(([sel, cls]) => { const el = $(sel); el.style.backgroundImage = `url("${src}")`; el.classList.add(cls); });
  });
})();
