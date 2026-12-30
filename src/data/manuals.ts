import type { BookSource, Manual } from '../types'

export const USBORNE_URL = 'https://usborne.com/us/books/computer-and-coding-books'

// Page numbers in originals.ts refer to the reference copies. Only map a page
// to the public viewer when it contains the same edition and listing.
export function viewerPage(source: BookSource, page: number) {
  return source.kind === 'edition' ? page + source.viewerOffset : undefined
}

export function bookUrl(source: BookSource, page?: number) {
  const target = page === undefined ? undefined : viewerPage(source, page)
  return target ? source.url + '#page=' + target : source.url
}

// Public Usborne viewer links catalogued by The Online Books Page (see README).
export const MANUALS: Manual[] = [
  {
    id: 'adventure-1983',
    source: {
      kind: 'edition',
      title: 'Write Your Own Adventure Programs',
      viewerOffset: -1,
      url: 'https://drive.google.com/file/d/0Bxv0SsvibDMTYkFJbUswOHFQclE/view?usp=sharing&resourcekey=0-ffScR4l9gOJrDiFw5Kb5fg',
    },
    year: 1983,
    accent: 'amber',
    publisher: 'Usborne Publishing',
    authors: ['Jenny Tyler', 'Les Howarth'],
    i18n: {
      'pt-BR': {
        title: 'HAUNTED HOUSE',
        subtitle: 'Write Your Own Adventure Programs · 1983',
        blurb:
          'O manual ensina a criar uma aventura em texto. Na adaptação jogável, explore as 26 salas da mansão e leve três tesouros à saída dos fundos.',
      },
      en: {
        title: 'HAUNTED HOUSE',
        subtitle: 'Write Your Own Adventure Programs · 1983',
        blurb:
          'The manual teaches you to build a text adventure. In this adaptation, explore 26 rooms and bring three treasures to the back exit.',
      },
    },
  },
  {
    id: 'space-1982',
    source: {
      kind: 'edition',
      title: 'Computer Space Games',
      viewerOffset: -1,
      url: 'https://drive.google.com/file/d/0Bxv0SsvibDMTNlMwTi1PTlVxc2M/view?usp=sharing&resourcekey=0-kaU6eyAmIVhT3_H8RkHfHA',
    },
    year: 1982,
    accent: 'green',
    publisher: 'Usborne Publishing',
    authors: ['Daniel Isaaman', 'Jenny Tyler'],
    i18n: {
      'pt-BR': {
        title: 'COMPUTER SPACE GAMES',
        subtitle: '13 jogos de ficção científica · 1982',
        blurb:
          'Treze jogos de ficção científica. Lance um satélite, atravesse um cinturão de asteroides, resgate astronautas e controle o motor durante um pouso lunar.',
      },
      en: {
        title: 'COMPUTER SPACE GAMES',
        subtitle: '13 sci-fi games · 1982',
        blurb:
          'Thirteen science-fiction games. Launch a satellite, navigate an asteroid belt, rescue astronauts and control the engine during a lunar landing.',
      },
    },
  },
  {
    id: 'fantasy-1983',
    source: {
      kind: 'edition',
      title: 'Write Your Own Fantasy Games',
      viewerOffset: -1,
      url: 'https://drive.google.com/file/d/0Bxv0SsvibDMTel93SThEYkJkZHc/view?usp=sharing&resourcekey=0-tcNIi_KcG38dlq7ttLdtaQ',
    },
    year: 1983,
    accent: 'magenta',
    publisher: 'Usborne Publishing',
    authors: ['Les Howarth', 'Cheryl Evans'],
    i18n: {
      'pt-BR': {
        title: 'DUNGEON OF DOOM',
        subtitle: 'Fantasy Games · 1983',
        blurb:
          'Crie um herói, compre equipamento e desça à masmorra do feiticeiro Klimm em busca do Ídolo Mágico. Os encontros e os tesouros variam a cada exploração.',
      },
      en: {
        title: 'DUNGEON OF DOOM',
        subtitle: 'Fantasy Games · 1983',
        blurb:
          'Create a hero, buy equipment and descend into the dungeon of the sorcerer Klimm in search of the Magic Idol. Encounters and treasures change as you explore.',
      },
    },
  },
  {
    id: 'battle-1982',
    source: {
      kind: 'edition',
      title: 'Computer Battle Games',
      viewerOffset: -1,
      url: 'https://drive.google.com/file/d/0Bxv0SsvibDMTVUExUjFhTURCSU0/view?usp=sharing&resourcekey=0-v2liG0G60g8b7DXjJtDBXg',
    },
    year: 1982,
    accent: 'red',
    publisher: 'Usborne Publishing',
    authors: ['Daniel Isaaman', 'Jenny Tyler'],
    i18n: {
      'pt-BR': {
        title: 'COMPUTER BATTLE GAMES',
        subtitle: '13 jogos de batalha · 1982',
        blurb:
          'Os desafios alternam reflexo, memória e estratégia. Desarme um míssil, memorize uma mensagem, pilote um avião, desvie de um iceberg e construa um muro antes do ataque.',
      },
      en: {
        title: 'COMPUTER BATTLE GAMES',
        subtitle: '13 battle games · 1982',
        blurb:
          'These challenges combine reflexes, memory and strategy. Defuse a missile, memorize a message, pilot a plane, dodge an iceberg and build a wall before the attack.',
      },
    },
  },
  {
    id: 'weird-1984',
    source: {
      kind: 'edition',
      title: 'Weird Computer Games',
      viewerOffset: 0,
      url: 'https://drive.google.com/file/d/0Bxv0SsvibDMTb2VxczM3WGNBLUE/view?usp=sharing&resourcekey=0-j1yS0V3ZGPVB-DbKtMQw8Q',
    },
    year: 1984,
    accent: 'cyan',
    publisher: 'Usborne Publishing',
    authors: ['Jenny Tyler', 'Chris Oxlade'],
    i18n: {
      'pt-BR': {
        title: 'WEIRD COMPUTER GAMES',
        subtitle: '6 jogos bizarros · 1984',
        blurb:
          'Suba uma torre antes da meia-noite, lance caveiras em uma pirâmide, use a matemática para enfrentar monstros ou procure os ingredientes de uma poção.',
      },
      en: {
        title: 'WEIRD COMPUTER GAMES',
        subtitle: '6 weird games · 1984',
        blurb:
          'Climb a tower before midnight, drop skulls into a pyramid, use arithmetic to wrestle monsters or gather ingredients for a potion.',
      },
    },
  },
  {
    id: 'horror-pt',
    source: {
      kind: 'original',
      title: 'Programas de Jogos de Horror',
      originalTitle: 'Creepy Computer Games',
      url: 'https://drive.google.com/file/d/0Bxv0SsvibDMTRUl3SFRONGN0MFk/view?usp=sharing&resourcekey=0-kcOvkkPmrMYcDp7xGzxcdg',
    },
    year: 1983,
    accent: 'magenta',
    publisher: 'Editora Lutécia (Brasil)',
    authors: ['Jenny Tyler', 'Chris Oxlade'],
    i18n: {
      'pt-BR': {
        title: 'PROGRAMAS DE JOGOS DE HORROR',
        subtitle: 'Creepy Computer Games · 1983',
        blurb:
          'Oito jogos da edição brasileira de horror. Repita os números de Pesadelo, aspire fantasmas, fuja dos esqueletos no cemitério e descubra quem respondeu à sessão espírita.',
      },
      en: {
        title: 'CREEPY COMPUTER GAMES',
        subtitle: 'Horror game programs · 1983',
        blurb:
          'Eight games from the Brazilian horror collection. Echo numbers in Nightmare, catch ghosts with a vacuum, escape skeletons in the cemetery and identify the spirit at a séance.',
      },
    },
  },
  {
    id: 'msx-pt',
    source: {
      kind: 'catalog',
      title: 'Livro de Jogos em MSX',
      originalTitle: 'The MSX Games Book',
      url: 'https://www.computinghistory.org.uk/det/15259/The-MSX-Games-Book/',
    },
    year: 1985,
    accent: 'blue',
    publisher: 'Editora Lutécia (Brasil)',
    authors: ['Jim Gregory'],
    i18n: {
      'pt-BR': {
        title: 'LIVRO DE JOGOS EM MSX',
        subtitle: 'The MSX Games Book · 1985',
        blurb:
          'A edição brasileira do MSX Games Book reúne aventuras, jogos de lógica e tabuleiros. Investigue o Marie Celeste, descubra o culpado em Eu Acuso ou dispute uma partida de damas, xadrez ou Gustavus.',
      },
      en: {
        title: 'THE MSX GAMES BOOK',
        subtitle: 'The MSX Games Book · 1985',
        blurb:
          'The Brazilian edition of the MSX Games Book brings together adventures, logic puzzles and board games. Investigate the Marie Celeste, find the culprit in I Accuse or play checkers, chess or Gustavus.',
      },
    },
  },
  {
    id: 'spy-pt',
    source: {
      kind: 'original',
      title: 'Programas de Jogos de Espionagem',
      originalTitle: 'Computer Spy Games',
      url: 'https://drive.google.com/file/d/0Bxv0SsvibDMTdGY0VEQzSGZnelU/view?usp=sharing&resourcekey=0-twRy7ZBMfpwWVPpIrYm3rA',
    },
    year: 1984,
    accent: 'cyan',
    publisher: 'Editora Lutécia (Brasil)',
    authors: ['Jenny Tyler', 'Chris Oxlade'],
    i18n: {
      'pt-BR': {
        title: 'PROGRAMAS DE JOGOS DE ESPIONAGEM',
        subtitle: 'Computer Spy Games · 1984',
        blurb:
          'Sete desafios de espionagem da edição brasileira. Memorize números e movimentos, atravesse um terreno vigiado, troque mensagens e reconheça letras em código Morse.',
      },
      en: {
        title: 'COMPUTER SPY GAMES',
        subtitle: 'Computer Spy Games · 1984',
        blurb:
          'Seven spy challenges from the Brazilian edition. Memorize numbers and movements, cross guarded ground, exchange messages and recognize Morse code letters.',
      },
    },
  },
  {
    id: 'apple-logo',
    year: 1985,
    accent: 'amber',
    publisher: 'Apple Computer · Logo Computer Systems Inc.',
    authors: ['Seymour Papert', 'Cynthia Solomon', 'Brian Harvey'],
    i18n: {
      'pt-BR': {
        title: 'APPLE LOGO',
        subtitle: 'Apple Logo II / LogoWriter · 1985',
        blurb:
          'Desenhe com a tartaruga usando comandos da linguagem Logo. Experimente os exemplos de quadrado, estrela, espiral, flor e árvore, ou escreva seus próprios procedimentos com variáveis e repetições.',
      },
      en: {
        title: 'APPLE LOGO',
        subtitle: 'Apple Logo II / LogoWriter · 1985',
        blurb:
          'Draw with the turtle using Logo commands. Try the square, star, spiral, flower and tree examples, or write your own procedures with variables and loops.',
      },
    },
  },
]
