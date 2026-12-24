<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocaleStore } from '../stores/locale'
import { useArcadeRecord } from '../composables/useArcadeRecord'
const locale = useLocaleStore()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
const { best, record } = useArcadeRecord('astron')
const phase = ref<'ready' | 'play' | 'won' | 'lost'>('ready')
const year = ref(1),
  mines = ref(2),
  credits = ref(24),
  ore = ref(8),
  morale = ref(3)
const sales = ref(4),
  rations = ref(6),
  expand = ref(false),
  contracts = ref(0),
  streak = ref(0)
const points = ref(0),
  personalBest = ref(false),
  last = ref('')
const seasons = ref(newMarket())
function newMarket() {
  return Array.from({ length: 10 }, (_, i) => ({
    price: i === 0 ? 3 : 2 + Math.floor(Math.random() * 4),
    yield: 3 + Math.floor(Math.random() * 3),
    target: (i < 3 ? 5 : 8) + Math.floor(Math.random() * 4),
  }))
}
const today = computed(() => seasons.value[year.value - 1])
const population = computed(() => 4 + mines.value)
const harvest = computed(() => mines.value * today.value.yield)
const bonus = computed(() =>
  sales.value >= today.value.target ? 5 + Math.min(4, streak.value) * 2 : 0,
)
const treasury = computed(
  () =>
    credits.value +
    sales.value * today.value.price +
    bonus.value -
    rations.value * 2 -
    (expand.value ? 15 : 0),
)
const support = computed(() =>
  Math.min(5, Math.max(0, morale.value + Math.sign(rations.value - population.value))),
)
function start() {
  seasons.value = newMarket()
  year.value = 1
  mines.value = 2
  credits.value = 24
  ore.value = 8
  morale.value = 3
  sales.value = 4
  rations.value = 6
  expand.value = false
  contracts.value = 0
  streak.value = 0
  points.value = 0
  personalBest.value = false
  last.value = ''
  phase.value = 'play'
}
function settle() {
  if (phase.value !== 'play' || treasury.value < 0) return
  const reward = bonus.value
  // Commit the quote before advancing the ore stock or contract counter.
  const delta = treasury.value - credits.value
  credits.value = treasury.value
  ore.value += harvest.value - sales.value
  morale.value = support.value
  if (expand.value) mines.value++
  streak.value = reward ? streak.value + 1 : 0
  if (reward) contracts.value++
  last.value = (delta >= 0 ? '+' : '') + delta + ' ₳ · +' + harvest.value + ' t'
  if (!morale.value || year.value === 10) {
    phase.value = morale.value ? 'won' : 'lost'
    points.value = morale.value
      ? credits.value +
        ore.value * 2 +
        mines.value * 10 +
        morale.value * 20 +
        contracts.value * 25
      : contracts.value * 10
    personalBest.value = record(points.value)
    return
  }
  year.value++
  expand.value = false
  sales.value = Math.min(ore.value, sales.value)
}
</script>
<template>
  <section class="observatory">
    <div class="observatory-body">
      <div class="score-tape">
        <span>{{ tr('Bolsa de Astron', 'Astron Exchange') }}</span
        ><span>{{ tr('Recorde', 'Best') }} {{ best }}</span>
      </div>
      <template v-if="phase === 'play'">
        <dl class="observatory-stats">
          <div>
            <dt>{{ tr('Ano', 'Year') }}</dt>
            <dd>{{ year }}/10</dd>
          </div>
          <div>
            <dt>{{ tr('Tesouro', 'Treasury') }}</dt>
            <dd>{{ credits }} ₳</dd>
          </div>
          <div>
            <dt>{{ tr('Minério', 'Ore') }}</dt>
            <dd>{{ ore }} t</dd>
          </div>
          <div>
            <dt>{{ tr('Apoio', 'Support') }}</dt>
            <dd>{{ morale }}/5</dd>
          </div>
        </dl>
        <div class="exchange-tape">
          <div class="candles" aria-hidden="true">
            <span
              v-for="(s, i) in seasons"
              :key="i"
              :class="{ now: i === year - 1, next: i === year }"
              :style="{ height: (i <= year ? s.price * 19 : 5) + '%' }"
            />
          </div>
          <div>
            <strong>{{ tr('Hoje', 'Now') }} {{ today.price }} ₳/t</strong>
            <p v-if="year < 10">
              {{ tr('Próximo ano', 'Next year') }} {{ seasons[year].price }} ₳/t
            </p>
          </div>
        </div>
        <p class="forecast" :class="{ positive: bonus }">
          {{ tr('Contrato', 'Contract') }} · {{ tr('Venda a partir de', 'Sell at least') }}
          {{ today.target }} t → +{{ 5 + Math.min(4, streak) * 2 }} ₳ ·
          {{ tr('Sequência', 'Streak') }} ×{{ streak }}
        </p>
        <label
          >{{ tr('Vender minério', 'Sell ore')
          }}<strong>{{ sales }} t · +{{ sales * today.price + bonus }} ₳</strong
          ><input v-model.number="sales" type="range" min="0" :max="ore"
        /></label>
        <label
          >{{ tr('Alimentar famílias', 'Feed families')
          }}<strong>{{ rations }} / {{ population }} · −{{ rations * 2 }} ₳</strong
          ><input v-model.number="rations" type="range" min="0" :max="population + 1"
        /></label>
        <label class="trade-check" v-if="year < 10"
          ><input v-model="expand" type="checkbox" />{{
            tr('Abrir galeria', 'Open gallery')
          }}
          (15 ₳)</label
        >
        <p class="forecast">
          {{ tr('Previsão', 'Projection') }} · {{ treasury }} ₳ / +{{ harvest }} t /
          {{ tr('Apoio', 'Support') }} {{ support }}/5
        </p>
        <p v-if="treasury < 0">
          {{
            tr('Reduza as despesas ou venda mais minério.', 'Spend less or sell more ore.')
          }}
        </p>
        <p v-else-if="!support">
          {{
            tr(
              'Sem mais rações, você perderá o mandato.',
              'Buy more food or lose the colony.',
            )
          }}
        </p>
        <button type="button" :disabled="treasury < 0" @click="settle">
          {{ tr('Fechar o ano', 'Close the year') }} {{ year }}
        </button>
        <small v-if="last" role="status"
          >{{ tr('Último balanço', 'Last year') }} · {{ last }}</small
        >
      </template>
      <template v-else>
        <p v-if="phase === 'ready'">
          {{
            tr(
              'Governe por dez anos sem perder o apoio da colônia. Guarde minério para uma alta ou entregue o contrato agora. Contratos consecutivos pagam mais.',
              'Govern for ten years without losing the colony’s support. Hold ore for a better price or deliver now. Consecutive contracts pay more.',
            )
          }}
        </p>
        <div v-else role="status">
          <h2>
            {{
              phase === 'won'
                ? tr('Mandato concluído', 'Term completed')
                : tr('A colônia se rebelou', 'Rebellion in the colony')
            }}
          </h2>
          <p>
            {{ points }} {{ tr('pontos', 'points') }} · {{ contracts }}
            {{ tr('contratos', 'contracts') }} · {{ credits }} ₳
          </p>
          <strong v-if="personalBest">{{ tr('Novo recorde', 'New best') }}</strong>
        </div>
        <p class="forecast">
          {{
            tr(
              'Uma galeria aumenta a produção e traz uma família. Compre uma ração extra para recuperar apoio. O tesouro, o estoque e o apoio também valem pontos ao final.',
              'Each new gallery increases production and brings a family. Extra food rebuilds support. Your treasury, stock and support also count at the end.',
            )
          }}
        </p>
        <button type="button" @click="start">
          {{
            phase === 'ready'
              ? tr('Assumir o governo', 'Take office')
              : tr('Novo mandato', 'New term')
          }}
        </button>
      </template>
    </div>
  </section>
</template>
<style scoped>
.exchange-tape,
.candles {
  display: flex;
  gap: 0.8rem;
  align-items: center;
}
.exchange-tape {
  background: #061c1c;
  border: 1px solid #446059;
  padding: 0.75rem 1rem;
  border-radius: 0.35rem;
  font-size: 0.92rem;
}
.candles {
  flex: 1;
  height: 3.4rem;
  gap: 3%;
  align-items: end;
}
.candles span {
  flex: 1;
  background: #659385;
  border-radius: 2px 2px 0 0;
  transition: height 0.25s ease-out;
}
.candles .now {
  background: #ffbd6c;
}
.candles .next {
  background: #a5eac9;
}
.positive {
  color: var(--mint);
}
</style>
