import App from "@/App.vue";
import "@/assets/css/app.css";
import { vReveal } from "@/composables/useReveal";
import router from "@/router";
import { createApp } from "vue";
import { MotionPlugin } from "@vueuse/motion";

const app = createApp(App);

app.directive("reveal", vReveal);
app.use(MotionPlugin);
app.use(router);

// Mount only after the first route chunk resolves, so the first paint
// already contains the page instead of an empty main area.
router.isReady().then(() => app.mount("#app"));
