# HDMA BASIC · Fliperama 2000

Fliperama de navegador com 58 jogos recriados a partir de oito manuais publicados entre 1982 e 1985, uma oficina de Logo, edições remasterizadas para o catálogo inteiro e o jogo extra Correio Lunar. O salão imagina o ano 2000 a partir da Paris da Belle Époque e dos fliperamas dos anos 1970 e 1980. A interface está disponível em português e inglês.

- **Clássicos.** Os jogos dos manuais foram adaptados de BASIC para TypeScript. Os endereços `/play/:manualId/:gameId` abrem a edição clássica. O código de cada jogo é carregado ao iniciar a partida.
- **Remastered.** O salão em `/remasters` permite buscar um título ou manual e abrir a edição de cada jogo. Há expedições por turnos, interceptações em tempo real, desafios de lógica, finais de tabuleiro e uma oficina de rosáceas em Logo.
- **Missões dos manuais.** Bolsa de Astron reimagina os dez anos da colônia de Space Mines. No Observatório do Tempo, o jogador programa voos relativísticos. O vitral de Gustavus traz Sim para um ou dois jogadores. Em cada máquina, um seletor dá acesso à outra missão do título.
- **Jogo extra.** Correio Lunar (`/remastered`) é um quebra-cabeça original de navegação e recarga inspirado no tema lunar de Moonlander. Funciona com teclado, mouse e toque. A edição textual do mesmo jogo está disponível em BASIC com linhas numeradas em `public/basic/correio-lunar.bas`. Para executá-la, use `bwbasic public/basic/correio-lunar.bas`.
- **Oficina de Logo.** Interpretador de Logo e desenho com a tartaruga em `/play/apple-logo/apple-logo`.
- **Manuais.** Oito PDFs para consulta em `/downloads`. Cada um dos 58 jogos traz uma miniatura, a premissa histórica e o link para a página específica do PDF. O número indicado é o do visualizador.

## Jogar de novo

A busca aceita nomes em português ou inglês, inclusive os nomes das missões especiais. A estrela guarda jogos favoritos no navegador. O modo foco amplia o espaço de jogo sem interromper a partida. No clássico, o tamanho do texto pode ser ajustado pelo leitor.

Os recordes dos remasters são locais e ficam separados por jogo e missão. Sem acesso ao armazenamento, a pontuação continua funcionando na sessão. As partidas incluem mapas com diferentes orientações, combos de rasantes, finais de tabuleiro e contratos de mineração. No Correio Lunar, as rotas postal e expressa têm placares próprios.

## Acervo clássico

| Manual | Ano | Jogos |
| --- | --- | ---: |
| Write Your Own Adventure Programs | 1983 | 1 |
| Computer Space Games | 1982 | 13 |
| Fantasy Games | 1983 | 1 |
| Computer Battle Games | 1982 | 13 |
| Weird Computer Games | 1984 | 6 |
| Programas de Jogos de Horror | 1983 | 8 |
| Livro de Jogos em MSX | 1985 | 9 |
| Programas de Jogos de Espionagem | 1984 | 7 |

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

Projeto de Henrique Della Manna, com a primeira implementação feita com Mavis (MiniMax Code). Manuais originais da Usborne Publishing e da Editora Lutécia. As novas ilustrações de abertura e dos quatro destaques foram criadas para o projeto e trazem a assinatura HDMA Ltda com o ano de criação. As fontes seguem as licenças OFL incluídas em `public/fonts/`.
