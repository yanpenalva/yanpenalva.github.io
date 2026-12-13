<script setup>
import { useLocale } from "@/composables/useLocale";
import { useMotionPreference } from "@/composables/useMotionPreference";

const { t } = useLocale();
const { reducedMotion } = useMotionPreference();
// Content is painted immediately; the slide runs without hiding it.
const initialMotion = { opacity: 1, y: 12 };
const finalMotion = { opacity: 1, y: 0 };

const cases = [
  { id: "netra", titleKey: "experience.netra.org" },
  { id: "siic", titleKey: "business.systems.8.title", ongoing: true }
];

const labels = ["problem", "action", "result"];
</script>

<template>
  <section v-motion :initial="reducedMotion ? finalMotion : initialMotion" :visible="finalMotion" class="space-y-6" aria-labelledby="result-cases-title">
    <div class="space-y-2">
      <h2 id="result-cases-title" class="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
        {{ t("cases.title") }}
      </h2>
      <p class="max-w-3xl leading-relaxed text-muted">{{ t("cases.text") }}</p>
    </div>
    <div class="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
      <article
        v-for="item in cases"
        :key="item.id"
        v-reveal
        class="card-motion flex h-full flex-col gap-5 rounded-md border border-border bg-surface p-5 sm:p-6"
      >
        <header class="flex flex-wrap items-center justify-between gap-3">
          <h3 class="text-lg font-semibold tracking-tight text-text">
            {{ t(item.titleKey) }}
          </h3>
          <span
            v-if="item.ongoing"
            class="w-fit rounded border border-border bg-canvas px-2 py-1 font-mono text-xs uppercase tracking-wide text-muted"
          >{{ t("cases.ongoing") }}</span>
        </header>
        <dl class="grid gap-4">
          <div v-for="label in labels" :key="label" class="space-y-1">
            <dt class="font-mono text-xs uppercase tracking-wide text-muted">
              {{ t(`cases.${label}`) }}
            </dt>
            <dd v-if="label !== 'result'" class="text-sm leading-relaxed text-text">
              {{ t(`cases.${item.id}.${label}`) }}
            </dd>
            <template v-else-if="item.id === 'netra'">
              <dd class="border-l-2 border-accent pl-3">
                <span class="block text-[clamp(40px,4.5vw,56px)] font-semibold leading-[.9] tracking-[-.04em] text-accent">{{ t("cases.netra.metric") }}</span>
                <span class="mt-2 block font-mono text-xs uppercase tracking-[0.16em] text-muted">{{ t("cases.netra.metricLabel") }}</span>
                <span class="mt-3 block text-sm leading-relaxed text-text">{{ t("cases.netra.resultRest") }}</span>
              </dd>
            </template>
            <dd v-else class="border-l-2 border-accent pl-3 text-sm font-medium leading-relaxed text-accent">
              {{ t(`cases.${item.id}.result`) }}
            </dd>
          </div>
        </dl>
      </article>
    </div>
  </section>
</template>
