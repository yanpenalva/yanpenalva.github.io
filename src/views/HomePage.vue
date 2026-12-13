<script setup>
import AppBanner from "@/components/shared/AppBanner.vue";
import HeroPanel from "@/components/home/HeroPanel.vue";
import FeaturedBento from "@/components/home/FeaturedBento.vue";
import ResultCases from "@/components/home/ResultCases.vue";
import HomeMetrics from "@/components/home/HomeMetrics.vue";
import ProjectList from "@/components/home/ProjectList.vue";
import ExperienceTimeline from "@/components/home/ExperienceTimeline.vue";
import ContactCTA from "@/components/home/ContactCTA.vue";
</script>

<template>
  <main id="main-content" class="mx-auto w-full max-w-[1160px] px-4 py-8 sm:px-6 sm:py-12">
    <div class="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
      <AppBanner />
      <HeroPanel />
    </div>
    <HomeMetrics class="mt-6 sm:mt-8" />
    <FeaturedBento class="mt-16 sm:mt-24" />
    <ResultCases class="mt-20 sm:mt-28" />
    <ProjectList
      class="mt-16 sm:mt-24"
      title-key="home.contributionsTitle"
      hint-key="home.contributionsHint"
      :ids="[26, 23, 24, 25]"
    />
    <ProjectList
      class="mt-16 sm:mt-24"
      title-key="home.personalTitle"
      hint-key="home.personalHint"
      :ids="[13, 14, 12, 15]"
      all-href="https://github.com/yanpenalva"
      all-label-key="home.personalAll"
    />
    <ExperienceTimeline class="mt-20 sm:mt-28" />
    <ContactCTA class="mt-16 sm:mt-24" />
  </main>
</template>
