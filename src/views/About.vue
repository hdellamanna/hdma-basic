<script setup lang="ts">
import { USBORNE_URL } from '../data/manuals'
import ArcadeIcon from '../components/ArcadeIcon.vue'
import { useLocaleStore } from '../stores/locale'
const locale = useLocaleStore()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
</script>
<template>
  <article class="reading-room">
    <div class="history-spread">
      <div>
        <h1>{{ tr('Antes de jogar, era preciso digitar.', 'First, type in the game.') }}</h1>
        <p>
          {{
            tr(
              'Nos anos 80, um livro podia trazer uma casa mal-assombrada inteira. Para entrar, você copiava as linhas de BASIC, uma a uma. Uma vírgula fora do lugar e a primeira aventura era descobrir o erro.',
              'In the 1980s an entire haunted house could fit inside a book. To get in, you copied the BASIC program one line at a time. One stray comma and your first adventure was finding the bug.',
            )
          }}
        </p>
        <p>
          {{
            tr(
              'Os manuais da Usborne ensinavam a adaptar os programas para computadores como o Apple II, o ZX Spectrum e o BBC Micro. As edições brasileiras da Lutécia fazem parte deste acervo, junto com os jogos para MSX.',
              'Usborne books showed readers how to adapt programs for the Apple II, ZX Spectrum and BBC Micro. This collection also includes Brazilian editions from Lutécia and games for the MSX.',
            )
          }}
        </p>
        <RouterLink to="/downloads" class="library-back"
          >{{ tr('Consultar os manuais', 'Browse the manuals') }} <ArcadeIcon name="arrow"
        /></RouterLink>
        <h2>{{ tr('A mesma ideia, duas partidas', 'One idea, two games') }}</h2>
        <p>
          {{
            tr(
              'Recriamos os clássicos em TypeScript para o navegador. Cada adaptação indica o livro e a página de referência. Os remasters dão outro rumo à mesma ideia. Em Space Mines você pode até governar a colônia e decidir quando vender seu minério.',
              'The classics were rebuilt in TypeScript for the browser. Each adaptation cites its source book and page. The remasters take the original idea in a new direction. In Space Mines you can even govern the colony and decide when to sell its ore.',
            )
          }}
        </p>
        <RouterLink to="/remasters/space-mines" class="library-back"
          >{{ tr('Conhecer Astron', 'Explore Astron') }} <ArcadeIcon name="arrow"
        /></RouterLink>
        <h2>{{ tr('Créditos', 'Credits') }}</h2>
        <p>
          {{
            tr(
              'Um projeto de Henrique Della Manna, iniciado com Mavis, do MiniMax Code. Os livros são da Usborne Publishing e da Collins, com edições brasileiras da Lutécia.',
              'A project by Henrique Della Manna, started with Mavis from MiniMax Code. Books by Usborne Publishing and Collins, with Brazilian editions by Lutécia.',
            )
          }}
        </p>
        <a class="library-back" :href="USBORNE_URL" rel="noreferrer">
          {{ tr('Livros de programação da Usborne', 'Usborne computer books') }} ↗
        </a>
        <a class="library-back" href="https://github.com/hdellamanna/hdma-basic"
          >{{ tr('Código no GitHub', 'Source on GitHub') }} <ArcadeIcon name="arrow"
        /></a>
      </div>
      <img src="/images/floor/exposition-mobile.avif" width="920" height="538" alt="" />
    </div>
  </article>
</template>
