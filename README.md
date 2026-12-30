# HDMA BASIC · Fliperama 2000

Fliperama de navegador com 58 jogos recriados a partir de oito manuais publicados entre 1982 e 1985, uma oficina de Logo, edições remasterizadas para o catálogo inteiro e o jogo extra Correio Lunar. O salão imagina o ano 2000 a partir da Paris da Belle Époque e dos fliperamas dos anos 1970 e 1980. A interface está disponível em português e inglês.

- **Clássicos.** Os jogos dos manuais foram adaptados de BASIC para TypeScript. Os endereços `/play/:manualId/:gameId` abrem a edição clássica. O código de cada jogo é carregado ao iniciar a partida.
- **Remastered.** O salão em `/remasters` permite buscar um título ou manual e abrir a edição de cada jogo. Há expedições por turnos, interceptações em tempo real, desafios de lógica, finais de tabuleiro e uma oficina de rosáceas em Logo.
- **Missões dos manuais.** Bolsa de Astron reimagina os dez anos da colônia de Space Mines. No Observatório do Tempo, o jogador programa voos relativísticos. O vitral de Gustavus traz Sim para um ou dois jogadores. Em cada máquina, um seletor dá acesso à outra missão do título.
- **Jogo extra.** Correio Lunar (`/remastered`) é um quebra-cabeça original de navegação e recarga inspirado no tema lunar de Moonlander. Funciona com teclado, mouse e toque. A edição textual do mesmo jogo está disponível em BASIC com linhas numeradas em `public/basic/correio-lunar.bas`. Para executá-la, use `bwbasic public/basic/correio-lunar.bas`.
- **Oficina de Logo.** Interpretador de Logo e desenho com a tartaruga em `/play/apple-logo/apple-logo`.
- **Manuais.** A estante em `/downloads` reúne oito referências. Cada jogo adaptado, clássico ou remasterizado, indica a obra, os créditos e a página de consulta.

## Jogar de novo

A busca aceita nomes em português ou inglês, inclusive os nomes das missões especiais. A estrela guarda jogos favoritos no navegador. O modo foco amplia o espaço de jogo sem interromper a partida. No clássico, o tamanho do texto pode ser ajustado pelo leitor.

Os recordes dos remasters são locais e ficam separados por jogo e missão. Sem acesso ao armazenamento, a pontuação continua funcionando na sessão. As partidas incluem mapas com diferentes orientações, combos de rasantes, finais de tabuleiro e contratos de mineração. No Correio Lunar, as rotas postal e expressa têm placares próprios.

## Acervo clássico / Classic library

Estas adaptações não comerciais dão crédito aos livros da [Usborne Publishing](https://usborne.com/us/books/computer-and-coding-books) indicados abaixo. As fichas da Universidade da Pensilvânia apontam para os sete originais em inglês da Usborne. A ficha de The MSX Games Book identifica a Collins como editora do original inglês. O Centre for Computing History oferece apenas a ficha bibliográfica. Não confirmamos acesso público autorizado às três traduções da Lutécia.

These non-commercial adaptations credit the [Usborne computer books](https://usborne.com/us/books/computer-and-coding-books) listed below. The University of Pennsylvania records link to seven English originals from Usborne. The Centre for Computing History provides a catalog record only for The MSX Games Book (Collins, ISBN 0-00-383083-7). We could not verify authorized public access to the three Brazilian editions from Lutécia.

| Livro / Book | Autoria e edição / Authors and editors | Ano do original / Original year | Jogos / Games | Ficha / Record |
| --- | --- | ---: | ---: | --- |
| Write Your Own Adventure Programs | Jenny Tyler, Les Howarth | 1983 | 1 | [Usborne · EN](https://onlinebooks.library.upenn.edu/webbin/book/lookupid?key=olbp70274) |
| Computer Space Games | Daniel Isaaman, Jenny Tyler | 1982 | 13 | [Usborne · EN](https://onlinebooks.library.upenn.edu/webbin/book/lookupid?key=olbp71000) |
| Write Your Own Fantasy Games | Les Howarth, Cheryl Evans | 1983 | 1 | [Usborne · EN](https://onlinebooks.library.upenn.edu/webbin/book/lookupid?key=olbp70998) |
| Computer Battle Games | Daniel Isaaman, Jenny Tyler | 1982 | 13 | [Usborne · EN](https://onlinebooks.library.upenn.edu/webbin/book/lookupid?key=olbp70999) |
| Weird Computer Games | Jenny Tyler, Chris Oxlade | 1984 | 6 | [Usborne · EN](https://onlinebooks.library.upenn.edu/webbin/book/lookupid?key=olbp71006) |
| Programas de Jogos de Horror | Jenny Tyler, Chris Oxlade | 1983 | 8 | [Creepy Computer Games](https://onlinebooks.library.upenn.edu/webbin/book/lookupid?key=olbp71005) |
| Livro de Jogos em MSX | Jim Gregory | 1985 | 9 | [The MSX Games Book](https://www.computinghistory.org.uk/det/15259/The-MSX-Games-Book/) |
| Programas de Jogos de Espionagem | Jenny Tyler, Chris Oxlade | 1984 | 7 | [Computer Spy Games](https://onlinebooks.library.upenn.edu/webbin/book/lookupid?key=olbp71004) |

Em 34 jogos, o número é o da página no visualizador público. Se ele abrir na capa, digite o número indicado. Nos outros 24, a página é da cópia brasileira de referência e não se aplica ao link externo. Não inclua livros nem miniaturas digitalizadas em `public/` ou no build.

For 34 games, use the viewer page shown if the public link opens at the cover. For the remaining 24 games, the page refers only to the Brazilian reference copy. Keep books and scanned thumbnails out of `public/` and release builds.

## Desenvolvimento

Vue 3, TypeScript, Vite, Pinia, Vue Router e Tailwind CSS. Use Node 22.12 ou superior.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

O build gera `dist/`. O workflow do GitHub publica no projeto Cloudflare Pages `hdma-basic` quando há push para `main`.

## Créditos

Projeto de Henrique Della Manna, com a primeira implementação feita com Mavis (MiniMax Code). Livros da Usborne Publishing e da Collins, com edições brasileiras da Lutécia. As novas ilustrações de abertura e dos quatro destaques foram criadas para o projeto e trazem a assinatura HDMA Ltda com o ano de criação. As fontes seguem as licenças OFL incluídas em `public/fonts/`.
