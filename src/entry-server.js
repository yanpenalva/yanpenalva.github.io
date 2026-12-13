import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import { MotionPlugin } from "@vueuse/motion";
import App from "@/App.vue";
import router from "@/router";
import { vReveal } from "@/composables/useReveal";
import { useLocale } from "@/composables/useLocale";

// Renders one route to HTML at build time, so the static file already carries
// the page instead of a placeholder. The browser then mounts over it.
export async function render(url, locale) {
  const { setLocale } = useLocale();
  setLocale(locale);

  await router.push(url);
  await router.isReady();

  const app = createSSRApp(App);
  app.directive("reveal", vReveal);
  app.use(MotionPlugin);
  app.use(router);

  return renderToString(app);
}
