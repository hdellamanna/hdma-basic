import type { GameManifest } from '../types'

/**
 * 58 games adapted from eight Usborne / Editora Lutícia manuals
 * + Apple Logo (turtle graphics interpreter).
 * Each game ships a bilingual title, description, objective and instructions.
 * The actual game logic lives in src/games/<Id>.vue
 */
export const GAMES: GameManifest[] = [
  // =================== ADVENTURE 1983 ===================
  {
    id: 'haunted-house',
    manualId: 'adventure-1983',
    year: 1983,
    difficulty: 3,
    genre: 'adventure',
    controls: 'typing',
    avgDurationSec: 600,
    isTextHeavy: true,
    i18n: {
      'pt-BR': {
        title: 'Haunted House',
        shortDesc: 'Explore 26 salas de uma mansão mal-assombrada em uma aventura de texto.',
        objective: 'Encontre a bolsa, as moedas e o anel. Leve os três tesouros até a porta dos fundos.',
        instructions:
          'Digite comandos com até duas palavras. Comandos: IR [direção], PEGAR [objeto], LARGAR, EXAMINAR, INVENTÁRIO, PONTOS, AJUDA, SAIR. Direções: NORTE, SUL, LESTE, OESTE, CIMA, BAIXO (ou N, S, L, O, C, B).',
        controlsHint: 'Digite um comando e pressione Enter.',
      },
      en: {
        title: 'Haunted House',
        shortDesc: 'Explore 26 rooms in a haunted mansion through text commands.',
        objective: 'Find the bag, coins and ring. Carry all three treasures to the back door.',
        instructions:
          'Type up to two-word commands. Verbs: GO [dir], GET, DROP, EXAMINE, INVENTORY, SCORE, HELP, QUIT. Directions: NORTH, SOUTH, EAST, WEST, UP, DOWN (or N, S, E, W, U, D).',
        controlsHint: 'Type a command and press Enter.',
      },
    },
  },

  // =================== SPACE 1982 (13) ===================
  {
    id: 'starship-takeoff',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 1,
    genre: 'simulation',
    controls: 'typing',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Starship Takeoff',
        shortDesc: 'Faça a nave decolar antes que os alienígenas capturem a tripulação.',
        objective: 'Acertar a força de decolagem (G × W) em até 10 tentativas.',
        instructions:
          'Use a gravidade informada e ajuste sua estimativa de força conforme os avisos de potência insuficiente ou excessiva.',
        controlsHint: 'Digite o número e pressione Enter.',
      },
      en: {
        title: 'Starship Takeoff',
        shortDesc: 'Launch the ship before the aliens capture the crew.',
        objective: 'Guess the takeoff thrust (G × W) within 10 tries.',
        instructions:
          'Use the gravity reading and adjust your thrust estimate after each low or high reading.',
        controlsHint: 'Type the number and press Enter.',
      },
    },
  },
  {
    id: 'intergalactic-games',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 3,
    genre: 'simulation',
    controls: 'typing',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Jogos Intergalácticos',
        shortDesc: 'Você é o engenheiro-chefe da NCTV. Coloque o satélite na órbita certa.',
        objective: 'Acertar o ângulo (±2°) e a velocidade (±100) em 8 tentativas.',
        instructions:
          'Informe o ângulo de 0 a 90° e a velocidade de 0 a 40.000. A diferença exibida após o lançamento ajuda a corrigir a próxima tentativa.',
      },
      en: {
        title: 'Intergalactic Games',
        shortDesc: 'You\'re the lead engineer at NCTV. Put the satellite in the right orbit.',
        objective: 'Match the angle (±2°) and speed (±100) within 8 tries.',
        instructions:
          'Enter an angle from 0 to 90° and a speed from 0 to 40,000. Use the errors shown after each launch to adjust your next attempt.',
      },
    },
  },
  {
    id: 'evil-alien',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 3,
    genre: 'strategy',
    controls: 'typing',
    avgDurationSec: 180,
    i18n: {
      'pt-BR': {
        title: 'Elron, o Alien Mal',
        shortDesc: 'Localize a nave invisível de Elron em uma grade tridimensional antes de gastar suas quatro bombas.',
        objective: 'Acertar X, Y e D antes das 4 bombas acabarem.',
        instructions:
          'Cada turno informe 3 coordenadas (X, Y, D) entre 0–9. O computador indica se Elron está ao norte/sul/leste/oeste, longe demais ou perto demais.',
      },
      en: {
        title: 'Evil Alien Elron',
        shortDesc: 'Locate Elron’s invisible ship on a three-dimensional grid before you use all four bombs.',
        objective: 'Match X, Y and D before your 4 bombs run out.',
        instructions:
          'Each turn enter 3 coordinates (X, Y, D) between 0–9. The computer tells you if Elron is north/south/east/west, too far or not far enough.',
      },
    },
  },
  {
    id: 'beat-the-bug-eyes',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 2,
    genre: 'action',
    controls: 'click',
    avgDurationSec: 60,
    i18n: {
      'pt-BR': {
        title: 'Mate os Bug Eyes',
        shortDesc: 'Olhos surgem por instantes em quatro cantos da tela.',
        objective: 'Marque o máximo de pontos em dez rodadas. Acertos rápidos valem mais.',
        instructions:
          'Toque no quadrante onde os olhos aparecem ou pressione a tecla correspondente, de 1 a 4, antes que eles sumam.',
      },
      en: {
        title: 'Beat the Bug Eyes',
        shortDesc: 'Pairs of eyes briefly appear in the four corners of the screen.',
        objective: 'Score as many points as possible in ten rounds. Faster hits earn more points.',
        instructions:
          'Tap the quadrant where the eyes appear or press its number, 1 to 4, before they disappear.',
      },
    },
  },
  {
    id: 'moonlander',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 3,
    genre: 'simulation',
    controls: 'click',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Moonlander',
        shortDesc: 'Controle o combustível e a potência do motor para pousar na Lua.',
        objective: 'Tocar o solo a no máximo 5 m/s.',
        instructions:
          'Inicie a descida e acompanhe a altitude, a velocidade e o combustível. Use os níveis de empuxo 1, 2 e 3 para frear. Use OFF para desligar o motor.',
      },
      en: {
        title: 'Moonlander',
        shortDesc: 'Manage fuel and thrust to land on the Moon.',
        objective: 'Touch down at no more than 5 m/s.',
        instructions:
          'Start the descent and watch your altitude, speed and fuel. Select thrust levels 1, 2 or 3 to slow down. Select OFF to cut the engine.',
      },
    },
  },
  {
    id: 'monsters-of-galacticon',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 3,
    genre: 'arcade',
    controls: 'arrows',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Monstros de Galacticon',
        shortDesc: 'Ataque os monstros antes que te destruam.',
        objective: 'Sobreviver a 3 ondas de monstros.',
        instructions:
          'Use as setas para a esquerda e a direita para mover a nave. Pressione Espaço para disparar. Os controles na tela fazem as mesmas ações.',
      },
      en: {
        title: 'Monsters of Galacticon',
        shortDesc: 'Attack the monsters before they destroy you.',
        objective: 'Survive 3 waves of monsters.',
        instructions:
          'Move the ship with the left and right arrows and fire with Space. You can also use the on-screen controls.',
      },
    },
  },
  {
    id: 'alien-snipers',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 4,
    genre: 'action',
    controls: 'click',
    avgDurationSec: 60,
    i18n: {
      'pt-BR': {
        title: 'Snipers Alienígenas',
        shortDesc: 'Os alvos desaparecem rapidamente. Mire antes que eles sumam.',
        objective: 'Acertar 15 alvos em 60 segundos.',
        instructions:
          'Clique ou toque nos alvos assim que aparecerem. Cada acerto vale dez pontos.',
      },
      en: {
        title: 'Alien Snipers',
        shortDesc: 'Targets disappear quickly. Take aim before they vanish.',
        objective: 'Hit 15 targets in 60 seconds.',
        instructions:
          'Click or tap targets as they appear. Each hit earns ten points.',
      },
    },
  },
  {
    id: 'asteroid-belt',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 3,
    genre: 'arcade',
    controls: 'arrows',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Cinturão de Asteroides',
        shortDesc: 'Abra caminho entre asteroides que cruzam a tela.',
        objective: 'Sobreviver 60 segundos no cinturão.',
        instructions:
          'Mova a nave para os lados com as setas ou os botões. Cada asteroide que passar rende pontos. Uma colisão custa uma vida.',
      },
      en: {
        title: 'Asteroid Belt',
        shortDesc: 'Steer through a stream of falling asteroids.',
        objective: 'Survive 60 seconds in the belt.',
        instructions:
          'Steer left and right with the arrows or buttons. Each asteroid you dodge earns points. A collision costs one life.',
      },
    },
  },
  {
    id: 'trip-into-the-future',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 2,
    genre: 'puzzle',
    controls: 'typing',
    avgDurationSec: 60,
    i18n: {
      'pt-BR': {
        title: 'Viagem ao Futuro',
        shortDesc: 'Resolva enigmas lógicos para avançar no tempo.',
        objective: 'Chegar ao ano 3000 resolvendo 5 enigmas.',
        instructions:
          'Cada enigma tem uma resposta em uma palavra. Digite a resposta e pressione ENTER.',
      },
      en: {
        title: 'Trip into the Future',
        shortDesc: 'Solve logic puzzles to advance through time.',
        objective: 'Reach the year 3000 by solving 5 puzzles.',
        instructions:
          'Each puzzle has a one-word answer. Type the answer and press ENTER.',
      },
    },
  },
  {
    id: 'death-valley',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 3,
    genre: 'arcade',
    controls: 'click',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Vale da Morte',
        shortDesc: 'Atravesse o deserto equilibrando água, comida e energia.',
        objective: 'Atravessar o vale em 10 rodadas.',
        instructions:
          'A cada turno, escolha andar, descansar, caçar ou procurar água. A travessia termina se qualquer recurso chegar a zero.',
      },
      en: {
        title: 'Death Valley',
        shortDesc: 'Cross the desert while balancing water, food and energy.',
        objective: 'Cross the valley in 10 rounds.',
        instructions:
          'Each turn, walk, rest, hunt or search for water. Running out of any resource ends the journey.',
      },
    },
  },
  {
    id: 'space-mines',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 3,
    genre: 'arcade',
    controls: 'arrows',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Minas Espaciais',
        shortDesc: 'Avance pelo campo minado e desarme as minas a partir de casas vizinhas.',
        objective: 'Desarme as dez minas sem pisar em uma mina ativa.',
        instructions:
          'Mova-se pelas setas ou pelos botões. Fique ao lado de uma mina, na horizontal ou na vertical, e pressione Espaço ou Desarmar.',
      },
      en: {
        title: 'Space Mines',
        shortDesc: 'Move through a minefield and defuse mines from neighboring squares.',
        objective: 'Defuse all ten mines without stepping on a live one.',
        instructions:
          'Move with the arrows or the on-screen buttons. Stand next to a mine horizontally or vertically and press Space or Defuse.',
      },
    },
  },
  {
    id: 'space-rescue',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 3,
    genre: 'arcade',
    controls: 'arrows',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Resgate Espacial',
        shortDesc: 'Encontre e resgate os astronautas perdidos.',
        objective: 'Resgate os cinco astronautas em até 30 movimentos.',
        instructions:
          'Cada astronauta aparece em coordenada aleatória. Use as setas para pilotar até ele.',
      },
      en: {
        title: 'Space Rescue',
        shortDesc: 'Find and rescue the stranded astronauts.',
        objective: 'Rescue all five astronauts within 30 moves.',
        instructions:
          'Each astronaut appears at a random coordinate. Use arrow keys to fly to them.',
      },
    },
  },
  {
    id: 'touchdown',
    manualId: 'space-1982',
    year: 1982,
    difficulty: 3,
    genre: 'simulation',
    controls: 'click',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Touchdown',
        shortDesc: 'Faça cinco pousos com condições diferentes de altitude, gravidade e vento.',
        objective: 'Complete os cinco pousos perto do alvo, com velocidade vertical de até 5.',
        instructions:
          'Cada rodada tem gravidade e vento diferentes. Gerencie velocidade vertical e horizontal.',
      },
      en: {
        title: 'Touchdown',
        shortDesc: 'Land five times under different altitude, gravity and wind conditions.',
        objective: 'Complete five landings near the target at a vertical speed of 5 or less.',
        instructions:
          'Each round has different gravity and wind. Manage vertical and horizontal speed.',
      },
    },
  },

  // =================== FANTASY 1983 (1) ===================
  {
    id: 'dungeon-of-doom',
    manualId: 'fantasy-1983',
    year: 1983,
    difficulty: 4,
    genre: 'fantasy',
    controls: 'click',
    avgDurationSec: 900,
    isTextHeavy: true,
    i18n: {
      'pt-BR': {
        title: 'Dungeon of Doom',
        shortDesc: 'Crie um personagem, equipe-se e explore a masmorra em busca do Ídolo Mágico.',
        objective: 'Recuperar o Ídolo Mágico do feiticeiro Klimm.',
        instructions:
          'Dê um nome ao herói, sorteie seus atributos e compre equipamento. Use os botões de direção para explorar. Procure tesouros nos aposentos e lute ou fuja quando encontrar um monstro.',
      },
      en: {
        title: 'Dungeon of Doom',
        shortDesc: 'Create and equip a character, then explore the dungeon in search of the Magic Idol.',
        objective: 'Recover the Magic Idol from the sorcerer Klimm.',
        instructions:
          'Name your hero, roll attributes and buy equipment. Use the direction buttons to explore. Search rooms for treasure and fight or flee when you meet a monster.',
      },
    },
  },

  // =================== BATTLE 1982 (13) ===================
  {
    id: 'robot-missile',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 2,
    genre: 'puzzle',
    controls: 'typing',
    avgDurationSec: 60,
    i18n: {
      'pt-BR': {
        title: 'Míssil Robô',
        shortDesc: 'Encontre a letra-código que desativa o míssil antes que ele exploda a Terra.',
        objective: 'Adivinhar a letra em 4 tentativas.',
        instructions:
          'O computador diz se a letra é anterior ou posterior no alfabeto. Use o feedback para estreitar o intervalo.',
      },
      en: {
        title: 'Robot Missile',
        shortDesc: 'Find the code letter that defuses the missile before it blows up Earth HQ.',
        objective: 'Guess the letter in 4 tries.',
        instructions:
          'The computer tells you if the letter is earlier or later in the alphabet. Use the feedback to narrow the range.',
      },
    },
  },
  {
    id: 'the-vital-message',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 3,
    genre: 'puzzle',
    controls: 'typing',
    avgDurationSec: 60,
    i18n: {
      'pt-BR': {
        title: 'A Mensagem Vital',
        shortDesc: 'Memorize a sequência de letras e retransmita sem erro.',
        objective: 'Repetir a mensagem de 4 a 10 letras.',
        instructions:
          'Escolha a dificuldade (4–10). A mensagem pisca rapidamente na tela. Decore e digite de volta.',
      },
      en: {
        title: 'The Vital Message',
        shortDesc: 'Memorize the letter sequence and relay it without error.',
        objective: 'Repeat the 4–10 letter message.',
        instructions:
          'Pick a difficulty (4–10). The message flashes on screen. Memorize and type it back.',
      },
    },
  },
  {
    id: 'shootout',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 1,
    genre: 'action',
    controls: 'click',
    avgDurationSec: 30,
    i18n: {
      'pt-BR': {
        title: 'Shootout',
        shortDesc: 'Dê 10 passos, vire e atire antes do seu oponente.',
        objective: 'Sacar a arma antes do adversário.',
        instructions:
          'Espere o sinal de que o adversário sacou. Pressione Espaço ou toque no botão de tiro. Atirar durante a contagem encerra a partida.',
      },
      en: {
        title: 'Shootout',
        shortDesc: 'Take 10 paces, turn and shoot before your opponent.',
        objective: 'Draw your gun first.',
        instructions:
          'Wait for the signal that your opponent has drawn. Press Space or tap the fire button. Firing during the count ends the game.',
      },
    },
  },
  {
    id: 'desert-tank-battle',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 3,
    genre: 'arcade',
    controls: 'typing',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Batalha no Deserto',
        shortDesc: 'Comande o tanque. Mire e atire com 5 mísseis.',
        objective: 'Acertar a fortaleza com 3 dos 5 mísseis.',
        instructions:
          'Cada tiro: entre com direção (-90 a +90°) e elevação (0–90°). A elevação determina a distância.',
      },
      en: {
        title: 'Desert Tank Battle',
        shortDesc: 'Command the tank. Aim and fire 5 missiles.',
        objective: 'Hit the stronghold with 3 of 5 missiles.',
        instructions:
          'Each shot: enter direction (-90 to +90°) and elevation (0–90°). Elevation determines range.',
      },
    },
  },
  {
    id: 'battle-at-traitors-castle',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 3,
    genre: 'strategy',
    controls: 'click',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Batalha no Castelo do Traidor',
        shortDesc: 'Tome a fortaleza do traidor. Posicione suas tropas.',
        objective: 'Tomar o castelo em 8 turnos.',
        instructions:
          'Selecione uma tropa W e depois uma casa vizinha na horizontal ou vertical. Se houver um inimigo B no destino, a tropa ataca. Elimine os quatro inimigos antes do fim do oitavo turno.',
      },
      en: {
        title: 'Battle at Traitor\'s Castle',
        shortDesc: 'Take the traitor\'s fortress. Position your troops.',
        objective: 'Take the castle in 8 turns.',
        instructions:
          'Select a W troop and an adjacent square horizontally or vertically. If a B enemy occupies it, the troop attacks. Eliminate all four enemies by the end of turn eight.',
      },
    },
  },
  {
    id: 'robot-invaders',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 3,
    genre: 'arcade',
    controls: 'arrows',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Invasores Robôs',
        shortDesc: 'Defenda a Terra. Atire nos invasores antes de ser atingido.',
        objective: 'Elimine a formação de 32 invasores antes que ela chegue à base ou você perca todas as vidas.',
        instructions:
          'Setas movem a nave. ESPAÇO atira. Invasores descem em formação.',
      },
      en: {
        title: 'Robot Invaders',
        shortDesc: 'Defend Earth. Shoot the invaders before being hit.',
        objective: 'Clear the formation of 32 invaders before they reach the base or you lose all your lives.',
        instructions:
          'Arrow keys move the ship. SPACE fires. Invaders descend in formation.',
      },
    },
  },
  {
    id: 'secret-weapon',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 3,
    genre: 'puzzle',
    controls: 'typing',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Arma Secreta',
        shortDesc: 'Descubra a arma escondida.',
        objective: 'Encontrar a combinação em 6 tentativas.',
        instructions:
          'Cada tentativa é uma sequência de 4 dígitos. O computador indica quantos estão corretos e na posição certa.',
      },
      en: {
        title: 'Secret Weapon',
        shortDesc: 'Find the hidden weapon.',
        objective: 'Crack the 4-digit code in 6 tries.',
        instructions:
          'Each guess is a 4-digit sequence. The computer tells you how many are right and in the right position.',
      },
    },
  },
  {
    id: 'escape',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 3,
    genre: 'arcade',
    controls: 'arrows',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Escape!',
        shortDesc: 'Encontre a chave e abra caminho pela prisão antes que acabem os turnos.',
        objective: 'Pegue a chave e chegue à saída em até 30 movimentos.',
        instructions:
          'Mova-se pelas setas ou pelos botões. Passe sobre a chave para recolhê-la. Com ela, atravesse a porta e siga para a saída.',
      },
      en: {
        title: 'Escape!',
        shortDesc: 'Find the key and make your way through the prison before you run out of turns.',
        objective: 'Collect the key and reach the exit within 30 moves.',
        instructions:
          'Move with the arrows or buttons. Step on the key to pick it up, then pass through the door and head for the exit.',
      },
    },
  },
  {
    id: 'pirate-dogfight',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 3,
    genre: 'arcade',
    controls: 'arrows',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Combate Aéreo Pirata',
        shortDesc: 'Enfrente uma esquadrilha de piratas do ar.',
        objective: 'Abater 5 aviões piratas.',
        instructions:
          'Setas controlam o avião. ESPAÇO atira.',
      },
      en: {
        title: 'Pirate Dogfight',
        shortDesc: 'Face a squadron of airborne pirates.',
        objective: 'Shoot down 5 pirate planes.',
        instructions:
          'Arrow keys control the plane. SPACE fires.',
      },
    },
  },
  {
    id: 'supersonic-bomber',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 4,
    genre: 'arcade',
    controls: 'arrows',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Bombardeiro Supersônico',
        shortDesc: 'Alinhe o avião com os alvos e solte suas bombas.',
        objective: 'Acerte os três alvos no solo.',
        instructions:
          'Setas controlam. ESPAÇO solta a bomba. Você precisa estar perto do alvo.',
      },
      en: {
        title: 'Supersonic Bomber',
        shortDesc: 'Line up the plane with the targets and drop your bombs.',
        objective: 'Hit all three ground targets.',
        instructions:
          'Arrow keys control. SPACE drops the bomb. You need to be near the target.',
      },
    },
  },
  {
    id: 'iceberg',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 2,
    genre: 'puzzle',
    controls: 'typing',
    avgDurationSec: 60,
    i18n: {
      'pt-BR': {
        title: 'Iceberg',
        shortDesc: 'Direcione o navio para evitar o iceberg.',
        objective: 'Navegar 10 turnos sem bater no iceberg.',
        instructions:
          'Cada turno informe o rumo. O iceberg se move com correntes.',
      },
      en: {
        title: 'Iceberg',
        shortDesc: 'Steer the ship to avoid the iceberg.',
        objective: 'Survive 10 turns without hitting the iceberg.',
        instructions:
          'Each turn enter the heading. The iceberg drifts with currents.',
      },
    },
  },
  {
    id: 'the-wall',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 3,
    genre: 'strategy',
    controls: 'click',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'O Muro',
        shortDesc: 'Construa o muro antes do ataque.',
        objective: 'Eleve a resistência do muro a 20 antes da chegada do inimigo ou do fim do 12º turno.',
        instructions:
          'Construir usa um soldado. Reforçar usa dois. Observe a resistência do muro, os soldados restantes e a distância do inimigo.',
      },
      en: {
        title: 'The Wall',
        shortDesc: 'Build the wall before the attack.',
        objective: 'Raise the wall’s strength to 20 before the enemy arrives or turn 12 ends.',
        instructions:
          'Building uses one soldier. Fortifying uses two. Watch wall strength, available soldiers and the enemy’s distance.',
      },
    },
  },
  {
    id: 'missile',
    manualId: 'battle-1982',
    year: 1982,
    difficulty: 2,
    genre: 'arcade',
    controls: 'arrows',
    avgDurationSec: 60,
    i18n: {
      'pt-BR': {
        title: 'Míssil!',
        shortDesc: 'Defenda a base. Mísseis inimigos se aproximam.',
        objective: 'Interceptar 10 mísseis.',
        instructions:
          'Setas movem o canhão. ESPAÇO atira.',
      },
      en: {
        title: 'Missile!',
        shortDesc: 'Defend the base. Enemy missiles incoming.',
        objective: 'Intercept 10 missiles.',
        instructions:
          'Arrow keys move the cannon. SPACE fires.',
      },
    },
  },

  // =================== WEIRD 1984 (6) ===================
  {
    id: 'tower-of-terror',
    manualId: 'weird-1984',
    year: 1984,
    difficulty: 2,
    genre: 'horror',
    controls: 'click',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Torre do Terror',
        shortDesc: 'Suba os andares antes da meia-noite. Cuidado com o pulso.',
        objective: 'Chegar ao topo da torre com pulso abaixo de 150.',
        instructions:
          'Aperte G para avançar. Aperte R para recuar. Você só tem até a meia-noite.',
      },
      en: {
        title: 'Tower of Terror',
        shortDesc: 'Climb the floors before midnight. Watch your pulse.',
        objective: 'Reach the top with pulse under 150.',
        instructions:
          'Press G to advance. Press R to retreat. You have until midnight.',
      },
    },
  },
  {
    id: 'skulls-of-the-pyramid',
    manualId: 'weird-1984',
    year: 1984,
    difficulty: 3,
    genre: 'puzzle',
    controls: 'click',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Caveiras da Pirâmide',
        shortDesc: 'Role 5 caveiras e acerte exatamente o número alvo.',
        objective: 'Acertar o número-alvo usando exatamente 5 caveiras.',
        instructions:
          'O computador escolhe um número entre 10 e 40. Use 5 caveiras. Cada uma cai em uma das 4 colunas (1, 2, 3, 4).',
      },
      en: {
        title: 'Skulls of the Pyramid',
        shortDesc: 'Drop 5 skulls and hit exactly the target number.',
        objective: 'Hit the target number using exactly 5 skulls.',
        instructions:
          'The computer picks a number between 10 and 40. Use 5 skulls. Each falls in one of 4 columns (1, 2, 3, 4).',
      },
    },
  },
  {
    id: 'monster-wrestling',
    manualId: 'weird-1984',
    year: 1984,
    difficulty: 3,
    genre: 'horror',
    controls: 'typing',
    avgDurationSec: 180,
    i18n: {
      'pt-BR': {
        title: 'Luta de Monstros',
        shortDesc: 'Você é o cérebro do monstro. Cálculos rápidos ou morra.',
        objective: 'Sobreviver 12 rounds de cálculos.',
        instructions:
          'A cada round: monstro aparece com TAMANHO e DISTÂNCIA. Multiplique os dois para defender. Aperte P (PÂNICO) se travar — mas cuidado, 4 pânicos = blackout.',
      },
      en: {
        title: 'Monster Wrestling',
        shortDesc: 'You\'re the monster\'s brain. Quick math or die.',
        objective: 'Survive 12 rounds of math.',
        instructions:
          'Each round: monster appears with SIZE and DISTANCE. Multiply them to defend. Press P (PANIC) if stuck — but 4 panics = blackout.',
      },
    },
  },
  {
    id: 'jaws',
    manualId: 'weird-1984',
    year: 1984,
    difficulty: 3,
    genre: 'arcade',
    controls: 'azerty',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Jaws',
        shortDesc: 'Você é o tubarão. Encontre os banhistas e evite o caçador.',
        objective: 'Alcance os cinco banhistas antes que o caçador pegue o tubarão.',
        instructions:
          'Mova com A/Z/N/M (cima, esquerda, baixo, direita). Cuidado: cada vez que come alguém, os controles trocam aleatoriamente!',
      },
      en: {
        title: 'Jaws',
        shortDesc: 'You are the shark. Find the swimmers and avoid the hunter.',
        objective: 'Reach all five swimmers before the hunter catches the shark.',
        instructions:
          'Move with A/Z/N/M (up, left, down, right). Beware: every time you eat someone, the controls shuffle!',
      },
    },
  },
  {
    id: 'flying-witches',
    manualId: 'weird-1984',
    year: 1984,
    difficulty: 3,
    genre: 'arcade',
    controls: 'arrows',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Bruxas Voadoras',
        shortDesc: 'Recolha os ingredientes da poção enquanto protege a vassoura.',
        objective: 'Coletar todos os ingredientes da receita.',
        instructions:
          'Use as setas ou os botões para alcançar os ingredientes T, E, B e R. Evite as letras vermelhas, que escondem o ladrão de vassouras.',
      },
      en: {
        title: 'Flying Witches',
        shortDesc: 'Gather potion ingredients while protecting your broom.',
        objective: 'Collect every recipe ingredient.',
        instructions:
          'Use the arrows or buttons to reach ingredients T, E, B and R. Avoid the red letters hiding the broom thief.',
      },
    },
  },
  {
    id: 'micropuzzle',
    manualId: 'weird-1984',
    year: 1984,
    difficulty: 4,
    genre: 'puzzle',
    controls: 'typing',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Micropuzzle',
        shortDesc: 'Resolva uma sequência de oito enigmas.',
        objective: 'Resolva oito enigmas.',
        instructions:
          'Leia cada enigma e digite uma resposta curta. Consulte a dica se precisar.',
      },
      en: {
        title: 'Micropuzzle',
        shortDesc: 'Solve a sequence of eight riddles.',
        objective: 'Solve 8 mini-puzzles.',
        instructions:
          'Each puzzle has its own instructions. One or two word answer.',
      },
    },
  },

  // =================== HORROR PT (7) ===================
  {
    id: 'pesadelo',
    manualId: 'horror-pt',
    year: 1983,
    difficulty: 2,
    genre: 'horror',
    controls: 'typing',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Pesadelo',
        shortDesc: 'O computador te insulta e mostra números. Repita antes de virar escravo.',
        objective: 'Chegar a 500 pontos sem deixar cair a 0.',
        instructions:
          'Digite o número mostrado. Acertar rende de 10 a 20 pontos e errar custa 10. A cada dois segundos, você também perde 5 pontos.',
      },
      en: {
        title: 'Nightmare',
        shortDesc: 'The computer insults you and shows numbers. Repeat before becoming its slave.',
        objective: 'Reach 500 points without dropping to 0.',
        instructions:
          'Enter the number shown. A correct answer earns 10 to 20 points and a wrong one costs 10. You also lose 5 points every two seconds.',
      },
    },
  },
  {
    id: 'mago-dos-numeros',
    manualId: 'horror-pt',
    year: 1983,
    difficulty: 3,
    genre: 'puzzle',
    controls: 'typing',
    avgDurationSec: 180,
    i18n: {
      'pt-BR': {
        title: 'O Mago dos Números',
        shortDesc: 'O Mago joga dois dados. Você precisa somar com números da tela.',
        objective: 'Marque os números de 1 a 9 antes de esgotar as tentativas.',
        instructions:
          'O mago joga dois dados. Encontre dois números na tela cuja soma seja igual à dos dados. Dobradinha = +1 tentativa.',
      },
      en: {
        title: 'The Number Wizard',
        shortDesc: 'The Wizard rolls two dice. You must sum with numbers on the screen.',
        objective: 'Mark off the numbers 1 to 9 before you run out of attempts.',
        instructions:
          'The wizard rolls two dice. Find two numbers on screen whose sum matches. Doubles = +1 try.',
      },
    },
  },
  {
    id: 'aspirador-de-fantasmas',
    manualId: 'horror-pt',
    year: 1983,
    difficulty: 2,
    genre: 'arcade',
    controls: 'click',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Aspirador de Fantasmas',
        shortDesc: 'Capture fantasmas com o número certo do aspirador.',
        objective: 'Capture três fantasmas para chegar a 30 pontos antes de perder suas três vidas.',
        instructions:
          'Pressione M para mudar o número do aspirador. Espere o fantasma chegar ao lado direito da tela e pressione X quando os números coincidirem.',
      },
      en: {
        title: 'Ghost Vacuum',
        shortDesc: 'Capture ghosts with the right vacuum number.',
        objective: 'Catch three ghosts to reach 30 points before losing all three lives.',
        instructions:
          'Press M to change the vacuum’s number. Wait for the ghost to reach the right side and press X when the numbers match.',
      },
    },
  },
  {
    id: 'mulher-aranha',
    manualId: 'horror-pt',
    year: 1983,
    difficulty: 2,
    genre: 'puzzle',
    controls: 'typing',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Mulher-Aranha',
        shortDesc: 'Ela escolheu uma letra. Dê palavras com essa letra ou adivinhe.',
        objective: 'Acertar a letra em 15 tentativas.',
        instructions:
          'Dê uma palavra (4 a 8 letras). Se a palavra contiver a letra, você ganha um palpite. Se errar, perde 5 tentativas.',
      },
      en: {
        title: 'Spider-Woman',
        shortDesc: 'She picked a letter. Give words with that letter or guess.',
        objective: 'Guess the letter in 15 tries.',
        instructions:
          'Give a word (4 to 8 letters). If the word contains the letter, you get a guess. If wrong, lose 5 tries.',
      },
    },
  },
  {
    id: 'cemiterio',
    manualId: 'horror-pt',
    year: 1983,
    difficulty: 3,
    genre: 'horror',
    controls: 'wasd',
    avgDurationSec: 240,
    isTextHeavy: true,
    i18n: {
      'pt-BR': {
        title: 'Cemitério',
        shortDesc: 'Fuja dos esqueletos e encontre a borda do cemitério em até 40 turnos.',
        objective: 'Sair do cemitério em 40 turnos.',
        instructions:
          'WASD para mover. Você pode cavar buracos (C) para afastar esqueletos — mas cuidado para não cair neles!',
      },
      en: {
        title: 'Cemetery',
        shortDesc: 'Dodge skeletons and reach the cemetery edge within 40 turns.',
        objective: 'Get out in 40 turns.',
        instructions:
          'WASD to move. You can dig holes (C) to keep skeletons away — but don\'t fall in them!',
      },
    },
  },
  {
    id: 'casa-maluca',
    manualId: 'horror-pt',
    year: 1983,
    difficulty: 2,
    genre: 'horror',
    controls: 'click',
    avgDurationSec: 90,
    i18n: {
      'pt-BR': {
        title: 'Casa Maluca',
        shortDesc: 'Mova as portas para alinhar as três antes que o fantasma chegue.',
        objective: 'Alinhar as 3 portas antes do fantasma te pegar.',
        instructions:
          'Pressione 1, 2 ou 3 para mover a porta correspondente. Ela avança uma posição e inverte a direção quando chega ao limite. Cada jogada aproxima o fantasma.',
      },
      en: {
        title: 'Crazy House',
        shortDesc: 'Move the doors to line up all three before the ghost arrives.',
        objective: 'Align the 3 doors before the ghost catches you.',
        instructions:
          'Press 1, 2 or 3 to move that door one position. It reverses direction at an edge. Each move brings the ghost closer.',
      },
    },
  },
  {
    id: 'labirinto-assombrado',
    manualId: 'horror-pt',
    year: 1983,
    difficulty: 4,
    genre: 'horror',
    controls: 'click',
    avgDurationSec: 180,
    isTextHeavy: true,
    i18n: {
      'pt-BR': {
        title: 'Labirinto Assombrado',
        shortDesc: 'Encontre o caminho em primeira pessoa antes que o fantasma alcance você.',
        objective: 'Encontrar a cruz (+) no labirinto.',
        instructions:
          'Você enxerga três casas à frente. Use N e M para virar e Espaço para avançar. Evite encontrar o fantasma na mesma casa.',
      },
      en: {
        title: 'Haunted Labyrinth',
        shortDesc: 'Find the path in first person before the ghost reaches you.',
        objective: 'Find the cross (+) in the maze.',
        instructions:
          'You can see three squares ahead. Turn with N and M and move forward with Space. Avoid sharing a square with the ghost.',
      },
    },
  },
  {
    id: 'sessao-espirita',
    manualId: 'horror-pt',
    year: 1983,
    difficulty: 3,
    genre: 'horror',
    controls: 'typing',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Sessão Espírita',
        shortDesc: 'Decifre a mensagem da estrela ou descubra o espírito.',
        objective: 'Reconstituir uma palavra ou identificar um espírito em sete tentativas.',
        instructions:
          'Avance letra por letra, memorize a sequência e digite a palavra. Você pode rever a mensagem uma vez. Na investigação, pergunte sobre as pistas e reserve uma tentativa para o nome.',
      },
      en: {
        title: 'Séance',
        shortDesc: 'Decode a message from the star or identify a spirit.',
        objective: 'Rebuild the word or identify a spirit in seven attempts.',
        instructions:
          'Step through the letters, remember the sequence and type the word. You can replay it once. In the investigation, ask about the clues and save one attempt for the name.',
      },
    },
  },

  // =================== MSX PT (9) ===================
  {
    id: 'marie-celeste',
    manualId: 'msx-pt',
    year: 1985,
    difficulty: 3,
    genre: 'adventure',
    controls: 'typing',
    avgDurationSec: 600,
    isTextHeavy: true,
    i18n: {
      'pt-BR': {
        title: 'Marie Celeste',
        shortDesc: 'Explore um navio abandonado e descubra a pista que resolve o mistério.',
        objective: 'Encontre o bilhete, descubra como destrancar o depósito e volte ao convés com a pista.',
        instructions:
          'Use IR seguido de uma saída indicada na sala. Experimente PEGAR, LER, EXAMINAR, ABRIR e INVENTÁRIO. AJUDA mostra os comandos disponíveis.',
      },
      en: {
        title: 'Marie Celeste',
        shortDesc: 'Explore an abandoned ship and find the clue that solves the mystery.',
        objective: 'Find the note, discover how to unlock the hold and return to the deck with the clue.',
        instructions:
          'Type GO followed by an exit listed in the room. Try GET, READ, EXAMINE, OPEN and INVENTORY. HELP lists the available commands.',
      },
    },
  },
  {
    id: 'diga-mestre',
    manualId: 'msx-pt',
    year: 1985,
    difficulty: 3,
    genre: 'puzzle',
    controls: 'typing',
    avgDurationSec: 180,
    i18n: {
      'pt-BR': {
        title: 'Diga, Mestre',
        shortDesc: 'O Mestre escolhe um assunto. Você descobre a regra.',
        objective: 'Acertar 3 respostas "sim" seguidas.',
        instructions:
          'Envie uma palavra por vez. Compare as respostas para descobrir a regra sobre as letras ou o comprimento das palavras.',
      },
      en: {
        title: 'Say, Master',
        shortDesc: 'The Master picks a subject. You find the rule.',
        objective: 'Get 3 "yes" answers in a row.',
        instructions:
          'Submit one word at a time. Compare the answers to discover the rule about spelling or word length.',
      },
    },
  },
  {
    id: 'eu-acuso',
    manualId: 'msx-pt',
    year: 1985,
    difficulty: 3,
    genre: 'puzzle',
    controls: 'typing',
    avgDurationSec: 240,
    isTextHeavy: true,
    i18n: {
      'pt-BR': {
        title: 'Eu Acuso!',
        shortDesc: 'Detetive. Interrogue suspeitos. Acuse o culpado.',
        objective: 'Identificar o assassino e a arma.',
        instructions:
          'Interrogue os suspeitos. Cada um reage diferente. Encontre contradições. Acuse quando tiver provas.',
      },
      en: {
        title: 'I Accuse!',
        shortDesc: 'Detective. Interrogate suspects. Accuse the culprit.',
        objective: 'Identify the killer and the weapon.',
        instructions:
          'Interrogate suspects. Each reacts differently. Find contradictions. Accuse when you have proof.',
      },
    },
  },
  {
    id: 'star-trek',
    manualId: 'msx-pt',
    year: 1985,
    difficulty: 4,
    genre: 'strategy',
    controls: 'click',
    avgDurationSec: 300,
    i18n: {
      'pt-BR': {
        title: 'Star Trek',
        shortDesc: 'Comande a Enterprise e combata os klingons antes que o tempo ou a energia acabe.',
        objective: 'Destruir todos os Klingons antes do tempo acabar.',
        instructions:
          'Escolha a direção de disparo e use o feixe de energia ou torpedos. Gerencie a energia e os escudos.',
      },
      en: {
        title: 'Star Trek',
        shortDesc: 'Command the Enterprise and fight the Klingons before time or energy runs out.',
        objective: 'Destroy all Klingons before time runs out.',
        instructions:
          '8x8 quadrant sectors. Use photon torpedoes and phasers. Manage energy and shields.',
      },
    },
  },
  {
    id: 'super-breakout',
    manualId: 'msx-pt',
    year: 1985,
    difficulty: 2,
    genre: 'arcade',
    controls: 'arrows',
    avgDurationSec: 180,
    i18n: {
      'pt-BR': {
        title: 'Super Breakout',
        shortDesc: 'Quebre todos os tijolos sem deixar a bola cair.',
        objective: 'Limpar 3 fases de tijolos.',
        instructions:
          'Mova a raquete com as setas esquerda e direita ou com os botões. A posição em que a bola toca a raquete altera sua trajetória. Cada bola perdida custa uma vida.',
      },
      en: {
        title: 'Super Breakout',
        shortDesc: 'Break all the bricks without losing the ball.',
        objective: 'Clear 3 stages of bricks.',
        instructions:
          'Move the paddle with the left and right arrows or the buttons. Where the ball hits the paddle changes its path. Each missed ball costs one life.',
      },
    },
  },
  {
    id: 'labirinto-3d',
    manualId: 'msx-pt',
    year: 1985,
    difficulty: 3,
    genre: 'horror',
    controls: 'click',
    avgDurationSec: 240,
    isTextHeavy: true,
    i18n: {
      'pt-BR': {
        title: 'Labirinto 3D',
        shortDesc: 'Vista em primeira pessoa. O touro te caça.',
        objective: 'Encontrar a saída antes do touro te pegar.',
        instructions:
          'Você só vê o que está à sua frente. N/M para virar. X para ir em frente. O touro fica mais perto a cada turno.',
      },
      en: {
        title: '3D Labyrinth',
        shortDesc: 'First person view. The bull hunts you.',
        objective: 'Find the exit before the bull catches you.',
        instructions:
          'You only see what\'s in front. N/M to turn. X to go forward. The bull gets closer each turn.',
      },
    },
  },
  {
    id: 'damas',
    manualId: 'msx-pt',
    year: 1985,
    difficulty: 4,
    genre: 'strategy',
    controls: 'click',
    avgDurationSec: 900,
    isTextHeavy: false,
    i18n: {
      'pt-BR': {
        title: 'Damas',
        shortDesc: 'Jogo de damas contra o computador.',
        objective: 'Capturar todas as peças do adversário ou bloqueá-lo.',
        instructions:
          'Clique na peça para selecioná-la, depois clique no destino. Capturas são obrigatórias. Damas andam para trás.',
      },
      en: {
        title: 'Checkers',
        shortDesc: 'Checkers against the computer.',
        objective: 'Capture all opponent pieces or block them.',
        instructions:
          'Click a piece to select, then click the destination. Captures are mandatory. Kings move backward.',
      },
    },
  },
  {
    id: 'xadrez',
    manualId: 'msx-pt',
    year: 1985,
    difficulty: 5,
    genre: 'strategy',
    controls: 'click',
    avgDurationSec: 1800,
    isTextHeavy: false,
    i18n: {
      'pt-BR': {
        title: 'Xadrez',
        shortDesc: 'Xadrez simplificado com opção de salvar no navegador.',
        objective: 'Capturar o rei adversário.',
        instructions:
          'Jogue de brancas contra o computador. Use Salvar e Carregar para continuar uma partida.',
      },
      en: {
        title: 'Chess',
        shortDesc: 'Simplified chess with browser saves.',
        objective: 'Capture the opposing king.',
        instructions:
          'Play White against the computer. Use Save and Load to resume a game.',
      },
    },
  },
  {
    id: 'gustavus',
    manualId: 'msx-pt',
    year: 1985,
    difficulty: 3,
    genre: 'strategy',
    controls: 'click',
    avgDurationSec: 300,
    isTextHeavy: false,
    i18n: {
      'pt-BR': {
        title: 'Gustavus',
        shortDesc: 'Jogo tradicional de lápis e papel adaptado para o computador.',
        objective: 'Completar mais quadrados que o computador.',
        instructions:
          'Jogo de pontos e linhas em uma grade de 5 × 5 pontos. Conecte pontos adjacentes. Ao fechar um quadrado, você joga outra vez.',
      },
      en: {
        title: 'Gustavus',
        shortDesc: 'Traditional pencil and paper game adapted for the computer.',
        objective: 'Complete more boxes than the computer.',
        instructions:
          'Dots and lines game on a 5×5 grid. Connect adjacent dots. Close a box to play again.',
      },
    },
  },

  // =================== ESPIONAGEM PT (7) ===================
  {
    id: 'olhos-espiao',
    manualId: 'spy-pt',
    year: 1984,
    difficulty: 2,
    genre: 'puzzle',
    controls: 'click',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Olhos de Espião',
        shortDesc: 'Memorize a posição de 9 números. Um muda. Qual?',
        objective: 'Acertar 5 rodadas seguidas.',
        instructions:
          'Memorize os nove números e compare as duas posições exibidas. A tela avança automaticamente. Espaço ou o botão de avanço antecipa a próxima etapa. Digite o número que se moveu.',
        controlsHint: 'Espaço para avançar · 1 a 9 para responder',
      },
      en: {
        title: 'Spy Eyes',
        shortDesc: 'Memorize 9 numbers. One moves. Which?',
        objective: 'Get 5 in a row.',
        instructions:
          'Memorize the nine numbers and compare the two layouts. The display advances automatically. Press Space or the advance button to move on sooner. Enter the number that moved.',
        controlsHint: 'Space to advance · 1 to 9 to answer',
      },
    },
  },
  {
    id: 'holofote',
    manualId: 'spy-pt',
    year: 1984,
    difficulty: 3,
    genre: 'action',
    controls: 'click',
    avgDurationSec: 120,
    i18n: {
      'pt-BR': {
        title: 'Holofote',
        shortDesc: 'Atravesse o território inimigo sem ser pego pelo holofote.',
        objective: 'Complete oito travessias de ida e volta sem ser apanhado pelo holofote.',
        instructions:
          'Use N e M, as setas ou os botões para caminhar. Quando a luz acender, procure abrigo nas casas marcadas do percurso.',
        controlsHint: 'N = esquerda · M = direita',
      },
      en: {
        title: 'Spotlight',
        shortDesc: 'Cross enemy territory without being caught by the spotlight.',
        objective: 'Complete eight round trips without being caught in the spotlight.',
        instructions:
          'Move with N and M, the arrows or the buttons. Take cover on marked squares when the light comes on.',
        controlsHint: 'N = left · M = right',
      },
    },
  },
  {
    id: 'espiobot',
    manualId: 'spy-pt',
    year: 1984,
    difficulty: 3,
    genre: 'puzzle',
    controls: 'click',
    avgDurationSec: 180,
    i18n: {
      'pt-BR': {
        title: 'Espiobot',
        shortDesc: 'Siga a sequência de direções (E/D) que o agente inimigo fez.',
        objective: 'Acertar a sequência mais longa possível sem errar.',
        instructions:
          'O computador mostra uma sequência de direções (ESQ/DIR). Decore. Depois entre com a mesma sequência. Aumenta a cada 5 rodadas. Use D = direita, E = esquerda.',
        controlsHint: 'D = direita · E = esquerda',
      },
      en: {
        title: 'Spybot',
        shortDesc: 'Follow the sequence of directions (L/R) the enemy agent took.',
        objective: 'Match the longest sequence without an error.',
        instructions:
          'The computer shows a sequence of directions (L/R). Memorize. Then enter the same sequence. Length grows every 5 rounds. Use D = right, E = left.',
        controlsHint: 'D = right · E = left',
      },
    },
  },
  {
    id: 'teste-espioes',
    manualId: 'spy-pt',
    year: 1984,
    difficulty: 3,
    genre: 'puzzle',
    controls: 'typing',
    avgDurationSec: 240,
    i18n: {
      'pt-BR': {
        title: 'Teste para Espiões',
        shortDesc: 'Coloque 10 números em ordem do menor para o maior.',
        objective: 'Subir de Espião Aprendiz Nível 5 até Superespião.',
        instructions:
          'Em cada rodada, 10 posições vazias. Receba um número (1-99). Coloque na posição certa (1-10) para manter a ordem crescente. Use D para descartar. O número de descartes disponíveis aparece na tela.',
        controlsHint: 'Digite 1-10 para posição · D = descartar',
      },
      en: {
        title: 'Spy Test',
        shortDesc: 'Place 10 numbers in order from smallest to largest.',
        objective: 'Climb from Trainee Spy Level 5 to Superspy.',
        instructions:
          'Each round has 10 empty slots. You get a number (1-99). Place it in the right slot (1-10) to keep ascending order. Use D to discard. The screen shows how many discards remain.',
        controlsHint: 'Type 1-10 for slot · D = discard',
      },
    },
  },
  {
    id: 'gerador-mensagens',
    manualId: 'spy-pt',
    year: 1984,
    difficulty: 2,
    genre: 'puzzle',
    controls: 'typing',
    avgDurationSec: 180,
    i18n: {
      'pt-BR': {
        title: 'Decodificador de Mensagens Secretas',
        shortDesc: 'Transforme uma mensagem em código e recupere o texto pelo modo de leitura.',
        objective: 'Praticar a Rede de Espionagem.',
        instructions:
          'Selecione o modo, digite a mensagem ou o código no campo e envie. Use os caracteres indicados na tela.',
        controlsHint: 'Selecione o modo e envie o texto.',
      },
      en: {
        title: 'Secret Message Coder',
        shortDesc: 'Turn a message into code and recover it using the reading mode.',
        objective: 'Practice for the Spy Network.',
        instructions:
          'Select a mode, enter a message or code in the field and submit. Use the characters shown on the screen.',
        controlsHint: 'Select a mode and submit the text.',
      },
    },
  },
  {
    id: 'encontro-marcado',
    manualId: 'spy-pt',
    year: 1984,
    difficulty: 4,
    genre: 'adventure',
    controls: 'typing',
    avgDurationSec: 600,
    isTextHeavy: true,
    i18n: {
      'pt-BR': {
        title: 'Encontro Marcado',
        shortDesc: 'Localize a chave e a maleta, encontre o contato e termine a missão antes do último voo.',
        objective: 'Completar a missão de espionagem antes do último voo.',
        instructions:
          'Viaje entre os destinos disponíveis. Examine os locais, leia a pista e use a senha com o contato. Deixe o informe e volte ao aeroporto antes do último voo.',
        controlsHint: '2 palavras por comando · ENTER',
      },
      en: {
        title: 'Dead Drop',
        shortDesc: 'Find the key and briefcase, meet the contact and complete the mission before the last flight.',
        objective: 'Complete the spy mission before the last flight.',
        instructions:
          'Travel between the available destinations. Examine places, read the clue and use the password with the contact. Leave the report and return to the airport before the last flight.',
        controlsHint: '2 words per command · ENTER',
      },
    },
  },
  {
    id: 'codigo-morse',
    manualId: 'spy-pt',
    year: 1984,
    difficulty: 2,
    genre: 'puzzle',
    controls: 'click',
    avgDurationSec: 180,
    i18n: {
      'pt-BR': {
        title: 'Código Morse',
        shortDesc: 'Reconheça letras pelos pontos e traços do código Morse.',
        objective: 'Identifique dez letras seguidas.',
        instructions:
          'Observe os pontos e traços e escolha a letra correspondente entre as opções da rodada.',
        controlsHint: 'Clique na letra correta',
      },
      en: {
        title: 'Morse Code',
        shortDesc: 'Recognize letters by their Morse dots and dashes.',
        objective: 'Identify ten letters in a row.',
        instructions:
          'Watch the dots and dashes and select the matching letter from the choices for that round.',
        controlsHint: 'Click the correct letter',
      },
    },
  },

  // =================== APPLE LOGO (1) ===================
  {
    id: 'apple-logo',
    manualId: 'apple-logo',
    year: 1985,
    difficulty: 2,
    genre: 'creative',
    controls: 'typing',
    avgDurationSec: 600,
    isTextHeavy: true,
    i18n: {
      'pt-BR': {
        title: 'Apple Logo',
        shortDesc: 'Desenhe com a tartaruga usando comandos Logo, repetições, procedimentos e variáveis.',
        objective: 'Programar a tartaruga para desenhar formas geométricas, fractais e arte generativa.',
        instructions:
          'Digite comandos Logo: FD n (avança), BK n (recua), RT n (direita), LT n (esquerda), PU/PD (caneta), REPEAT n [ ... ], TO nome :a END (define um procedimento), MAKE "x v (variável). Use ↑ e ↓ para percorrer o histórico. EXEMPLOS mostra programas que você pode carregar.',
        controlsHint: 'Digite comandos + ENTER · ↑↓ histórico',
      },
      en: {
        title: 'Apple Logo',
        shortDesc: 'Draw with the turtle using Logo commands, loops, procedures and variables.',
        objective: 'Program the turtle to draw geometric shapes, fractals and generative art.',
        instructions:
          'Type Logo commands: FD n (forward), BK n (back), RT n (right), LT n (left), PU/PD (pen), REPEAT n [ ... ], TO name :a END (define procedure), MAKE "x v (variable). ↑/↓ navigates history. EXAMPLES loads preset programs.',
        controlsHint: 'Type commands + ENTER · ↑↓ history',
      },
    },
  },
]

export function getGame(id: string): GameManifest | undefined {
  return GAMES.find((g) => g.id === id)
}
